import AppHeader from '../components/AppHeader.jsx';
import '../styles/myProjectsPage.css';
import Sidebar from '../components/Sidebar.jsx';
import RoomCard from '../components/RoomCard.jsx';
import { useState } from 'react';
import NewProjectModal from '../components/NewProjectModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import RenameModal from '../components/RenameModal.jsx';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal.jsx';
import {
  createNewProject,
  renameProject,
  deleteProject,
} from '../services/projectService.js';
import { useEffect } from 'react';
import { getAllProjects } from '../services/projectService.js';

export default function MyProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [newProjestModalIsOpen, setNewProjestModalIsOpen] = useState(false);
  const [projectToRename, setProjectToRename] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const navigate = useNavigate();
  const { token } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const allProjects = await getAllProjects(token);
        setProjects(allProjects);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate('/login');
        } else {
          console.error(
            error.response?.data?.error || 'Failed to load projects'
          );
        }
      }
    };
    fetchData();
  }, [token, navigate]);

  async function handleCreateProject({ roomName, roomType }) {
    try {
      const newProject = await createNewProject(
        {
          name: roomName,
          roomType: roomType,
        },
        token
      );
      setProjects((prev) => [...prev, newProject]);
      setNewProjestModalIsOpen(false);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to create project');
      throw new Error(
        error.response?.data?.error || 'Failed to create project',
        { cause: error }
      );
    }
  }

  function handleOpenProject(id) {
    navigate(`/projects/${id}`);
  }

  async function handleSaveRename(newName) {
    try {
      const updated = await renameProject(projectToRename.id, newName, token);
      // keep itemsCount/totalBudget: the server response doesn't have them
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectToRename.id ? { ...p, name: updated.name } : p
        )
      );
      setProjectToRename(null);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to rename project');
    }
  }

  async function handleConfirmDelete() {
    try {
      await deleteProject(projectToDelete.id, token);
      setProjects((prev) => prev.filter((p) => p.id !== projectToDelete.id));
      setProjectToDelete(null);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to delete project');
    }
  }

  return (
    <>
      <div id="myProjectsPage-header-sidebar-box">
        <AppHeader onNewProject={() => setNewProjestModalIsOpen(true)} />
        <Sidebar />
      </div>
      <div id="myProjectsPage-main-box">
        <h1 id="myProjectsPage-main-box-h">My Projects</h1>
        <p id="myProjectsPage-main-box-p">All your moodboards in one place</p>
        <div id="myProjectsPage-main-cards">
          {projects.map((project) => (
            <RoomCard
              key={project.id}
              roomName={project.name}
              itemsCount={project.itemsCount}
              budget={project.totalBudget}
              roomType={project.room_type}
              onClick={() => handleOpenProject(project.id)}
              onRename={() => setProjectToRename(project)}
              onDelete={() => setProjectToDelete(project)}
            />
          ))}
        </div>
      </div>
      {newProjestModalIsOpen && (
        <NewProjectModal
          setNewProjestModalIsOpen={setNewProjestModalIsOpen}
          handleCreateProject={handleCreateProject}
        />
      )}
      {projectToRename && (
        <RenameModal
          initialName={projectToRename.name}
          onSave={handleSaveRename}
          onCancel={() => setProjectToRename(null)}
        />
      )}
      {projectToDelete && (
        <ConfirmDeleteModal
          onConfirm={handleConfirmDelete}
          onCancel={() => setProjectToDelete(null)}
        />
      )}
    </>
  );
}

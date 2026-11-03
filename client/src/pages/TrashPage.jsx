import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader.jsx';
import Sidebar from '../components/Sidebar.jsx';
import RoomCard from '../components/RoomCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  getTrashedProjects,
  restoreProject,
  deleteProjectPermanently,
} from '../services/projectService.js';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal.jsx';
import TrashIcon from '../assets/trash3.svg';
import '../styles/myProjectsPage.css';
import '../styles/trashPage.css';

export default function TrashPage() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const trashed = await getTrashedProjects(token);
        setProjects(trashed);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate('/login');
        } else {
          console.error(
            error.response?.data?.error || 'Failed to load trashed projects'
          );
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [token, navigate]);

  async function handleRestore(id) {
    try {
      await restoreProject(id, token);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to restore project');
    }
  }

  async function handleConfirmDelete() {
    try {
      await deleteProjectPermanently(projectToDelete.id, token);
      setProjects((prev) => prev.filter((p) => p.id !== projectToDelete.id));
      setProjectToDelete(null);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to delete project');
    }
  }

  return (
    <>
      <div id="myProjectsPage-header-sidebar-box">
        <AppHeader />
        <Sidebar />
      </div>
      <div id="myProjectsPage-main-box" className="trashPage-main">
        <h1 id="myProjectsPage-main-box-h">Trash</h1>
        <p id="myProjectsPage-main-box-p">
          Deleted projects are kept for 30 days, then permanently removed
        </p>
        {!isLoading && projects.length === 0 && (
          <div id="trashPage-empty">
            <img src={TrashIcon} id="trashPage-empty-img" alt="" />
            <p id="trashPage-empty-h">Trash is empty</p>
            <p id="trashPage-empty-p">
              Projects you delete will appear here
            </p>
          </div>
        )}
        <div id="myProjectsPage-main-cards">
          {projects.map((project) => (
            <RoomCard
              key={project.id}
              roomName={project.name}
              itemsCount={project.itemsCount}
              budget={project.totalBudget}
              roomType={project.room_type}
              onRestore={() => handleRestore(project.id)}
              onDelete={() => setProjectToDelete(project)}
            />
          ))}
        </div>
      </div>
      {projectToDelete && (
        <ConfirmDeleteModal
          text="This project will be permanently deleted. This can't be undone."
          onConfirm={handleConfirmDelete}
          onCancel={() => setProjectToDelete(null)}
        />
      )}
    </>
  );
}

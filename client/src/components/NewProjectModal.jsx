import { useState } from 'react';
import '../styles/newProjectModal.css';

const roomTypes = [
  { id: 'livingRoom', name: 'Living Room' },
  { id: 'bedroom', name: 'Bedroom' },
  { id: 'kitchen', name: 'Kitchen' },
  { id: 'bathroom', name: 'Bathroom' },
  { id: 'office', name: 'Home Office' },
  { id: 'balcony', name: 'Balcony' },
  { id: 'closet', name: 'Closet' },
  { id: 'diningRoom', name: 'Dining Room' },
  { id: 'entryway', name: 'Entryway' },
  { id: 'kidsRoom', name: 'Kids Room' },
  { id: 'laundary', name: 'Laundry' },
  { id: 'storage', name: 'Storage' },
];

export default function NewProjectModal({
  setNewProjestModalIsOpen,
  handleCreateProject,
}) {
  const [selectedRoomType, setSelectedRoomType] = useState(null);
  const [projectName, setProjectName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage('');
    if (!projectName.trim()) {
      return setErrorMessage('Enter a project name');
    }
    if (!selectedRoomType) {
      return setErrorMessage('C=Choose a room type');
    }
    try {
      await handleCreateProject({
        roomName: projectName.trim(),
        roomType: selectedRoomType,
      });
    } catch (error) {
      setErrorMessage(error.message);
    }
    console.log('selectedRoomType:', selectedRoomType);
    handleCreateProject({ roomName: projectName, roomType: selectedRoomType });
  }

  return (
    <div id="modal-box">
      <div id="modal-context">
        <div id="modal-context-header">
          <p id="modal-context-header-h">New Project</p>
          <button
            id="modal-context-header-closeBtn"
            type="button"
            onClick={() => setNewProjestModalIsOpen(false)}
          >
            X
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="newProject-name" className="newProject-p">
            Project name
          </label>
          <input
            type="text"
            name="name"
            id="newProject-name"
            placeholder="e.g. Living Room Renovation"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <p className="newProject-p">Room type</p>
          <p id="newProject-p">Select the type of room you're designing</p>
          <div id="typeRoom-btns-box">
            {roomTypes.map((type) => (
              <button
                type="button"
                id="typeRoom-btn"
                key={type.id}
                onClick={() => {
                  setSelectedRoomType(type.id);
                }}
              >
                <span>{type.icon}</span>
                {type.name}
              </button>
            ))}
          </div>
          {errorMessage && <p id="newProject-error">{errorMessage}</p>}
          <button type="submit" id="createProject-btn">
            Create Project
          </button>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import '../styles/smallModal.css';

export default function RenameModal({ initialName, onSave, onCancel }) {
  const [name, setName] = useState(initialName);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave(trimmed);
  }

  return (
    <div className="smallModal-overlay">
      <form className="smallModal-box" onSubmit={handleSubmit}>
        <p className="smallModal-title">Rename project</p>
        <input
          type="text"
          className="smallModal-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />
        <div className="smallModal-btns">
          <button
            type="button"
            className="smallModal-btn smallModal-btn-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="smallModal-btn smallModal-btn-primary"
            disabled={!name.trim()}
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

import '../styles/smallModal.css';

export default function ConfirmDeleteModal({
  onConfirm,
  onCancel,
  text = 'Are you sure you want to delete this project?',
}) {
  return (
    <div className="smallModal-overlay">
      <div className="smallModal-box">
        <p className="smallModal-title">Delete project</p>
        <p className="smallModal-text">{text}</p>
        <div className="smallModal-btns">
          <button
            type="button"
            className="smallModal-btn smallModal-btn-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="smallModal-btn smallModal-btn-primary"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

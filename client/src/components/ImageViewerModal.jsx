import { useEffect } from 'react';
import '../styles/imageViewerModal.css';

export default function ImageViewerModal({ src, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div id="imageViewer-box" onClick={onClose}>
      <button
        id="imageViewer-closeBtn"
        type="button"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>
      <img
        id="imageViewer-img"
        src={src}
        alt=""
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

import { useState } from 'react';
import '../styles/addInspirationModal.css';

export default function AddInspirationModal({ onClose, onAdd }) {
  const [mode, setMode] = useState('link');
  const [url, setUrl] = useState('');
  const [file, setFile] = useState(null);

  function readAsDataUrl(f) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(f);
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (mode === 'link' && url.trim()) {
      onAdd(url.trim());
    } else if (mode === 'upload' && file) {
      onAdd(await readAsDataUrl(file));
    }
  }

  return (
    <div id="inspirationModal-box">
      <div id="inspirationModal-context">
        <div id="inspirationModal-header">
          <p id="inspirationModal-header-h">Add Image</p>
          <button
            id="inspirationModal-closeBtn"
            type="button"
            onClick={onClose}
          >
            X
          </button>
        </div>
        <div id="inspirationModal-tabs">
          <button
            type="button"
            className={`inspirationModal-tab ${mode === 'link' ? 'active' : ''}`}
            onClick={() => setMode('link')}
          >
            By link
          </button>
          <button
            type="button"
            className={`inspirationModal-tab ${mode === 'upload' ? 'active' : ''}`}
            onClick={() => setMode('upload')}
          >
            Upload
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {mode === 'link' ? (
            <input
              type="text"
              id="inspirationModal-input"
              placeholder="https://example.com/image.jpg"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          ) : (
            <label id="inspirationModal-file">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0] || null)}
              />
              {file ? file.name : 'Choose an image from your computer'}
            </label>
          )}
          <button type="submit" id="inspirationModal-submit">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}

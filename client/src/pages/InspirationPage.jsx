import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader.jsx';
import Sidebar from '../components/Sidebar.jsx';
import AddInspirationModal from '../components/AddInspirationModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  getInspirationImages,
  addInspirationImage,
  deleteInspirationImage,
} from '../services/inspirationService.js';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal.jsx';
import ImageViewerModal from '../components/ImageViewerModal.jsx';
import '../styles/myProjectsPage.css';
import '../styles/inspirationPage.css';

function getColumnCount(width) {
  if (width <= 480) return 1;
  if (width <= 800) return 2;
  if (width <= 1100) return 3;
  if (width >= 1800) return 5;
  return 4;
}

export default function InspirationPage() {
  const [images, setImages] = useState([]);
  const [columnCount, setColumnCount] = useState(
    getColumnCount(window.innerWidth)
  );
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [imageToDelete, setImageToDelete] = useState(null);
  const [viewedImage, setViewedImage] = useState(null);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setColumnCount(getColumnCount(window.innerWidth));
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Deal items into columns round-robin so the order reads left to right.
  // null stands for the "+" tile, which always comes last.
  const columns = Array.from({ length: columnCount }, () => []);
  [...images, null].forEach((img, i) => columns[i % columnCount].push(img));

  useEffect(() => {
    const fetchData = async () => {
      try {
        setImages(await getInspirationImages(token));
      } catch (error) {
        if (error.response?.status === 401) {
          navigate('/login');
        } else {
          console.error(
            error.response?.data?.error || 'Failed to load inspiration images'
          );
        }
      }
    };
    fetchData();
  }, [token, navigate]);

  async function handleConfirmDelete() {
    try {
      await deleteInspirationImage(imageToDelete.id, token);
      setImages((prev) => prev.filter((i) => i.id !== imageToDelete.id));
      setImageToDelete(null);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to delete image');
    }
  }

  async function handleAdd(src) {
    try {
      const created = await addInspirationImage(src, token);
      setImages((prev) => [...prev, created]);
      setModalIsOpen(false);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to add image');
    }
  }

  return (
    <>
      <div id="myProjectsPage-header-sidebar-box">
        <AppHeader />
        <Sidebar />
      </div>
      <div id="myProjectsPage-main-box">
        <h1 id="myProjectsPage-main-box-h">Inspiration</h1>
        <p id="myProjectsPage-main-box-p">
          Curated interior ideas to spark your next project
        </p>
        <div id="inspirationPage-grid">
          {columns.map((column, i) => (
            <div key={i} className="inspirationPage-column">
              {column.map((img) =>
                img ? (
                  <div key={img.id} className="inspirationPage-item">
                    <img
                      src={img.src}
                      alt=""
                      onClick={() => setViewedImage(img)}
                    />
                    <button
                      type="button"
                      className="inspirationPage-item-delete"
                      onClick={() => setImageToDelete(img)}
                      aria-label="Delete image"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <button
                    key="add"
                    type="button"
                    id="inspirationPage-add"
                    onClick={() => setModalIsOpen(true)}
                    aria-label="Add image"
                  >
                    +
                  </button>
                )
              )}
            </div>
          ))}
        </div>
      </div>
      {viewedImage && (
        <ImageViewerModal
          src={viewedImage.src}
          onClose={() => setViewedImage(null)}
        />
      )}
      {imageToDelete && (
        <ConfirmDeleteModal
          text="This image will be permanently deleted. This can't be undone."
          onConfirm={handleConfirmDelete}
          onCancel={() => setImageToDelete(null)}
        />
      )}
      {modalIsOpen && (
        <AddInspirationModal
          onClose={() => setModalIsOpen(false)}
          onAdd={handleAdd}
        />
      )}
    </>
  );
}

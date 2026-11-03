import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MoodHomeBtn from './buttons/MoodHomeBtn.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function AppHeader({ onNewProject }) {
  const [headerMenuIsOPen, setHeaderMenuIsOPen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const firstName = user?.name?.trim().split(/\s+/)[0] ?? '';

  function handleLogout() {
    logout();
    navigate('/home');
  }

  return (
    <header id="header-box">
      <MoodHomeBtn />
      <div id="header-box-wrapper">
        {onNewProject && (
          <button type="button" id="header-box-btn" onClick={onNewProject}>
            + New Project
          </button>
        )}
        <div id="headerMenu">
          <button
            id="headerMenu-btn"
            type="button"
            onClick={() => setHeaderMenuIsOPen(!headerMenuIsOPen)}
          >
            {firstName} &#11167;
          </button>
          {headerMenuIsOPen && (
            <div id="headerMenu-dropdown">
              <button
                type="button"
                className="headerMenu-dropdown-btn"
                onClick={handleLogout}
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

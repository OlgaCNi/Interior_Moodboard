import { Link } from 'react-router-dom';
import Settings from '../assets/gear.svg';
import Folder from '../assets/folder.svg';
import Bookmark from '../assets/bookmark-heart.svg';
import Trash from '../assets/trash.svg';
import '../styles/sidebar.css';

export default function Sidebar() {
  return (
    <aside id="sidebar-box">
      <div className="icon-wrapper">
        <Link to="/myprojects" className="icon-text">
          My Projects
        </Link>
        <img src={Folder} className="icon-img" />
      </div>
      <div className="icon-wrapper">
        <Link to="/inspiration" className="icon-text">
          Inspiration
        </Link>
        <img src={Bookmark} className="icon-img" />
      </div>
      <div className="icon-wrapper">
        <Link to="/trash" className="icon-text">
          Trash
        </Link>
        <img src={Trash} className="icon-img" />
      </div>
    </aside>
  );
}

import { Link } from 'react-router-dom';
import './moodHomeBtn.css';

export default function MoodHomeBtn() {
  return (
    <Link id="header_title" to="/home">
      mood.
    </Link>
  );
}

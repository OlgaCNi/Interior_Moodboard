import './loginBtn.css';
import { Link } from 'react-router-dom';

export default function LoginBtn() {
  return (
    <Link id="login-btn" to="/login">
      Log in
    </Link>
  );
}

import './signUpBtn.css';
import { Link } from 'react-router-dom';

export default function SignUpBtn() {
  return (
    <Link id="signup-btn" to="/signup">
      Sign up
    </Link>
  );
}

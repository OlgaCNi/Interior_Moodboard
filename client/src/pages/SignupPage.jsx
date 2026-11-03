import '../styles/signupPage.css';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import SignupImg from '../assets/2.jpg';
import MoodHomeBtn from '../components/buttons/MoodHomeBtn';
import { useState } from 'react';
import MailIcon from '../assets/envelope.svg';
import LockIcon from '../assets/lock.svg';
import EyeIcon from '../assets/eye.svg';
import EyeToCloseIcon from '../assets/eye-slash.svg';
import { registerUser } from '../services/authService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [signupFormData, setSignupFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setSignupFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { user, token } = await registerUser(signupFormData);
      login(user, token);
      navigate('/myprojects');
    } catch (error) {
      console.error(error.response?.data?.error || 'Registration failed');
    }
  }
  return (
    <div id="signup-box">
      <header id="header-box">
        <MoodHomeBtn />
        <div id="header-p">
          <p className="header-p">Already have an account?</p>
          <Link className="header-p" to="/login">
            Log in
          </Link>
        </div>
      </header>
      <main id="signup-main">
        <div id="signup-main-box">
          <h1 id="signup-main-header">Create your accont</h1>
          <p id="signup-main-p">
            Join mood. and start designing
            <br />
            beautiful spaces.
          </p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="signup-fullname" className="signup-label">
              Full name
            </label>
            <br />
            <input
              className="signup-input"
              type="text"
              id="signup-fullname"
              placeholder="Your name"
              name="name"
              value={signupFormData.name}
              onChange={handleChange}
            />
            <label htmlFor="signup-email" className="signup-label">
              Email
            </label>
            <br />
            <div className="signup-input-wrapper">
              <input
                className="signup-input"
                type="email"
                id="signup-email"
                placeholder="you@email.com"
                name="email"
                value={signupFormData.email}
                onChange={handleChange}
              />
              <img src={MailIcon} className="signup-input-icon" />
            </div>
            <label htmlFor="signup-password" className="signup-label">
              Password
            </label>
            <br />
            <div className="signup-input-wrapper">
              <input
                className="signup-input"
                type={showPassword ? 'text' : 'password'}
                id="signup-password"
                placeholder="Create a password"
                name="password"
                value={signupFormData.password}
                onChange={handleChange}
              />
              <img src={LockIcon} className="signup-input-icon" />
              <img
                src={showPassword ? EyeIcon : EyeToCloseIcon}
                className="signup-input-icon2"
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>
            <p id="signup-input-p">At least 8 characters</p>
            <button type="submit" id="signup-submit-btn">
              Create account
            </button>
          </form>
        </div>
        <div id="signup-main-img">
          <img src={SignupImg} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

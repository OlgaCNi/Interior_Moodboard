import { useState } from 'react';
import MoodHomeBtn from '../components/buttons/MoodHomeBtn';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import LoginImg from '../assets/3.jpg';
import '../styles/loginPage.css';
import MailIcon from '../assets/envelope.svg';
import LockIcon from '../assets/lock.svg';
import EyeIcon from '../assets/eye.svg';
import EyeToCloseIcon from '../assets/eye-slash.svg';
import { loginUser } from '../services/authService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [loginFormData, setLoginFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage('');
    try {
      const { user, token } = await loginUser(loginFormData);
      login(user, token);
      navigate('/myprojects');
    } catch (error) {
      setErrorMessage(error.response?.data?.error || 'Login failed');
      console.error(errorMessage);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setLoginFormData((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div id="login-box">
      <header id="header-box">
        <MoodHomeBtn />
        <div id="header-p">
          <p className="header-p">Don't have an account?</p>
          <Link className="header-p" to="/signup">
            Sign up
          </Link>
        </div>
      </header>
      <main id="login-main">
        <div id="login-main-box">
          <h1 id="login-main-header">Welcome back</h1>
          <p id="signup-main-p">
            Log in to your account and continue
            <br />
            designing beautiful spaces.
          </p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email</label>
            <div className="login-input-wrapper">
              <input
                type="email"
                className="login-input"
                id="login-email"
                placeholder="you@email.com"
                name="email"
                value={loginFormData.email}
                onChange={handleChange}
              />
              <img src={MailIcon} className="login-input-icon" />
            </div>
            <label htmlFor="login-password">Password</label>
            <div className="login-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                className="login-input"
                id="login-password"
                placeholder="Enter your password"
                name="password"
                value={loginFormData.password}
                onChange={handleChange}
              />
              <img src={LockIcon} className="login-input-icon" />
              <img
                src={showPassword ? EyeIcon : EyeToCloseIcon}
                className="login-input-icon2"
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>
            {errorMessage && <p id="login-error">{errorMessage}</p>}
            <button type="submit" id="login-submit-btn">
              Log in
            </button>
          </form>
        </div>
        <div id="login-main-img">
          <img src={LoginImg} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

import '../styles/homePage.css';
import HomePageImg from '../assets/1.jpg';
import { Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();
  console.log('user from context:', user);
  const isLoggedin = Boolean(user);
  const navigate = useNavigate();
  function handleStartCreating() {
    if (isLoggedin) {
      navigate('/myprojects');
    } else {
      navigate('/login');
    }
  }
  return (
    <div id="homePage-box">
      <Header />
      <main id="homePage-main">
        <div id="homePage-main-txt">
          <h1>
            Create spaces <br />
            that feel like you
          </h1>
          <p>
            Collect furniture, decor and materials. <br />
            Compose your moodboard and <br />
            keep your budget in one beautiful place.
          </p>
          <button type="button" onClick={handleStartCreating}>
            Start creating
          </button>
          <br />
          <Link>See how it works →</Link>
        </div>
        <div id="homePage-main-img">
          <img src={HomePageImg} alt="Home-page-image" />
        </div>
      </main>
      <Footer />
    </div>
  );
}

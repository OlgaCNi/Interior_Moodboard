import LoginBtn from '../components/buttons/LoginBtn.jsx';
import SignUpBtn from '../components/buttons/SignUpBtn.jsx';
import '../styles/header.css';
import MoodHomeBtn from './buttons/MoodHomeBtn.jsx';

export default function Header() {
  return (
    <div id="header-box">
      <MoodHomeBtn />
      <div id="header-btns">
        <div id="header-btn-login<">
          <LoginBtn />
        </div>
        <div id="header-btn-signup">
          <SignUpBtn />
        </div>
      </div>
    </div>
  );
}

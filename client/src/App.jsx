import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import MyProjectsPage from './pages/MyProjectsPage.jsx';
import ProjectBoardPage from './pages/ProjectBoardPage.jsx';
import TrashPage from './pages/TrashPage.jsx';
import InspirationPage from './pages/InspirationPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/myprojects" element={<MyProjectsPage />} />
          <Route path="/trash" element={<TrashPage />} />
          <Route path="/inspiration" element={<InspirationPage />} />
          <Route path="/projects/:id" element={<ProjectBoardPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;

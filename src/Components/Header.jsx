import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ role, setRole }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    setRole('');
    // Replace history entry to prevent navigating back to protected pages
    navigate('/', { replace: true });
  };

  return (
    <header className="header">
      <h1 className="logo"><span role="img" aria-label="graduation cap">🎓</span> LearnMate LMS
      </h1>
      <nav className="nav-links">
        {!role && (
          <>
            <Link className="nav-link" to="/">
              <span role="img" aria-label="login">🔐</span> Login
            </Link>
            <Link className="nav-link" to="/register">
              <span role="img" aria-label="register">📝</span> Register
            </Link>
          </>
        )}

        {role === 'admin' && (
          <>
            <Link to="/admin" className="nav-link">
              <span role="img" aria-label="admin">🛠️</span> Admin Home
            </Link>
            <Link to="/addCategory" className="nav-link">
              <span role="img" aria-label="add category">➕</span> Add Category
            </Link>
            <Link to="/addSubject" className="nav-link">
              <span role="img" aria-label="add subject">➕</span> Add Subject
            </Link>
            <Link to="/allSubject" className="nav-link">
              <span role="img" aria-label="view subjects">📚</span> All Subjects
            </Link>
            <Link to="/addChapter" className="nav-link"><span role="img" aria-label="add chapter">➕</span> Add Chapter</Link>
            <button onClick={handleLogout} className="logout-btn">
              <span role="img" aria-label="logout">🚪</span> Logout
            </button>
          </>
        )}

        {role === 'user' && (
          <>
            <Link className="nav-link" to="/user">
              <span role="img" aria-label="user home">👤</span> User Home
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              <span role="img" aria-label="logout">🚪</span> Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../../redux/slices/authSlice';
import { FiGrid, FiCheckSquare, FiLogOut } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const handleLogout = () => {
    if (window.confirm('Log out?')) {
      dispatch(logoutUser());
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="top-navbar">
      <div className="nav-brand" onClick={() => navigate('/dashboard')}>
        <div className="logo-icon">T</div>
        <span className="logo-text">Taskify</span>
      </div>

      <div className="nav-links">
        <button 
          className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
          onClick={() => navigate('/dashboard')}
        >
          <FiGrid /> Dashboard
        </button>
        <button 
          className={`nav-link ${isActive('/tasks') ? 'active' : ''}`}
          onClick={() => navigate('/tasks')}
        >
          <FiCheckSquare /> Tasks
        </button>
      </div>

      <div className="nav-actions">
        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { toggleSidebar } from '../../redux/slices/uiSlice';
import { logoutUser } from '../../redux/slices/authSlice';
import { 
  FiGrid, 
  FiCheckSquare, 
  FiX,
  FiLogOut
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isSidebarOpen } = useSelector((state) => state.ui);

  const menuItems = [
    { name: 'Dashboard', icon: <FiGrid />, path: '/dashboard' },
    { name: 'Tasks', icon: <FiCheckSquare />, path: '/tasks' },
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      dispatch(logoutUser());
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">T</div>
        <span className="logo-text">Taskify</span>
        <button className="mobile-close" onClick={() => dispatch(toggleSidebar())}>
          <FiX />
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item) => (
            <li 
              key={item.name}
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.name}</span>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <ul className="nav-list">
          <li className="nav-item logout" onClick={handleLogout}>
            <span className="nav-icon"><FiLogOut /></span>
            <span className="nav-label">Logout</span>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;

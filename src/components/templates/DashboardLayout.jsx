import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '../../redux/slices/uiSlice';
import Sidebar from '../organisms/Sidebar';
import { FiMenu } from 'react-icons/fi';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  const dispatch = useDispatch();

  return (
    <div className="dashboard-grid">
      <header className="mobile-header">
        <button onClick={() => dispatch(toggleSidebar())} className="menu-toggle">
          <FiMenu />
        </button>
        <span className="mobile-logo">Taskify</span>
      </header>
      
      <Sidebar />
      <main className="main-content fade-in">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;

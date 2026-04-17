import React from 'react';
import Navbar from '../organisms/Navbar';

const DashboardLayout = ({ children }) => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container fade-in" style={{ flex: 1, padding: '2rem 1rem' }}>
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;

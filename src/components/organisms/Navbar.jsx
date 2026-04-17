import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../redux/slices/authSlice';
import Button from '../atoms/Button';
import { FiLogOut } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Navbar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    toast.success('Logged out successfully');
  };

  return (
    <nav style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '32px', height: '32px', background: 'var(--primary)',
            borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 'bold', color: 'white'
          }}>✓</div>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>TaskPro</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'none' }} className="user-email">
            {user?.email}
          </span>
          <style>{`@media (min-width: 640px) { .user-email { display: inline !important; } }`}</style>
          <Button variant="secondary" onClick={handleLogout} style={{ padding: '0.5rem 1rem', width: 'auto' }}>
            <FiLogOut style={{ marginRight: '0.5rem' }} /> Logout
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

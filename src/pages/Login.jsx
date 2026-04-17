import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../redux/slices/authSlice';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/templates/AuthLayout';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    if(!email || !password) {
      toast.error('Please fill all fields');
      return;
    }
    const resultAction = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(resultAction)) {
      toast.success('Welcome back!');
    } else {
      toast.error(resultAction.payload || 'Failed to login');
    }
  };

  return (
    <AuthLayout title="Sign In" subtitle="Welcome back! Please enter your details.">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Input 
          label="Email" 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="Enter your email" 
          required 
        />
        <Input 
          label="Password" 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="••••••••" 
          required 
        />
        <Button type="submit" loading={loading} style={{ marginTop: '1rem' }}>
          Sign In
        </Button>
      </form>
      <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Don't have an account? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: '500' }}>Sign up</Link>
      </p>
    </AuthLayout>
  );
};

export default Login;

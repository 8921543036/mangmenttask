import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signupUser, clearError } from '../redux/slices/authSlice';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/templates/AuthLayout';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';
import { toast } from 'react-toastify';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    
    if(!email || !password || !confirmPassword) {
      toast.error('Please fill all fields');
      return;
    }
    if(password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if(password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    const resultAction = await dispatch(signupUser({ email, password }));
    if (signupUser.fulfilled.match(resultAction)) {
      toast.success('Account created successfully!');
    } else {
      toast.error(resultAction.payload || 'Failed to sign up');
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join us and start managing your tasks.">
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
          placeholder="Create a password" 
          required 
        />
        <Input 
          label="Confirm Password" 
          type="password" 
          value={confirmPassword} 
          onChange={(e) => setConfirmPassword(e.target.value)} 
          placeholder="Confirm your password" 
          required 
        />
        <Button type="submit" loading={loading} style={{ marginTop: '1rem' }}>
          Sign Up
        </Button>
      </form>
      <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '500' }}>Log in</Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;

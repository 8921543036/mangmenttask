import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import TasksPage from '../pages/TasksPage';
import TaskDetails from '../pages/TaskDetails';
import TaskFormPage from '../pages/TaskFormPage';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <Signup />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/tasks" 
        element={
          <ProtectedRoute>
            <TasksPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/task/new" 
        element={
          <ProtectedRoute>
            <TaskFormPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/task/edit/:id" 
        element={
          <ProtectedRoute>
            <TaskFormPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/task/:id" 
        element={
          <ProtectedRoute>
            <TaskDetails />
          </ProtectedRoute>
        } 
      />
      <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
    </Routes>
  );
};

export default AppRoutes;

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, deleteTask, updateTask } from '../redux/slices/taskSlice';
import DashboardLayout from '../components/templates/DashboardLayout';
import TaskList from '../components/organisms/TaskList';
import TaskForm from '../components/organisms/TaskForm';
import { toast } from 'react-toastify';
import Button from '../components/atoms/Button';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, status } = useSelector((state) => state.tasks);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchTasks(user.uid));
    }
  }, [dispatch, user]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const res = await dispatch(deleteTask(id));
      if (deleteTask.fulfilled.match(res)) {
        toast.success('Task deleted');
      } else {
        toast.error('Failed to delete task');
      }
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleStatusChange = async (id, newStatus) => {
    await dispatch(updateTask({ id, updates: { status: newStatus } }));
    toast.success('Status updated');
  };

  const openNewForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Your Tasks</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your day effectively.</p>
        </div>
        <Button onClick={openNewForm} style={{ width: 'auto' }}>+ New Task</Button>
      </div>

      {status === 'loading' ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Loading tasks...</div>
      ) : (
        <TaskList 
          tasks={items} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          onStatusChange={handleStatusChange} 
        />
      )}

      {isFormOpen && (
        <TaskForm 
          task={editingTask} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </DashboardLayout>
  );
};

export default Dashboard;

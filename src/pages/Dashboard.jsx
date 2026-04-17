import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchTasks, deleteTask } from '../redux/slices/taskSlice';
import DashboardLayout from '../components/templates/DashboardLayout';
import TaskCard from '../components/molecules/TaskCard';
import { toast } from 'react-toastify';
import { FiSearch, FiPlus } from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { items, status } = useSelector((state) => state.tasks);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchTasks(user.uid));
    }
  }, [dispatch, user]);

  const filteredTasks = items.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      const res = await dispatch(deleteTask(id));
      if (deleteTask.fulfilled.match(res)) {
        toast.success('Task deleted');
      }
    }
  };

  const handleEdit = (task) => {
    navigate(`/task/edit/${task.id}`);
  };

  const handleAddNew = () => {
    navigate('/task/new');
  };

  return (
    <DashboardLayout>
      <header className="welcome-header">
        <h1>Hi, {user?.displayName || user?.email?.split('@')[0] || 'User'}</h1>
        <p>Let's finish your task today!</p>
      </header>

      <section className="today-task-hero">
        <div className="hero-content">
          <h2>Today Task</h2>
          <p>Check your daily tasks and schedules</p>
          <button className="btn btn-primary" onClick={handleAddNew}>
            Add New Task
          </button>
        </div>
        <div className="hero-illustration">
          <div className="illustration-placeholder">🚀</div>
        </div>
      </section>

      <section className="task-list-section">
        <div className="section-header">
          <h3>Tasks Progress</h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="search-bar">
              <FiSearch />
              <input 
                type="text" 
                placeholder="Search tasks..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={handleAddNew}>
              <FiPlus /> Add Task
            </button>
          </div>
        </div>

        {status === 'loading' ? (
          <div className="loading-spinner">Loading tasks...</div>
        ) : (
          <div className="tasks-grid">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onEdit={handleEdit} 
                  onDelete={handleDelete} 
                />
              ))
            ) : (
              <div className="empty-search">No tasks found matching "{searchTerm}"</div>
            )}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
};

export default Dashboard;

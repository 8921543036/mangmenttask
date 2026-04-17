import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchTasks, deleteTask } from '../redux/slices/taskSlice';
import DashboardLayout from '../components/templates/DashboardLayout';
import TaskCard from '../components/molecules/TaskCard';
import { FiFilter, FiPlus } from 'react-icons/fi';
import './TasksPage.css';

const TasksPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { items, status } = useSelector((state) => state.tasks);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchTasks(user.uid));
    }
  }, [dispatch, user]);

  const filteredTasks = items.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  const handleEdit = (task) => navigate(`/task/edit/${task.id}`);
  
  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      await dispatch(deleteTask(id));
    }
  };

  const statusCounts = {
    Todo: items.filter(t => t.status === 'Todo').length,
    'In Progress': items.filter(t => t.status === 'In Progress').length,
    Done: items.filter(t => t.status === 'Done').length,
  };

  return (
    <DashboardLayout>
      <div className="tasks-page-container fade-in">
        <header className="tasks-header">
          <div>
            <h1>My Tasks</h1>
            <p>You have {items.length} tasks in total</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/task/new')}>
            <FiPlus /> New Task
          </button>
        </header>

        <nav className="status-tabs">
          {['All', 'Todo', 'In Progress', 'Done'].map(s => (
            <button 
              key={s} 
              className={`tab-btn ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s} 
              {s !== 'All' && <span className="count">{statusCounts[s]}</span>}
            </button>
          ))}
        </nav>

        <section className="tasks-list-grid">
          {status === 'loading' ? (
            <div className="loading">Loading tasks...</div>
          ) : filteredTasks.length > 0 ? (
            <div className="tasks-grid">
              {filteredTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onEdit={handleEdit} 
                  onDelete={handleDelete} 
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No tasks found in "{filter}"</p>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
};

export default TasksPage;

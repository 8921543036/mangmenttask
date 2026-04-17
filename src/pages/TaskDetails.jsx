import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateTask, deleteTask } from '../redux/slices/taskSlice';
import DashboardLayout from '../components/templates/DashboardLayout';
import { FiArrowLeft, FiClock, FiCheckCircle, FiEdit3, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import './TaskDetails.css';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.tasks);
  const [task, setTask] = useState(null);

  useEffect(() => {
    const foundTask = items.find(item => item.id === id);
    if (foundTask) {
      setTask(foundTask);
    }
  }, [id, items]);

  const handleStatusToggle = async () => {
    const newStatus = task.status === 'Done' ? 'In Progress' : 'Done';
    const res = await dispatch(updateTask({ id, updates: { status: newStatus } }));
    if (updateTask.fulfilled.match(res)) {
      toast.success(`Task marked as ${newStatus}`);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this task?')) {
      const res = await dispatch(deleteTask(id));
      if (deleteTask.fulfilled.match(res)) {
        toast.success('Task deleted');
        navigate('/dashboard');
      }
    }
  };

  if (!task) return (
    <DashboardLayout>
      <div className="loading-state">Loading task details...</div>
    </DashboardLayout>
  );

  return (
    <DashboardLayout>
      <div className="task-details-container fade-in">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back to Dashboard
        </button>

        <div className="task-details-card card">
          <div className="task-details-header">
            <div className="header-left">
              <span className="details-status" style={{ 
                background: task.status === 'Done' ? 'var(--success)' : 'var(--warning)',
                color: 'white'
              }}>
                {task.status}
              </span>
              <h1 className="details-title">{task.title}</h1>
            </div>
            <div className="header-actions">
              <button className="btn btn-outline" onClick={handleStatusToggle}>
                <FiCheckCircle /> {task.status === 'Done' ? 'Mark Incomplete' : 'Mark Done'}
              </button>
              <button className="btn btn-danger-outline" onClick={handleDelete}>
                <FiTrash2 /> Delete
              </button>
            </div>
          </div>

          <div className="details-meta-grid">
            <div className="meta-item">
              <label>Created On</label>
              <div className="meta-value">
                <FiClock />
                {new Date(task.createdAt).toLocaleDateString()}
              </div>
            </div>
            <div className="meta-item">
              <label>Due Date</label>
              <div className="meta-value">
                <FiCalendar />
                {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No deadline'}
              </div>
            </div>
            <div className="meta-item">
              <label>Progress</label>
              <div className="progress-display">
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${task.progress}%`, background: 'var(--primary)' }} />
                </div>
                <span>{task.progress}%</span>
              </div>
            </div>
          </div>

          <div className="details-content">
            <label>Description</label>
            <p>{task.description || 'No description provided for this task.'}</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

// Internal icon component for this file if not imported
const FiCalendar = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

export default TaskDetails;

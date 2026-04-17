import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';
import './TaskCard.css';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const navigate = useNavigate();
  
  const formatDate = (timestamp) => {
    if (!timestamp) return 'No date';
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const calculateRemainingDays = (dueDate) => {
    if (!dueDate) return null;
    const today = new Date();
    const target = new Date(dueDate);
    const diff = target - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? `${days} days left` : days === 0 ? 'Due today' : 'Overdue';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Done': return 'var(--success)';
      case 'In Progress': return 'var(--warning)';
      default: return 'var(--primary-soft)';
    }
  };

  return (
    <div className="task-card card" onClick={() => navigate(`/task/${task.id}`)} style={{ cursor: 'pointer' }}>
      <div className="task-card-header">
        <span className="task-date">{formatDate(task.dueDate || task.createdAt)}</span>
        <div className="task-actions" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => onEdit(task)} className="action-btn edit"><FiEdit2 /></button>
          <button onClick={() => onDelete(task.id)} className="action-btn delete"><FiTrash2 /></button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>
      <p className="task-desc">{task.description || 'Designing for mobile app...'}</p>

      <div className="task-progress-section">
        <div className="progress-label">
          <span>Progress</span>
          <span>{task.progress || 0}%</span>
        </div>
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ 
              width: `${task.progress || 0}%`,
              background: getStatusColor(task.status)
            }}
          />
        </div>
      </div>

      <div className="task-card-footer">
        <div className="task-meta">
          <FiClock />
          <span>{calculateRemainingDays(task.dueDate) || 'No deadline'}</span>
        </div>
        <div className="status-indicator" style={{ background: getStatusColor(task.status) }}>
          {task.status}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

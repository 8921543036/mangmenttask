import React from 'react';
import { FiEdit2, FiTrash2, FiClock, FiCheckCircle } from 'react-icons/fi';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isDone = task.status === 'Done';

  const handleStatusToggle = () => {
    const nextStatus = task.status === 'Todo' ? 'In Progress' : task.status === 'In Progress' ? 'Done' : 'Todo';
    onStatusChange(task.id, nextStatus);
  };

  const statusColorMap = {
    'Todo': 'status-todo',
    'In Progress': 'status-inprogress',
    'Done': 'status-done',
  };

  return (
    <div style={{
      background: 'var(--surface)',
      borderRadius: '1rem',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      border: '1px solid rgba(255,255,255,0.05)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      opacity: isDone ? 0.7 : 1,
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.2)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', textDecoration: isDone ? 'line-through' : 'none' }}>
          {task.title}
        </h3>
        <span className={`status-badge ${statusColorMap[task.status] || 'status-todo'}`}>
          {task.status}
        </span>
      </div>
      
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', flex: 1, lineHeight: '1.5' }}>
        {task.description || 'No description provided.'}
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
          <FiClock />
          <span>{task.createdAt?.toMillis ? new Date(task.createdAt.toMillis()).toLocaleDateString() : 'Just now'}</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={handleStatusToggle} 
            title="Toggle Status"
            style={{ color: isDone ? 'var(--success)' : 'var(--text-muted)', padding: '0.25rem' }}
          >
            <FiCheckCircle size={18} />
          </button>
          <button 
            onClick={() => onEdit(task)} 
            title="Edit Task"
            style={{ color: 'var(--primary)', padding: '0.25rem' }}
          >
            <FiEdit2 size={18} />
          </button>
          <button 
            onClick={() => onDelete(task.id)} 
            title="Delete Task"
            style={{ color: 'var(--danger)', padding: '0.25rem' }}
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

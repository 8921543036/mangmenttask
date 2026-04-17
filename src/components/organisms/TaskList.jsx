import React from 'react';
import TaskCard from '../molecules/TaskCard';

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--surface)', borderRadius: '1rem', border: '1px dashed var(--border)' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>No tasks found</h3>
        <p style={{ color: 'var(--text-muted)' }}>Get started by creating a new task.</p>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
      gap: '1.5rem' 
    }}>
      {tasks.map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          onEdit={onEdit} 
          onDelete={onDelete} 
          onStatusChange={onStatusChange} 
        />
      ))}
    </div>
  );
};

export default TaskList;

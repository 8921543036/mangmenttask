import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { addTask, updateTask } from '../redux/slices/taskSlice';
import DashboardLayout from '../components/templates/DashboardLayout';
import { FiArrowLeft, FiSave } from 'react-icons/fi';
import { toast } from 'react-toastify';
import './TaskFormPage.css';

const TaskFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.tasks);
  
  const isEditMode = !!id;
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Todo',
    progress: 0,
    dueDate: '',
  });

  useEffect(() => {
    if (isEditMode && items.length > 0) {
      const taskToEdit = items.find(item => item.id === id);
      if (taskToEdit) {
        setFormData(taskToEdit);
      }
    }
  }, [id, isEditMode, items]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return toast.error('Title is required');

    let res;
    if (isEditMode) {
      res = await dispatch(updateTask({ id, updates: formData }));
    } else {
      res = await dispatch(addTask({ ...formData, userId: user.uid }));
    }

    if (res.meta.requestStatus === 'fulfilled') {
      toast.success(`Task ${isEditMode ? 'updated' : 'added'}`);
      navigate('/dashboard');
    }
  };

  return (
    <DashboardLayout>
      <div className="form-page-container fade-in">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>

        <div className="form-card card">
          <div className="form-header">
            <h1>{isEditMode ? 'Edit Task' : 'Create New Task'}</h1>
            <p>Fill in the details below to manage your task.</p>
          </div>

          <form onSubmit={handleSubmit} className="task-page-form">
            <div className="form-group">
              <label>Title</label>
              <input 
                type="text" 
                placeholder="What needs to be done?"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea 
                placeholder="Add more details about this task..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Todo">Todo</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input 
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Progress ({formData.progress}%)</label>
              <input 
                type="range" 
                min="0" 
                max="100"
                value={formData.progress}
                onChange={(e) => setFormData({...formData, progress: parseInt(e.target.value)})}
                className="progress-range"
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <FiSave /> {isEditMode ? 'Save Changes' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TaskFormPage;

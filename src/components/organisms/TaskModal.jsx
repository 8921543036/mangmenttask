import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeModal } from '../../redux/slices/uiSlice';
import { addTask, updateTask } from '../../redux/slices/taskSlice';
import { toast } from 'react-toastify';
import { FiX } from 'react-icons/fi';
import './TaskModal.css';

const TaskModal = () => {
  const dispatch = useDispatch();
  const { modal } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Todo',
    progress: 0,
    dueDate: '',
  });

  useEffect(() => {
    if (modal.type === 'edit' && modal.data) {
      setFormData(modal.data);
    }
  }, [modal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return toast.error('Title is required');

    let res;
    if (modal.type === 'edit') {
      res = await dispatch(updateTask({ id: modal.data.id, updates: formData }));
    } else {
      res = await dispatch(addTask({ ...formData, userId: user.uid }));
    }

    if (res.meta.requestStatus === 'fulfilled') {
      toast.success(`Task ${modal.type === 'edit' ? 'updated' : 'added'}`);
      dispatch(closeModal());
    }
  };

  return (
    <div className="modal-overlay" onClick={() => dispatch(closeModal())}>
      <div className="modal-content card fade-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{modal.type === 'edit' ? 'Edit Task' : 'Add New Task'}</h2>
          <button className="close-btn" onClick={() => dispatch(closeModal())}><FiX /></button>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label>Task Title</label>
            <input 
              type="text" 
              placeholder="e.g. Design Landing Page"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              placeholder="What needs to be done?"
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
              <label>Progress (%)</label>
              <input 
                type="number" 
                min="0" 
                max="100"
                value={formData.progress}
                onChange={(e) => setFormData({...formData, progress: parseInt(e.target.value)})}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input 
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={() => dispatch(closeModal())}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {modal.type === 'edit' ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;

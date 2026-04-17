import React from 'react';
import { useSelector } from 'react-redux';
import { FiCalendar, FiMoreHorizontal } from 'react-icons/fi';
import './RightPanel.css';

const RightPanel = () => {
  const { user } = useSelector((state) => state.auth);

  const schedule = [
    { id: 1, time: '09:00', title: 'UI Motion', duration: '10:00am - 12:00pm', color: '#6C5CE7' },
    { id: 2, time: '12:00', title: 'UI Design', duration: '12:00pm - 01:00pm', color: '#A29BFE' },
  ];

  const batchmates = [
    { name: 'Rinsen Jey', role: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?u=rinsen' },
    { name: 'Kim Jee yong', role: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?u=kim' },
  ];

  const today = new Date();
  const weekDays = [];
  const currentDay = today.getDate();
  const currentMonth = today.toLocaleString('default', { month: 'long' });

  for (let i = -2; i <= 3; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);
    weekDays.push({
      num: d.getDate(),
      name: d.toLocaleString('default', { weekday: 'short' }).toLowerCase(),
      isToday: i === 0
    });
  }

  return (
    <aside className="right-panel">
      <div className="user-profile-card">
        <img src={user?.photoURL || "https://i.pravatar.cc/150?u=user"} alt="Profile" className="profile-img" />
        <div className="profile-info">
          <h3>{user?.displayName || user?.email || 'User'}</h3>
          <p>{user?.email || 'UI/UX Designer'}</p>
        </div>
      </div>

      <div className="calendar-widget card">
        <div className="calendar-header">
          <h4>{currentMonth}</h4>
          <button className="add-task-mini">+ Add Task</button>
        </div>
        <div className="calendar-days">
          {weekDays.map((day, idx) => (
            <div key={idx} className={`day-item ${day.isToday ? 'active' : ''}`}>
              <span className="day-num">{day.num}</span>
              <span className="day-name">{day.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="schedule-section">
        <div className="schedule-list">
          {schedule.map((item) => (
            <div key={item.id} className="schedule-item">
              <span className="time-slot">{item.time}</span>
              <div className="schedule-card" style={{ borderLeftColor: item.color }}>
                <div className="schedule-content">
                  <h5>{item.title}</h5>
                  <span>{item.duration}</span>
                </div>
                <FiMoreHorizontal />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="batchmates-section card">
        <h4>Batchmates</h4>
        <div className="mates-list">
          {batchmates.map((mate, i) => (
            <div key={i} className="mate-item">
              <img src={mate.avatar} alt={mate.name} />
              <div className="mate-info">
                <h6>{mate.name}</h6>
                <span>{mate.role}</span>
              </div>
            </div>
          ))}
        </div>
        <button className="btn-see-all">See all</button>
      </div>
    </aside>
  );
};

export default RightPanel;

import React, { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    const notification = { id, message, type };
    setNotifications(prev => [...prev, notification]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
};

const NotificationContainer = () => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      {notifications.map((notification, index) => (
        <div
          key={notification.id}
          className="slide-in-right"
          style={{
            padding: '12px 16px',
            borderRadius: '6px',
            color: 'white',
            backgroundColor: notification.type === 'success' ? '#28a745' : 
                           notification.type === 'error' ? '#dc3545' : '#007bff',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            cursor: 'pointer',
            minWidth: '300px',
            animationDelay: `${index * 0.1}s`,
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
          onClick={() => removeNotification(notification.id)}
        >
          <span style={{ fontSize: '16px' }}>
            {notification.type === 'success' ? '✅' : 
             notification.type === 'error' ? '❌' : 'ℹ️'}
          </span>
          <span style={{ flex: 1 }}>{notification.message}</span>
          <span style={{ opacity: 0.7 }}>×</span>
        </div>
      ))}
    </div>
  );
};
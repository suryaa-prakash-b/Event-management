import React, { useState, useEffect } from 'react';
import { eventAPI, registrationAPI } from '../services/api';

const EventAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    popularEventType: '',
    departmentStats: {},
    upcomingEvents: 0,
    seatUtilization: 0
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const eventsResponse = await eventAPI.getAllEvents();
      const events = eventsResponse.data;

      // Calculate analytics
      const totalEvents = events.length;
      const totalSeats = events.reduce((sum, event) => sum + event.totalSeats, 0);
      const totalRegistered = events.reduce((sum, event) => sum + event.registeredCount, 0);
      const seatUtilization = totalSeats > 0 ? ((totalRegistered / totalSeats) * 100).toFixed(1) : 0;

      // Event type popularity
      const typeCount = {};
      events.forEach(event => {
        typeCount[event.type] = (typeCount[event.type] || 0) + event.registeredCount;
      });
      const popularEventType = Object.keys(typeCount).reduce((a, b) => 
        typeCount[a] > typeCount[b] ? a : b, '');

      // Department stats
      const departmentStats = {};
      events.forEach(event => {
        if (!departmentStats[event.department]) {
          departmentStats[event.department] = { events: 0, registrations: 0 };
        }
        departmentStats[event.department].events++;
        departmentStats[event.department].registrations += event.registeredCount;
      });

      // Upcoming events
      const today = new Date();
      const upcomingEvents = events.filter(event => new Date(event.date) > today).length;

      setAnalytics({
        totalEvents,
        totalRegistrations: totalRegistered,
        popularEventType,
        departmentStats,
        upcomingEvents,
        seatUtilization
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  return (
    <div style={{ marginBottom: '30px' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px' }}>
        <div style={{
          width: '50px',
          height: '50px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '15px'
        }}>
          📊
        </div>
        <div>
          <h3 style={{ color: '#2d3748', marginBottom: '5px' }}>Event Analytics Dashboard</h3>
          <p style={{ color: '#718096' }}>Real-time insights and statistics</p>
        </div>
      </div>
      
      {/* Key Metrics */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div className="card" style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '25px', 
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
            {analytics.totalEvents}
          </div>
          <p style={{ opacity: 0.9, fontSize: '16px' }}>Total Events</p>
        </div>
        
        <div className="card" style={{ 
          background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
          color: 'white',
          padding: '25px', 
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
            {analytics.totalRegistrations}
          </div>
          <p style={{ opacity: 0.9, fontSize: '16px' }}>Total Registrations</p>
        </div>
        
        <div className="card" style={{ 
          background: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
          color: 'white',
          padding: '25px', 
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
            {analytics.upcomingEvents}
          </div>
          <p style={{ opacity: 0.9, fontSize: '16px' }}>Upcoming Events</p>
        </div>
        
        <div className="card" style={{ 
          background: 'linear-gradient(135deg, #9f7aea 0%, #805ad5 100%)',
          color: 'white',
          padding: '25px', 
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
            {analytics.seatUtilization}%
          </div>
          <p style={{ opacity: 0.9, fontSize: '16px' }}>Seat Utilization</p>
        </div>
      </div>

      {/* Popular Event Type */}
      <div className="card" style={{ 
        padding: '25px', 
        marginBottom: '25px',
        background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
          <span style={{ fontSize: '24px', marginRight: '10px' }}>🏆</span>
          <h4 style={{ color: '#2d3748' }}>Most Popular Event Type</h4>
        </div>
        <p style={{ fontSize: '20px', color: '#667eea', fontWeight: 'bold' }}>
          {analytics.popularEventType || 'No data yet'}
        </p>
      </div>

      {/* Department Statistics */}
      <div className="card" style={{ padding: '25px' }}>
        <h4 style={{ marginBottom: '20px', color: '#2d3748', display: 'flex', alignItems: 'center' }}>
          <span style={{ marginRight: '10px' }}>🏢</span>
          Department-wise Statistics
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {Object.entries(analytics.departmentStats).map(([dept, stats]) => (
            <div key={dept} className="card" style={{ 
              padding: '20px',
              background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
              border: '2px solid #e2e8f0'
            }}>
              <h5 style={{ margin: '0 0 15px 0', color: '#2d3748', fontSize: '18px' }}>{dept}</h5>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#4a5568' }}>Events:</span>
                <strong style={{ color: '#667eea' }}>{stats.events}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#4a5568' }}>Registrations:</span>
                <strong style={{ color: '#48bb78' }}>{stats.registrations}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#4a5568' }}>Avg per Event:</span>
                <strong style={{ color: '#ed8936' }}>{stats.events > 0 ? Math.round(stats.registrations / stats.events) : 0}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventAnalytics;
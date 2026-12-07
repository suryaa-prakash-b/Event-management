import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const CategoryPage = () => {
  const { category } = useParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDept, setSelectedDept] = useState('All');
  const { user, logout } = useAuth();
  const { addNotification } = useNotification();

  useEffect(() => {
    fetchCategoryEvents();
  }, [category]);

  const fetchCategoryEvents = async () => {
    try {
      const response = await eventAPI.getAllEvents({ type: category });
      setEvents(response.data);
      addNotification(`Found ${response.data.length} ${category} events`, 'success');
    } catch (error) {
      console.error('Error fetching events:', error);
      addNotification('Failed to load events', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (type) => {
    const icons = {
      'Hackathon': '💻',
      'Workshop': '🔧',
      'Paper Presentation': '📝',
      'Cultural Event': '🎭'
    };
    return icons[type] || '🎉';
  };

  const getEventImage = (type) => {
    const images = {
      'Hackathon': 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=200&fit=crop',
      'Workshop': 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop',
      'Paper Presentation': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop',
      'Cultural Event': 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=200&fit=crop'
    };
    return images[type] || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop';
  };

  if (loading) return (
    <div className="container text-center">
      <div className="loading-spinner"></div>
      <p>Loading {category} events...</p>
    </div>
  );

  return (
    <div className="container fade-in">
      {/* Header */}
      <div className="card slide-up">
        <div className="flex" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="flex" style={{ alignItems: 'center', marginBottom: '10px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#007bff',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                marginRight: '15px',
                animation: 'pulse 2s infinite'
              }}>
                {getCategoryIcon(category)}
              </div>
              <div>
                <h1>{category} Events</h1>
                <p style={{ color: '#666' }}>All {category.toLowerCase()} events across departments</p>
              </div>
            </div>
          </div>
          <div className="flex">
            <Link to="/events">
              <button>← All Events</button>
            </Link>
            <Link to="/dashboard">
              <button>👤 My Profile</button>
            </Link>
            <button onClick={logout} className="danger">Logout</button>
          </div>
        </div>
      </div>

      {/* Department Filter */}
      <div className="card slide-up" style={{ animationDelay: '0.1s' }}>
        <h3>Filter by Department</h3>
        <div className="flex" style={{ flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
          {['All', 'CSE', 'AI&DS', 'ECE', 'EEE', 'MECH', 'CIVIL'].map(dept => {
            const filteredEvents = dept === 'All' ? events : events.filter(e => e.department === dept);
            return (
              <button
                key={dept}
                style={{
                  backgroundColor: selectedDept === dept ? '#0056b3' : filteredEvents.length > 0 ? '#007bff' : '#6c757d',
                  color: 'white',
                  padding: '8px 16px',
                  fontSize: '14px'
                }}
                onClick={() => setSelectedDept(dept)}
              >
                {dept} ({filteredEvents.length})
              </button>
            );
          })}
        </div>
      </div>

      {/* Events Grid */}
      {events.length === 0 ? (
        <div className="card text-center slide-up">
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔍</div>
          <h3>No {category} events found</h3>
          <p>Check back later for new events!</p>
        </div>
      ) : (
        <div className="grid">
          {events.filter(e => selectedDept === 'All' || e.department === selectedDept).map((event, index) => (
            <div 
              key={event._id} 
              className="card slide-up" 
              style={{ animationDelay: `${index * 0.1}s`, overflow: 'hidden' }}
            >
              {/* Event Image */}
              <div style={{
                width: '100%',
                height: '150px',
                backgroundImage: `url(${getEventImage(event.type)})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '4px',
                marginBottom: '15px',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {event.department}
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <h3 style={{ margin: 0, flex: 1 }}>{event.name}</h3>
              </div>
              
              <p><strong>Description:</strong> {event.description}</p>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Venue:</strong> {event.venue}</p>
              <p><strong>Faculty:</strong> {event.facultyCoordinator}</p>
              
              <div style={{ 
                margin: '15px 0',
                padding: '10px',
                backgroundColor: '#f8f9fa',
                borderRadius: '4px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span>Available Seats:</span>
                  <strong style={{ color: event.remainingSeats > 0 ? 'green' : 'red' }}>
                    {event.remainingSeats} / {event.totalSeats}
                  </strong>
                </div>
                
                {/* Progress Bar */}
                <div style={{
                  width: '100%',
                  height: '6px',
                  backgroundColor: '#e9ecef',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${(event.registeredCount / event.totalSeats) * 100}%`,
                    height: '100%',
                    backgroundColor: event.remainingSeats > 0 ? '#28a745' : '#dc3545',
                    transition: 'width 0.5s ease'
                  }}></div>
                </div>
              </div>
              
              <div className="flex" style={{ marginTop: '15px' }}>
                <Link to={`/events/${event._id}`}>
                  <button>View Details</button>
                </Link>
                
                {event.remainingSeats > 0 ? (
                  <Link to={`/events/${event._id}`}>
                    <button className="success">Register Now</button>
                  </Link>
                ) : (
                  <button className="danger" disabled>Full</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary */}
      <div className="card slide-up text-center" style={{ animationDelay: '0.3s' }}>
        <h3>📊 {category} Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', marginTop: '15px' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
              {events.length}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>Total Events</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>
              {events.reduce((sum, event) => sum + event.totalSeats, 0)}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>Total Seats</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffc107' }}>
              {events.reduce((sum, event) => sum + event.remainingSeats, 0)}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>Available Seats</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#17a2b8' }}>
              {new Set(events.map(event => event.department)).size}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>Departments</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
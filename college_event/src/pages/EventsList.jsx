import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import EventFilters from '../components/EventFilters';

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const { addNotification } = useNotification();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await eventAPI.getAllEvents();
      setEvents(response.data);
      setFilteredEvents(response.data);
      addNotification(`Loaded ${response.data.length} events`, 'success');
    } catch (error) {
      console.error('Error fetching events:', error);
      addNotification('Failed to load events', 'error');
    } finally {
      setLoading(false);
    }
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
      <p>Loading events...</p>
    </div>
  );

  return (
    <div className="container fade-in">
      {/* Header */}
      <div className="card slide-up">
        <div className="flex" style={{ justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ marginBottom: '5px' }}>🎉 College Events</h1>
            <p style={{ color: '#666' }}>Welcome, {user?.name}!</p>
          </div>
          <div className="flex">
            <Link to="/dashboard">
              <button>👤 My Profile</button>
            </Link>
            <button onClick={logout} className="danger">Logout</button>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="card slide-up" style={{ animationDelay: '0.1s' }}>
        <h3 style={{ marginBottom: '15px' }}>Browse by Category</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {[
            { type: 'Hackathon', icon: '💻', color: '#9f7aea', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=300&h=150&fit=crop' },
            { type: 'Workshop', icon: '🔧', color: '#48bb78', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=150&fit=crop' },
            { type: 'Paper Presentation', icon: '📝', color: '#4299e1', image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=150&fit=crop' },
            { type: 'Cultural Event', icon: '🎭', color: '#ed8936', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300&h=150&fit=crop' }
          ].map(category => {
            const categoryEvents = events.filter(event => event.type === category.type);
            return (
              <Link key={category.type} to={`/category/${category.type}`} style={{ textDecoration: 'none' }}>
                <div 
                  className="card" 
                  style={{
                    backgroundImage: `url(${category.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    padding: '60px 15px',
                    border: `2px solid ${category.color}`,
                    borderRadius: '8px',
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }} 
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <div style={{ fontSize: '32px', marginBottom: '10px' }}>{category.icon}</div>
                    <h4 style={{ margin: '0 0 5px 0' }}>{category.type}</h4>
                    <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>
                      {categoryEvents.length} events
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="slide-up" style={{ animationDelay: '0.2s' }}>
        <EventFilters events={events} onFilteredEvents={setFilteredEvents} />
      </div>

      {/* Events Grid */}
      <div className="grid">
        {filteredEvents.map((event, index) => (
          <div key={event._id} className="card slide-up" style={{ animationDelay: `${index * 0.1}s`, overflow: 'hidden' }}>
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
                backgroundColor: 'rgba(0,0,0,0.7)',
                color: 'white',
                padding: '4px 8px',
                borderRadius: '12px',
                fontSize: '12px'
              }}>
                {event.type}
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
              <h3 style={{ margin: 0, flex: 1 }}>{event.name}</h3>
              <span style={{
                backgroundColor: '#28a745',
                color: 'white',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '12px'
              }}>
                {event.department}
              </span>
            </div>
            
            <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
            <p><strong>Venue:</strong> {event.venue}</p>
            <p><strong>Total Seats:</strong> {event.totalSeats}</p>
            
            <div style={{ 
              margin: '10px 0',
              padding: '10px',
              backgroundColor: '#f8f9fa',
              borderRadius: '4px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Available:</span>
                <strong style={{ color: event.remainingSeats > 0 ? 'green' : 'red' }}>
                  {event.remainingSeats}
                </strong>
              </div>
              
              {/* Progress Bar */}
              <div style={{
                width: '100%',
                height: '4px',
                backgroundColor: '#e9ecef',
                borderRadius: '2px',
                marginTop: '5px',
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
                  <button className="success">Register</button>
                </Link>
              ) : (
                <button className="danger" disabled>Full</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="card text-center slide-up">
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔍</div>
          <h3>No events found</h3>
          <p>Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
};

export default EventsList;
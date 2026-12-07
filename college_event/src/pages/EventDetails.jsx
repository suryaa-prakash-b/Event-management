import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI, registrationAPI } from '../services/api';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await eventAPI.getEvent(id);
      setEvent(response.data);
    } catch (error) {
      console.error('Error fetching event:', error);
      setMessage('Event not found');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setRegistering(true);
    setMessage('');

    try {
      await registrationAPI.registerForEvent(id);
      setMessage('Registration successful!');
      
      // Refresh event data to update remaining seats
      await fetchEvent();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) return (
    <div className="container text-center">
      <div className="loading-spinner"></div>
      <p>Loading event details...</p>
    </div>
  );
  if (!event) return <div className="container text-center">Event not found</div>;

  return (
    <div className="container fade-in">
      <button onClick={() => navigate('/events')} style={{ marginBottom: '20px' }}>
        ← Back to Events
      </button>

      <div className="card slide-up">
        {/* Event Hero Image */}
        <div style={{
          width: '100%',
          height: '200px',
          backgroundImage: `url(${
            event.type === 'Hackathon' ? 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop' :
            event.type === 'Workshop' ? 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop' :
            event.type === 'Paper Presentation' ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop' :
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop'
          })`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '8px',
          marginBottom: '20px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            color: 'white',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '10px',
              animation: 'pulse 2s infinite'
            }}>
              {event.type === 'Hackathon' ? '💻' :
               event.type === 'Workshop' ? '🔧' :
               event.type === 'Cultural Event' ? '🎭' : '📝'}
            </div>
            <h1 style={{ margin: 0, textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>{event.name}</h1>
          </div>
        </div>
        
        <div className="slide-up" style={{ marginBottom: '20px', animationDelay: '0.1s' }}>
          <h3>Event Details</h3>
          <p><strong>Description:</strong> {event.description}</p>
          <p><strong>Type:</strong> {event.type}</p>
          <p><strong>Department:</strong> {event.department}</p>
          <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
          <p><strong>Venue:</strong> {event.venue}</p>
          <p><strong>Faculty Coordinator:</strong> {event.facultyCoordinator}</p>
        </div>

        <div className="slide-up" style={{ 
          marginBottom: '20px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          animationDelay: '0.2s'
        }}>
          <h3>Seat Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginTop: '10px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
                {event.totalSeats}
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>Total Seats</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>
                {event.registeredCount}
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>Registered</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '24px', 
                fontWeight: 'bold', 
                color: event.remainingSeats > 0 ? '#28a745' : '#dc3545'
              }}>
                {event.remainingSeats}
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>Remaining</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div style={{
            width: '100%',
            height: '8px',
            backgroundColor: '#e9ecef',
            borderRadius: '4px',
            marginTop: '15px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(event.registeredCount / event.totalSeats) * 100}%`,
              height: '100%',
              backgroundColor: event.remainingSeats > 0 ? '#28a745' : '#dc3545',
              transition: 'width 0.8s ease'
            }}></div>
          </div>
        </div>

        {message && (
          <div className="slide-in-right" style={{ 
            padding: '10px', 
            marginBottom: '15px',
            backgroundColor: message.includes('successful') ? '#d4edda' : '#f8d7da',
            color: message.includes('successful') ? '#155724' : '#721c24',
            borderRadius: '4px'
          }}>
            {message}
          </div>
        )}

        <div className="text-center slide-up" style={{ animationDelay: '0.3s' }}>
          {event.remainingSeats > 0 ? (
            <button
              onClick={handleRegister}
              disabled={registering}
              className="success"
              style={{ fontSize: '16px', padding: '12px 25px' }}
            >
              {registering ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <div className="loading-spinner" style={{ width: '16px', height: '16px', border: '2px solid #fff', borderTop: '2px solid transparent' }}></div>
                  Registering...
                </div>
              ) : 'Register for Event'}
            </button>
          ) : (
            <button disabled className="danger" style={{ fontSize: '16px', padding: '12px 25px' }}>
              Registration Closed - No Seats Available
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
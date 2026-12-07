import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { registrationAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const StudentDashboard = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await registrationAPI.getMyRegistrations();
      setRegistrations(response.data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="flex" style={{ justifyContent: 'space-between' }}>
          <h2>My Profile</h2>
          <div className="flex">
            <Link to="/events">
              <button>Browse Events</button>
            </Link>
            <button onClick={logout} className="danger">Logout</button>
          </div>
        </div>
      </div>

      {/* Student Profile */}
      <div className="card">
        <h3>Profile Information</h3>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Roll Number:</strong> {user?.rollNumber}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Department:</strong> {user?.department}</p>
        </div>
      </div>

      {/* Registered Events */}
      <div className="card">
        <h3>My Registered Events ({registrations.length})</h3>
        
        {loading ? (
          <p>Loading your registrations...</p>
        ) : registrations.length === 0 ? (
          <div className="text-center">
            <p>You haven't registered for any events yet.</p>
            <Link to="/events">
              <button style={{ marginTop: '10px' }}>Browse Events</button>
            </Link>
          </div>
        ) : (
          <div className="grid">
            {registrations.map(registration => (
              <div key={registration._id} className="card">
                <h4>{registration.event.name}</h4>
                <p><strong>Type:</strong> {registration.event.type}</p>
                <p><strong>Department:</strong> {registration.event.department}</p>
                <p><strong>Date:</strong> {new Date(registration.event.date).toLocaleDateString()}</p>
                <p><strong>Venue:</strong> {registration.event.venue}</p>
                <p><strong>Registered On:</strong> {new Date(registration.registrationDate).toLocaleDateString()}</p>
                <p><strong>Status:</strong> 
                  <span style={{ color: registration.status === 'registered' ? 'green' : 'red' }}>
                    {registration.status.toUpperCase()}
                  </span>
                </p>
                
                <Link to={`/events/${registration.event._id}`}>
                  <button style={{ marginTop: '10px' }}>View Event</button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
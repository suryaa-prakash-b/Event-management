import React, { useState, useEffect } from 'react';
import { eventAPI, registrationAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const { user, logout } = useAuth();

  const [newEvent, setNewEvent] = useState({
    name: '',
    description: '',
    type: 'Hackathon',
    department: 'CSE',
    date: '',
    venue: '',
    totalSeats: '',
    facultyCoordinator: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await eventAPI.getAllEvents();
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await eventAPI.createEvent(newEvent);
      setShowCreateForm(false);
      setNewEvent({
        name: '',
        description: '',
        type: 'Hackathon',
        department: 'CSE',
        date: '',
        venue: '',
        totalSeats: '',
        facultyCoordinator: ''
      });
      fetchEvents();
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventAPI.deleteEvent(eventId);
        fetchEvents();
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };

  const viewRegistrations = async (eventId) => {
    try {
      const response = await registrationAPI.getEventRegistrations(eventId);
      setRegistrations(response.data);
      setSelectedEvent(eventId);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="flex" style={{ justifyContent: 'space-between' }}>
          <h2>Admin Dashboard</h2>
          <div className="flex">
            <span>Welcome, {user?.name}!</span>
            <button onClick={logout} className="danger">Logout</button>
          </div>
        </div>
      </div>

      <div className="card">
        <button 
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="success"
        >
          {showCreateForm ? 'Cancel' : 'Create New Event'}
        </button>
      </div>

      {/* Create Event Form */}
      {showCreateForm && (
        <div className="card">
          <h3>Create New Event</h3>
          <form onSubmit={handleCreateEvent}>
            <div className="grid">
              <div>
                <label>Event Name:</label>
                <input
                  type="text"
                  value={newEvent.name}
                  onChange={(e) => setNewEvent({...newEvent, name: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label>Type:</label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({...newEvent, type: e.target.value})}
                >
                  <option value="Hackathon">Hackathon</option>
                  <option value="Paper Presentation">Paper Presentation</option>
                  <option value="Cultural Event">Cultural Event</option>
                  <option value="Workshop">Workshop</option>
                </select>
              </div>
              
              <div>
                <label>Department:</label>
                <select
                  value={newEvent.department}
                  onChange={(e) => setNewEvent({...newEvent, department: e.target.value})}
                >
                  <option value="CSE">CSE</option>
                  <option value="AI&DS">AI&DS</option>
                  <option value="ECE">ECE</option>
                  <option value="EEE">EEE</option>
                  <option value="MECH">MECH</option>
                  <option value="CIVIL">CIVIL</option>
                </select>
              </div>
              
              <div>
                <label>Date:</label>
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label>Venue:</label>
                <input
                  type="text"
                  value={newEvent.venue}
                  onChange={(e) => setNewEvent({...newEvent, venue: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label>Total Seats:</label>
                <input
                  type="number"
                  value={newEvent.totalSeats}
                  onChange={(e) => setNewEvent({...newEvent, totalSeats: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div style={{ marginTop: '15px' }}>
              <label>Faculty Coordinator:</label>
              <input
                type="text"
                value={newEvent.facultyCoordinator}
                onChange={(e) => setNewEvent({...newEvent, facultyCoordinator: e.target.value})}
                required
              />
            </div>
            
            <div style={{ marginTop: '15px' }}>
              <label>Description:</label>
              <textarea
                value={newEvent.description}
                onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                required
                rows="3"
              />
            </div>
            
            <button type="submit" style={{ marginTop: '15px' }}>
              Create Event
            </button>
          </form>
        </div>
      )}

      {/* Events List */}
      <div className="card">
        <h3>All Events ({events.length})</h3>
        <div className="grid">
          {events.map(event => (
            <div key={event._id} className="card">
              <h4>{event.name}</h4>
              <p><strong>Type:</strong> {event.type}</p>
              <p><strong>Department:</strong> {event.department}</p>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Total Seats:</strong> {event.totalSeats}</p>
              <p><strong>Registered:</strong> {event.registeredCount}</p>
              <p><strong>Remaining:</strong> 
                <span style={{ color: event.remainingSeats > 0 ? 'green' : 'red' }}>
                  {event.remainingSeats}
                </span>
              </p>
              
              <div className="flex" style={{ marginTop: '15px' }}>
                <button
                  onClick={() => viewRegistrations(event._id)}
                >
                  View Registrations
                </button>
                
                <button
                  onClick={() => handleDeleteEvent(event._id)}
                  className="danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registrations Modal */}
      {selectedEvent && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div className="card" style={{
            maxWidth: '600px',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <h3>Event Registrations ({registrations.length})</h3>
            
            {registrations.length === 0 ? (
              <p>No registrations yet.</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Roll Number</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Department</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map(reg => (
                    <tr key={reg._id}>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{reg.student.name}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{reg.student.rollNumber}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{reg.student.department}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                        {new Date(reg.registrationDate).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            
            <button
              onClick={() => setSelectedEvent(null)}
              style={{ marginTop: '15px', backgroundColor: '#6c757d' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
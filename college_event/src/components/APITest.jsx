import React, { useState, useEffect } from 'react';
import { eventAPI } from '../services/api';

const APITest = () => {
  const [status, setStatus] = useState('Testing...');
  const [events, setEvents] = useState([]);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      const response = await eventAPI.getAllEvents();
      setEvents(response.data);
      setStatus(`✅ Connected! Found ${response.data.length} events`);
    } catch (error) {
      setStatus(`❌ Connection failed: ${error.message}`);
    }
  };

  return (
    <div className="card">
      <h3>API Connection Test</h3>
      <p><strong>Status:</strong> {status}</p>
      {events.length > 0 && (
        <div>
          <h4>Sample Events:</h4>
          <ul>
            {events.slice(0, 3).map(event => (
              <li key={event._id}>{event.name} - {event.department}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default APITest;
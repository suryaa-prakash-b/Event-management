import React, { useState } from 'react';

const EventFilters = ({ events, onFilteredEvents }) => {
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    department: '',
    dateRange: '',
    availableSeats: false
  });

  const applyFilters = (newFilters) => {
    const filtered = events.filter(event => {
      // Search filter
      if (newFilters.search && !event.name.toLowerCase().includes(newFilters.search.toLowerCase()) &&
          !event.description.toLowerCase().includes(newFilters.search.toLowerCase())) {
        return false;
      }

      // Type filter
      if (newFilters.type && event.type !== newFilters.type) {
        return false;
      }

      // Department filter
      if (newFilters.department && event.department !== newFilters.department) {
        return false;
      }

      // Available seats filter
      if (newFilters.availableSeats && event.remainingSeats <= 0) {
        return false;
      }

      // Date range filter
      if (newFilters.dateRange) {
        const eventDate = new Date(event.date);
        const today = new Date();
        
        switch (newFilters.dateRange) {
          case 'today':
            return eventDate.toDateString() === today.toDateString();
          case 'week':
            const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
            return eventDate >= today && eventDate <= weekFromNow;
          case 'month':
            const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
            return eventDate >= today && eventDate <= monthFromNow;
          default:
            return true;
        }
      }

      return true;
    });

    onFilteredEvents(filtered);
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: '',
      type: '',
      department: '',
      dateRange: '',
      availableSeats: false
    };
    setFilters(clearedFilters);
    applyFilters(clearedFilters);
  };

  return (
    <div className="card">
      <h3 className="mb-20">Search & Filter Events</h3>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <div>
          <label>Search:</label>
          <input
            type="text"
            placeholder="Search events..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
        </div>

        <div>
          <label>Event Type:</label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">All Types</option>
            <option value="Hackathon">Hackathon</option>
            <option value="Paper Presentation">Paper Presentation</option>
            <option value="Cultural Event">Cultural Event</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>

        <div>
          <label>Department:</label>
          <select
            value={filters.department}
            onChange={(e) => handleFilterChange('department', e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="AI&DS">AI&DS</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="MECH">MECH</option>
            <option value="CIVIL">CIVIL</option>
          </select>
        </div>

        <div>
          <label>Date Range:</label>
          <select
            value={filters.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e.target.value)}
          >
            <option value="">All Dates</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </div>

      <div className="flex" style={{ marginTop: '15px', justifyContent: 'space-between' }}>
        <label className="flex">
          <input
            type="checkbox"
            checked={filters.availableSeats}
            onChange={(e) => handleFilterChange('availableSeats', e.target.checked)}
            style={{ width: 'auto', marginRight: '5px' }}
          />
          Only available seats
        </label>
        
        <button onClick={clearFilters} style={{ backgroundColor: '#6c757d' }}>
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default EventFilters;
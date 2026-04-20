import React, { useState, useEffect } from 'react';
import './App.css'; // Inline CSS below

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function App() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All');
  const [loading, setLoading] = useState(true);
  const [requestedDonors, setRequestedDonors] = useState({}); // Track requested donors by ID
  const [error, setError] = useState(null);

  // Fetch and transform donor data on mount
  useEffect(() => {
    const fetchDonors = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        
        // Transform users to donors with random blood group and availability
        const transformedDonors = users.map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          city: user.address.city,
          bloodGroup: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
          isAvailable: Math.random() > 0.3 // 70% availability rate
        }));
        
        setDonors(transformedDonors);
        setFilteredDonors(transformedDonors);
      } catch (err) {
        setError('Failed to fetch donors. Please try again.');
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDonors();
  }, []);

  // Filter donors based on selected blood group (derived state)
  useEffect(() => {
    if (selectedBloodGroup === 'All') {
      setFilteredDonors(donors);
    } else {
      const filtered = donors.filter(donor => donor.bloodGroup === selectedBloodGroup);
      setFilteredDonors(filtered);
    }
  }, [donors, selectedBloodGroup]);

  // Handle request help button click
  const handleRequestHelp = (donorId) => {
    setRequestedDonors(prev => ({
      ...prev,
      [donorId]: true
    }));
  };

  // Calculate available donors count
  const availableCount = filteredDonors.filter(donor => donor.isAvailable).length;

  return (
    <div className="app">
      <header className="header">
        <h1>🩸 Community Blood Donor Finder</h1>
        <p>Find available donors in your community instantly</p>
      </header>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading donors...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <p>{error}</p>
        </div>
      ) : (
        <>
          {/* Controls */}
          <div className="controls">
            <div className="filter-section">
              <label htmlFor="bloodGroup">Filter by Blood Group:</label>
              <select 
                id="bloodGroup"
                value={selectedBloodGroup}
                onChange={(e) => setSelectedBloodGroup(e.target.value)}
                className="select"
              >
                <option value="All">All Blood Groups</option>
                {bloodGroups.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>
            
            <div className="counter">
              <span className="counter-badge">
                {availableCount} Available Donors
              </span>
            </div>
          </div>

          {/* Donors List */}
          <div className="donors-grid">
            {filteredDonors.length === 0 ? (
              <div className="empty-state">
                <p>❌ No donors found for this blood group</p>
                <p>Try selecting a different blood group or "All"</p>
              </div>
            ) : (
              filteredDonors.map(donor => (
                <DonorCard
                  key={donor.id} // Proper key prop
                  donor={donor}
                  isRequested={requestedDonors[donor.id]}
                  onRequestHelp={() => handleRequestHelp(donor.id)}
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

// DonorCard Component (Conditional rendering for button states)
const DonorCard = ({ donor, isRequested, onRequestHelp }) => {
  return (
    <div className={`donor-card ${donor.isAvailable ? 'available' : 'unavailable'}`}>
      <div className="card-header">
        <h3 className="donor-name">{donor.name}</h3>
        <span className={`blood-group ${donor.bloodGroup.toLowerCase().replace('+', 'p').replace('-', 'n')}`}>
          {donor.bloodGroup}
        </span>
      </div>
      
      <div className="card-body">
        <p><strong>📍 City:</strong> {donor.city}</p>
        <p><strong>📧 Email:</strong> {donor.email}</p>
      </div>
      
      <div className="card-footer">
        <span className={`status ${donor.isAvailable ? 'available' : 'unavailable'}`}>
          {donor.isAvailable ? '✅ Available' : '❌ Not Available'}
        </span>
        
        {donor.isAvailable && (
          <button 
            className={`request-btn ${isRequested ? 'requested' : ''}`}
            onClick={onRequestHelp}
            disabled={isRequested}
          >
            {isRequested ? 'Request Sent ✅' : 'Request Help'}
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
'use client';

import { useState } from 'react';
import { generateSignature } from '../utils/auth';

export default function VIPForm({ user }) {
  const [formData, setFormData] = useState({
    dateOfRequest: new Date().toISOString().split('T')[0],
    fullName: '',
    positionTitle: '',
    embassyInstitution: '',
    flightDetails: '',
    flightDateTime: '',
    purpose: 'Arrival',
    welcomingPerson: '',
    welcomingPersonRole: '',
    complaintFeedback: '',
  });

  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const digitalSignature = generateSignature(formData.fullName);
      
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          digitalSignature,
          role: user?.role || 'Minister',
          userId: user?.id,
        }),
      });

      const data = await res.json();
      
      if (res.ok) {
        setSuccessData(data);
        setFormData({
          dateOfRequest: new Date().toISOString().split('T')[0],
          fullName: '',
          positionTitle: '',
          embassyInstitution: '',
          flightDetails: '',
          flightDateTime: '',
          purpose: 'Arrival',
          welcomingPerson: '',
          welcomingPersonRole: '',
          complaintFeedback: '',
        });
      } else {
        setError(data.message || data.error || 'Failed to submit form');
      }
    } catch (err) {
      setError('Error submitting form: ' + err.message);
      console.error('Submit error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-header-section">
        <div className="logo-placeholder">🇪🇹</div>
        <h1>Federal Democratic Republic of Ethiopia</h1>
        <h2>Ministry of Foreign Affairs</h2>
        <h3>VIP Salon Service Request Form</h3>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {!successData ? (
        <form onSubmit={handleSubmit} className="vip-form">
          <div className="form-group">
            <label htmlFor="dateOfRequest">Date of Request *</label>
            <input 
              type="date" 
              id="dateOfRequest"
              name="dateOfRequest" 
              value={formData.dateOfRequest} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="fullName">Full Name of Person *</label>
            <input 
              type="text" 
              id="fullName"
              name="fullName" 
              value={formData.fullName} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="positionTitle">Position/Title *</label>
            <input 
              type="text" 
              id="positionTitle"
              name="positionTitle" 
              value={formData.positionTitle} 
              onChange={handleChange} 
              placeholder="e.g., Minister, Ambassador"
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="embassyInstitution">Embassy / Institution / Ministry *</label>
            <input 
              type="text" 
              id="embassyInstitution"
              name="embassyInstitution" 
              value={formData.embassyInstitution} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="flightDetails">Flight Details (Airline, Flight Number) *</label>
            <input 
              type="text" 
              id="flightDetails"
              name="flightDetails" 
              value={formData.flightDetails} 
              onChange={handleChange} 
              placeholder="e.g., Ethiopian Airlines, ET 500"
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="flightDateTime">Flight Date and Time *</label>
            <input 
              type="datetime-local" 
              id="flightDateTime"
              name="flightDateTime" 
              value={formData.flightDateTime} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="purpose">Purpose *</label>
            <select 
              id="purpose"
              name="purpose" 
              value={formData.purpose} 
              onChange={handleChange}
            >
              <option value="Arrival">Arrival</option>
              <option value="Departure">Departure</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="welcomingPerson">Person Welcoming/Seeing Off (Name) *</label>
            <input 
              type="text" 
              id="welcomingPerson"
              name="welcomingPerson" 
              value={formData.welcomingPerson} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="welcomingPersonRole">Person Welcoming/Seeing Off (Position) *</label>
            <input 
              type="text" 
              id="welcomingPersonRole"
              name="welcomingPersonRole" 
              value={formData.welcomingPersonRole} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="complaintFeedback">Complaint / Feedback (Optional)</label>
            <textarea 
              id="complaintFeedback"
              name="complaintFeedback" 
              value={formData.complaintFeedback} 
              onChange={handleChange}
              rows={4}
            ></textarea>
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      ) : (
        <div className="success-container">
          <h2>✓ Request Approved</h2>
          <p>Your VIP Salon Service request has been approved.</p>
          
          <div className="qr-section">
            <h3>QR Code for Airport Clearance</h3>
            {successData.qrCode && (
              <img src={successData.qrCode} alt="QR Code" className="qr-code" />
            )}
            <p className="qr-id">ID: {successData.qrCodeId}</p>
          </div>

          <div className="confirmation-details">
            <h3>Confirmation Details</h3>
            <p><strong>Name:</strong> {successData.fullName}</p>
            <p><strong>Position:</strong> {successData.positionTitle}</p>
            <p><strong>Institution:</strong> {successData.embassyInstitution}</p>
            <p><strong>Flight:</strong> {successData.flightDetails}</p>
            <p><strong>Purpose:</strong> {successData.purpose}</p>
          </div>

          <button 
            onClick={() => setSuccessData(null)} 
            className="new-request-btn"
          >
            Submit Another Request
          </button>
        </div>
      )}
    </div>
  );
}
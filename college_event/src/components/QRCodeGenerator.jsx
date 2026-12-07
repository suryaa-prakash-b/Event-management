import React, { useState } from 'react';

const QRCodeGenerator = ({ eventId, eventName }) => {
  const [showQR, setShowQR] = useState(false);
  
  const generateQRCode = () => {
    const eventUrl = `${window.location.origin}/events/${eventId}`;
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(eventUrl)}`;
    return qrApiUrl;
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = generateQRCode();
    link.download = `${eventName}-QR.png`;
    link.click();
  };

  return (
    <div style={{ marginTop: '15px' }}>
      <button
        onClick={() => setShowQR(!showQR)}
        style={{
          backgroundColor: '#17a2b8',
          color: 'white',
          padding: '8px 15px',
          borderRadius: '4px',
          marginRight: '10px'
        }}
      >
        {showQR ? 'Hide QR Code' : 'Show QR Code'}
      </button>

      {showQR && (
        <div style={{ 
          marginTop: '15px', 
          padding: '20px', 
          backgroundColor: 'white', 
          borderRadius: '8px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h4>📱 Event QR Code</h4>
          <img 
            src={generateQRCode()} 
            alt="Event QR Code"
            style={{ margin: '15px 0' }}
          />
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
            Scan to view event details
          </p>
          <button
            onClick={downloadQR}
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              padding: '8px 15px',
              borderRadius: '4px'
            }}
          >
            Download QR Code
          </button>
        </div>
      )}
    </div>
  );
};

export default QRCodeGenerator;
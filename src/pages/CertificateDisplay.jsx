import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const CertificateDisplay = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isPaid, setIsPaid] = useState(false);

  const certificateID = new URLSearchParams(location.search).get('certificateID');

  const handlePayment = () => {
    // Simulate payment logic
    setIsPaid(true);
    console.log('Payment successful');
  };

  const handleDownload = () => {
    if (!isPaid) {
      alert('Please complete the payment to download the certificate.');
      return;
    }

    // Simulate download logic
    console.log('Downloading certificate...');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Certificate Display</h1>
        <p className="mb-4">Certificate ID: {certificateID}</p>
        <div className="mb-4">
          <p className="text-gray-700">Certificate Details:</p>
          <ul className="list-disc pl-5">
            <li>Name: John Doe</li>
            <li>Domain: Web Development</li>
            <li>Date: January 30, 2026</li>
          </ul>
        </div>
        {!isPaid && (
          <button
            onClick={handlePayment}
            className="w-full bg-primary text-white py-2 px-4 rounded hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 mb-4"
          >
            Pay to Download
          </button>
        )}
        <button
          onClick={handleDownload}
          className="w-full bg-primary text-white py-2 px-4 rounded hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
        >
          Download Certificate
        </button>
      </div>
    </div>
  );
};

export default CertificateDisplay;
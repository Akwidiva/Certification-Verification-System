import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchCertificate = () => {
  const [certificateID, setCertificateID] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (certificateID.trim() === '') {
      setError('Certificate ID cannot be empty.');
      return;
    }

    // Simulate validation logic
    const isValid = true; // Replace with actual validation logic

    if (isValid) {
      navigate(`/certificate-display?certificateID=${certificateID}`);
    } else {
      setError('Certificate ID not found.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Search Certificate</h1>
        <div className="mb-4">
          <label htmlFor="certificateID" className="block text-sm font-medium text-gray-700">
            Certificate ID
          </label>
          <input
            id="certificateID"
            type="text"
            value={certificateID}
            onChange={(e) => setCertificateID(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            placeholder="Enter your Certificate ID"
          />
        </div>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <button
          onClick={handleSearch}
          className="w-full bg-primary text-white py-2 px-4 rounded hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchCertificate;
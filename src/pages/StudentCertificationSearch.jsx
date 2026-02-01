import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import users from '../data/users.json';

const StudentCertificationSearch = () => {
  const [certificateID, setCertificateID] = useState('');
  const navigate = useNavigate();

  const handleVerify = () => {
    const user = users.find(user => user.certificateID === certificateID);
    if (user) {
      navigate('/display', { state: { user } });
    } else {
      alert('Certificate ID not found. Please try again.');
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-500 to-blue-800">
      <div className="px-4 md:px-40 flex flex-1 justify-center py-10">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-col gap-4 text-center items-center px-4">
            <h1 className="text-white text-4xl font-bold leading-tight tracking-[-0.015em]">
              Verify Your Certificate
            </h1>
            <h2 className="text-gray-200 text-sm font-normal leading-relaxed @[480px]:text-lg @[480px]:font-normal">
              Ensure the authenticity of your academic achievements. Enter the unique Certificate ID found on the bottom left of your document to instantly verify its status.
            </h2>
          </div>
          <label className="flex flex-col min-w-40 h-14 w-full max-w-[580px] @[480px]:h-16 mt-4 shadow-lg rounded-lg">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-white overflow-hidden group focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-transparent">
              <div className="text-[#617589] flex bg-white items-center justify-center pl-[20px] pr-2">
                <span className="material-symbols-outlined text-[24px]">search</span>
              </div>
              <input
                aria-label="Certificate ID Input"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-[#111418] focus:outline-0 focus:ring-0 border-0 bg-white h-full placeholder:text-[#9aa2ac] px-2 text-base font-normal leading-normal"
                placeholder="e.g., CERT-2023-8492"
                value={certificateID}
                onChange={(e) => setCertificateID(e.target.value)}
              />
              <div className="flex items-center justify-center bg-white pr-[7px]">
                <button
                  className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 @[480px]:h-12 @[480px]:px-8 bg-primary hover:bg-blue-700 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base"
                  onClick={handleVerify}
                >
                  <span className="truncate">Verify Now</span>
                </button>
              </div>
            </div>
          </label>
          <p className="text-white/70 text-xs mt-2">
            Supported for certificates issued after 2015.
          </p>
        </div>
      </div>
    </main>
  );
};

export default StudentCertificationSearch;
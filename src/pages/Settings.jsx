import React, { useState } from 'react';

const Settings = () => {
  const [qrCodeEnabled, setQrCodeEnabled] = useState(true);
  const [certificateIdFormat, setCertificateIdFormat] = useState('CERT-2023-{RAND:6}');
  const [studentEnrollmentEmail, setStudentEnrollmentEmail] = useState(true);
  const [certificateIssuanceEmail, setCertificateIssuanceEmail] = useState(true);

  const handleSaveAppearance = () => {
    // Logic to save appearance settings
    console.log('Appearance settings saved');
  };

  return (
    <div className="h-full w-full overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-900">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* Certificate Template Section */}
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm">
          <h2 className="text-lg font-bold text-white mb-4">Certificate Template</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Organization Logo</label>
              <div className="border border-gray-700 rounded-lg p-4 text-center text-gray-400">Upload a file or drag and drop</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Authorized Signature</label>
              <div className="border border-gray-700 rounded-lg p-4 text-center text-gray-400">Upload a file or drag and drop</div>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-400 mb-2">QR Code Verification</label>
            <input type="checkbox" checked={qrCodeEnabled} onChange={() => setQrCodeEnabled(!qrCodeEnabled)} />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-400 mb-2">Custom Certificate ID Format</label>
            <input
              type="text"
              value={certificateIdFormat}
              onChange={(e) => setCertificateIdFormat(e.target.value)}
              className="w-full bg-gray-700 text-white rounded-lg p-2"
            />
          </div>
          <button
            onClick={handleSaveAppearance}
            className="mt-4 bg-primary text-white px-4 py-2 rounded-lg"
          >
            Save Appearance
          </button>
        </div>
        {/* Email Notifications Section */}
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm">
          <h2 className="text-lg font-bold text-white mb-4">Email Notifications</h2>
          <div className="flex items-center gap-4">
            <label className="block text-sm font-medium text-gray-400">Student Enrollment</label>
            <input
              type="checkbox"
              checked={studentEnrollmentEmail}
              onChange={() => setStudentEnrollmentEmail(!studentEnrollmentEmail)}
            />
          </div>
          <div className="flex items-center gap-4 mt-4">
            <label className="block text-sm font-medium text-gray-400">Certificate Issuance</label>
            <input
              type="checkbox"
              checked={certificateIssuanceEmail}
              onChange={() => setCertificateIssuanceEmail(!certificateIssuanceEmail)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
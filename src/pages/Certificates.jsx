import React, { useState } from 'react';

const Certificates = () => {
  const [certificates, setCertificates] = useState([
    {
      id: 'CV-2023-8832',
      studentName: 'John Doe',
      issueDate: 'Oct 24, 2023',
      domain: 'Software Engineering',
      status: 'Active',
    },
    {
      id: 'CV-2023-9921',
      studentName: 'Alice Smith',
      issueDate: 'Oct 23, 2023',
      domain: 'Data Science',
      status: 'Revoked',
    },
    {
      id: 'CV-2023-1104',
      studentName: 'Bruce Wayne',
      issueDate: 'Oct 22, 2023',
      domain: 'Cybersecurity',
      status: 'Active',
    },
    {
      id: 'CV-2023-4452',
      studentName: 'Clark Prince',
      issueDate: 'Oct 21, 2023',
      domain: 'Cloud Architecture',
      status: 'Active',
    },
  ]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-900">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-white">Manage Certificates</h2>
          <button className="bg-primary text-white px-4 py-2 rounded-lg">Issue Certificate</button>
        </div>
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm">
          <div className="flex gap-4 mb-4">
            <input
              type="text"
              placeholder="Search by Certificate ID or Student Name..."
              className="flex-1 bg-gray-700 text-white rounded-lg p-2"
            />
            <select className="bg-gray-700 text-white rounded-lg p-2">
              <option>All Status</option>
              <option>Active</option>
              <option>Revoked</option>
            </select>
            <select className="bg-gray-700 text-white rounded-lg p-2">
              <option>All Domains</option>
              <option>Software Engineering</option>
              <option>Data Science</option>
              <option>Cybersecurity</option>
              <option>Cloud Architecture</option>
            </select>
          </div>
          <table className="w-full text-left text-sm text-gray-400">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b border-gray-700">Certificate ID</th>
                <th className="py-2 px-4 border-b border-gray-700">Student Name</th>
                <th className="py-2 px-4 border-b border-gray-700">Issue Date</th>
                <th className="py-2 px-4 border-b border-gray-700">Domain</th>
                <th className="py-2 px-4 border-b border-gray-700">Status</th>
                <th className="py-2 px-4 border-b border-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map((certificate) => (
                <tr key={certificate.id}>
                  <td className="py-2 px-4 border-b border-gray-700 text-primary">{certificate.id}</td>
                  <td className="py-2 px-4 border-b border-gray-700">{certificate.studentName}</td>
                  <td className="py-2 px-4 border-b border-gray-700">{certificate.issueDate}</td>
                  <td className="py-2 px-4 border-b border-gray-700">{certificate.domain}</td>
                  <td className="py-2 px-4 border-b border-gray-700">
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        certificate.status === 'Active' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                      }`}
                    >
                      {certificate.status}
                    </span>
                  </td>
                  <td className="py-2 px-4 border-b border-gray-700 flex gap-2">
                    <button className="text-gray-400 hover:text-white">View</button>
                    <button className="text-gray-400 hover:text-white">Edit</button>
                    <button className="text-gray-400 hover:text-white">Revoke</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-400">Showing 1 to 4 of 12,450 certificates</span>
            <div className="flex gap-2">
              <button className="bg-gray-700 text-white px-2 py-1 rounded-lg">1</button>
              <button className="bg-gray-700 text-white px-2 py-1 rounded-lg">2</button>
              <button className="bg-gray-700 text-white px-2 py-1 rounded-lg">3</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificates;
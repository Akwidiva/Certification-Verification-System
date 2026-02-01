import React from 'react';

const AuditLogs = () => {
  return (
    <div className="p-6 font-sans">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">System Audit Logs</h1>
        <p className="text-gray-600">Comprehensive record of all administrative actions for security compliance.</p>
      </header>
      <section className="flex gap-4 mb-6">
        <input type="text" placeholder="Search by action or ID..." className="p-2 border border-gray-300 rounded" />
        <select className="p-2 border border-gray-300 rounded">
          <option>All Admins</option>
          {/* Add more options dynamically */}
        </select>
        <select className="p-2 border border-gray-300 rounded">
          <option>All Actions</option>
          {/* Add more options dynamically */}
        </select>
        <input type="date" className="p-2 border border-gray-300 rounded" />
      </section>
      <section className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 mb-6">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2">Admin User</th>
              <th className="border border-gray-300 p-2">Action Taken</th>
              <th className="border border-gray-300 p-2">Timestamp</th>
              <th className="border border-gray-300 p-2">IP Address</th>
              <th className="border border-gray-300 p-2">Resource ID</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 p-2">John Doe</td>
              <td className="border border-gray-300 p-2">Deleted Certificate #123</td>
              <td className="border border-gray-300 p-2">Oct 24, 2023 14:32:10 PM</td>
              <td className="border border-gray-300 p-2">192.168.1.184</td>
              <td className="border border-gray-300 p-2">CERT-99823</td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">Sys Admin</td>
              <td className="border border-gray-300 p-2">Updated Student Profile (Sarah K.)</td>
              <td className="border border-gray-300 p-2">Oct 24, 2023 12:15:45 PM</td>
              <td className="border border-gray-300 p-2">45.22.108.12</td>
              <td className="border border-gray-300 p-2">STU-1029</td>
            </tr>
            {/* Add more rows dynamically */}
          </tbody>
        </table>
      </section>
      <footer className="mt-6 text-sm text-gray-600">
        <p>Logging Service: Active | Storage: 4.2GB / 10GB</p>
        <p>Retention Policy: 365 Days | <a href="#" className="text-blue-500">Download Archive</a></p>
      </footer>
    </div>
  );
};

export default AuditLogs;
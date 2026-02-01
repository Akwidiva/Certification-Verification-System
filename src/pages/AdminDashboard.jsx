import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch metrics data
    axios.get('http://localhost:5000/api/metrics')
      .then(response => {
        setMetrics(response.data);
      })
      .catch(error => {
        console.error('Error fetching metrics:', error);
        setError('Failed to load metrics.');
      });

    // Fetch recent activity data
    axios.get('http://localhost:5000/api/recent-activity')
      .then(response => {
        setRecentActivity(response.data);
      })
      .catch(error => {
        console.error('Error fetching recent activity:', error);
        setError('Failed to load recent activity.');
      });
  }, []);

  if (error) {
    return <div className="h-screen w-screen bg-slate-900 text-white flex items-center justify-center">{error}</div>;
  }

  if (!metrics) {
    return <div className="h-screen w-screen bg-slate-900 text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-slate-900">
      {/* Top Header */}
      <header className="h-16 bg-slate-900 border-b border-gray-800 flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0 transition-colors duration-300">
        <div className="flex flex-1 items-center gap-4 md:gap-8">
          <nav className="hidden sm:flex items-center text-sm font-medium text-gray-400">
            <a className="hover:text-primary transition-colors" href="#">Home</a>
            <span className="mx-2 text-gray-600">/</span>
            <span className="text-white">Dashboard</span>
          </nav>
        </div>
      </header>
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {/* Dashboard Title */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-gray-400 text-lg mt-2">Manage and monitor system activities at a glance</p>
          </div>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm flex flex-col justify-between h-32">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-400">Total Certificates</p>
                  <p className="text-2xl font-bold text-white mt-1">{metrics.totalCertificates}</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm flex flex-col justify-between h-32">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-400">Pending Verifications</p>
                  <p className="text-2xl font-bold text-white mt-1">{metrics.pendingVerifications}</p>
                </div>
              </div>
            </div>
            {/* Add more stats dynamically */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
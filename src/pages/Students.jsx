import React, { useState } from 'react';

const Students = () => {
  const [students, setStudents] = useState([
    {
      id: 'STU-2023-0841',
      name: 'Jane Doe',
      email: 'jane.doe@university.edu',
      enrollmentDate: 'Sep 12, 2023',
      totalCertificates: 4,
      status: 'Active',
    },
    {
      id: 'STU-2023-0882',
      name: 'Robert Miller',
      email: 'r.miller@example.com',
      enrollmentDate: 'Aug 28, 2023',
      totalCertificates: 2,
      status: 'Active',
    },
    {
      id: 'STU-2023-0115',
      name: 'Alice Smith',
      email: 'alice.smith@university.edu',
      enrollmentDate: 'Oct 05, 2023',
      totalCertificates: 0,
      status: 'Pending',
    },
    {
      id: 'STU-2023-0129',
      name: 'Tom Kennedy',
      email: 'tk@provider.com',
      enrollmentDate: 'Oct 20, 2023',
      totalCertificates: 1,
      status: 'Suspended',
    },
    {
      id: 'STU-2023-0145',
      name: 'Michael Chen',
      email: 'm.chen@university.edu',
      enrollmentDate: 'Nov 02, 2023',
      totalCertificates: 12,
      status: 'Active',
    },
  ]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-900">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-white">Student Directory</h2>
          <div className="flex gap-4">
            <button className="bg-primary text-white px-4 py-2 rounded-lg">Bulk Import</button>
            <button className="bg-primary text-white px-4 py-2 rounded-lg">Add Student</button>
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm">
          <div className="flex gap-4 mb-4">
            <input
              type="text"
              placeholder="Search by name, email, or student ID..."
              className="flex-1 bg-gray-700 text-white rounded-lg p-2"
            />
            <select className="bg-gray-700 text-white rounded-lg p-2">
              <option>All Departments</option>
              <option>Software Engineering</option>
              <option>Data Science</option>
              <option>Cybersecurity</option>
              <option>Cloud Architecture</option>
            </select>
            <select className="bg-gray-700 text-white rounded-lg p-2">
              <option>Certificate Status</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Suspended</option>
            </select>
          </div>
          <table className="w-full text-left text-sm text-gray-400">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b border-gray-700">Student Details</th>
                <th className="py-2 px-4 border-b border-gray-700">Student ID</th>
                <th className="py-2 px-4 border-b border-gray-700">Enrollment Date</th>
                <th className="py-2 px-4 border-b border-gray-700">Total Certificates</th>
                <th className="py-2 px-4 border-b border-gray-700">Status</th>
                <th className="py-2 px-4 border-b border-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td className="py-2 px-4 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="bg-gray-700 text-white rounded-full w-8 h-8 flex items-center justify-center">
                        {student.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                      <div>
                        <p className="text-white font-medium">{student.name}</p>
                        <p className="text-gray-400 text-xs">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2 px-4 border-b border-gray-700">{student.id}</td>
                  <td className="py-2 px-4 border-b border-gray-700">{student.enrollmentDate}</td>
                  <td className="py-2 px-4 border-b border-gray-700">{student.totalCertificates}</td>
                  <td className="py-2 px-4 border-b border-gray-700">
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        student.status === 'Active'
                          ? 'bg-green-500 text-white'
                          : student.status === 'Pending'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-red-500 text-white'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td className="py-2 px-4 border-b border-gray-700">
                    <button className="text-primary hover:underline">View History</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-400">Showing 1 to 5 of 1,280 students</span>
            <div className="flex gap-2">
              <button className="bg-gray-700 text-white px-2 py-1 rounded-lg">&lt;</button>
              <button className="bg-gray-700 text-white px-2 py-1 rounded-lg">&gt;</button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm">
            <p className="text-sm text-gray-400">Total Enrolled</p>
            <p className="text-2xl font-bold text-white">1,280</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm">
            <p className="text-sm text-gray-400">Avg. Certs / Student</p>
            <p className="text-2xl font-bold text-white">3.2</p>
          </div>
          <div className="bg-gray-800 rounded-xl p-5 border border-gray-700 shadow-sm">
            <p className="text-sm text-gray-400">Pending Approvals</p>
            <p className="text-2xl font-bold text-white">12</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Students;
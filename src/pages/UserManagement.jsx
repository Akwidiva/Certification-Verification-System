import React from 'react';

const UserManagement = () => {
  return (
    <div className="p-6 font-sans">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Admin User Management</h1>
        <p className="text-gray-600">Manage administrative accounts, assign roles, and track system access.</p>
      </header>
      <section className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-100 p-4 rounded text-center">
          <h2 className="text-lg font-semibold">Total Admins</h2>
          <p className="text-2xl">12</p>
        </div>
        <div className="bg-gray-100 p-4 rounded text-center">
          <h2 className="text-lg font-semibold">Active Today</h2>
          <p className="text-2xl">8</p>
        </div>
        <div className="bg-gray-100 p-4 rounded text-center">
          <h2 className="text-lg font-semibold">Super Admins</h2>
          <p className="text-2xl">3</p>
        </div>
      </section>
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Administrative Accounts</h2>
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2">Admin User</th>
              <th className="border border-gray-300 p-2">Role</th>
              <th className="border border-gray-300 p-2">Status</th>
              <th className="border border-gray-300 p-2">Last Login</th>
              <th className="border border-gray-300 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 p-2">Sarah Anderson</td>
              <td className="border border-gray-300 p-2">Super Admin</td>
              <td className="border border-gray-300 p-2">Active</td>
              <td className="border border-gray-300 p-2">Today, 09:42 AM</td>
              <td className="border border-gray-300 p-2">
                <button className="text-blue-500">Edit</button>
                <button className="text-red-500">Delete</button>
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-2">Marcus Thompson</td>
              <td className="border border-gray-300 p-2">Editor</td>
              <td className="border border-gray-300 p-2">Active</td>
              <td className="border border-gray-300 p-2">Yesterday, 04:15 PM</td>
              <td className="border border-gray-300 p-2">
                <button className="text-blue-500">Edit</button>
                <button className="text-red-500">Delete</button>
              </td>
            </tr>
            {/* Add more rows dynamically */}
          </tbody>
        </table>
      </section>
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Security Overview</h2>
        <ul className="list-disc pl-6">
          <li>Role change detected</li>
          <li>New admin account created</li>
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Quick Reference: Roles</h2>
        <ul className="list-disc pl-6">
          <li>Super Admin: Full system access</li>
          <li>Editor: Upload data, verify certificates</li>
          <li>Viewer: Read-only access</li>
        </ul>
      </section>
    </div>
  );
};

export default UserManagement;
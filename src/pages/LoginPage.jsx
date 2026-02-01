import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [role, setRole] = useState('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [certificateID, setCertificateID] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRoleSwitch = (selectedRole) => {
    setRole(selectedRole);
    console.log('Role switched to:', selectedRole);
  };

  const handleLogin = () => {
    console.log('Login initiated. Role:', role, 'Email:', email, 'Password:', password);

    if (role === 'admin') {
      if (!email.trim() || !password.trim()) {
        setMessage('Email and Password cannot be empty.');
        console.log('Email or Password is empty.');
        return;
      }
      console.log('Navigating to admin dashboard.');
      navigate('/admin');
    } else if (role === 'Student') {
      if (!certificateID.trim()) {
        setMessage('Certificate ID cannot be empty.');
        console.log('Certificate ID is empty.');
        return;
      }
      console.log('Navigating to student display page.');
      navigate(`/display?certificateID=${certificateID}`);
    } else {
      setMessage('Invalid role selected.');
      console.log('Invalid role selected.');
    }
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  const handleSignUp = () => {
    navigate('/signup');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-row overflow-hidden">
      {/* Left Section */}
      <div className="flex w-3/5 flex-col justify-between relative bg-slate-900 p-12 text-white">
        <div className="absolute inset-0 z-0">
          <img
            className="h-full w-full object-cover opacity-20"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnDNqcWzt9Hqsr4u4DRD08zRj9Igox5NfIXL6iz_hsyE2eHYR5JBDidH1QgQ2dFXoUb-nhRNkazOvUIe5alRetctYS0cuV598FHtYBi4ld6Tf6Ce2kysg2ND1mUkeQOdOnSZ5bwOLz1E0Ypay79hw6vBm3eSulPkJI3uTjFdGXIaFuLNN0LmBktkuZeKUXLy4I_bNkZUi6I-4Sq2S68jNUaZbhqfwPyPxmO2itm1meJH0Q2NxVW3bTx7VR21sW5Dq4jvgFTYNRX3Q"
            alt="Abstract digital security lock background"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-slate-900/80 to-slate-900/90 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
            <span className="material-symbols-outlined text-white">verified_user</span>
          </div>
          <h1 className="text-2xl font-bold">Certification Verification System</h1>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-center justify-center w-2/5 bg-white p-12">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        <div className="mb-4">
          <label className="block mb-2">Role</label>
          <select value={role} onChange={(e) => handleRoleSwitch(e.target.value)} className="border p-2 w-full">
            <option value="admin">Admin</option>
            <option value="Student">Student</option>
          </select>
        </div>
        {role === 'admin' && (
          <>
            <div className="mb-4">
              <label className="block mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 w-full"
              />
            </div>
            <div className="mb-4">
              <label className="block mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 w-full"
              />
            </div>
          </>
        )}
        {role === 'Student' && (
          <div className="mb-4">
            <label className="block mb-2">Certificate ID</label>
            <input
              type="text"
              value={certificateID}
              onChange={(e) => setCertificateID(e.target.value)}
              className="border p-2 w-full"
            />
          </div>
        )}
        <button onClick={handleLogin} className="bg-blue-500 text-white px-4 py-2 w-full">
          Login
        </button>
        <div className="flex justify-between w-full mt-4">
          <button onClick={handleForgotPassword} className="text-blue-500 underline">
            Forgot Password?
          </button>
          <button onClick={handleSignUp} className="text-blue-500 underline">
            Sign Up
          </button>
        </div>
        {message && <p className="mt-4 text-red-500">{message}</p>}
      </div>
    </div>
  );
};

export default LoginPage;


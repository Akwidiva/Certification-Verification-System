import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import users from '../data/users.json';

const LoginPage = () => {
  const [role, setRole] = useState('Administrator');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [certificateID, setCertificateID] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleRoleSwitch = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleLogin = async () => {
    console.log('Login initiated. Role:', role, 'Email:', email, 'Password:', password);

    if (role === 'Student') {
      if (!certificateID.trim()) {
        setMessage('Certificate ID cannot be empty.');
        console.log('Certificate ID is empty.');
        return;
      }
      const user = users.find(
        (u) => u.role === 'Student' && u.certificateID === certificateID
      );
      if (user) {
        console.log('Valid Certificate ID. Navigating to display page.');
        navigate(`/display?certificateID=${certificateID}`);
      } else {
        console.log('Invalid Certificate ID.');
        setMessage('Invalid Certificate ID.');
      }
      return;
    }

    const user = users.find(
      (u) => u.role === role && u.email === email && u.password === password
    );
    if (user) {
      console.log('Valid credentials. Navigating to admin dashboard.');
      setMessage('Login successful!');
      setTimeout(() => {
        if (role === 'Administrator') {
          navigate('/admin'); // Updated to match the route configuration
        }
      }, 1000);
    } else {
      console.log('Invalid credentials.');
      setMessage('Invalid credentials.');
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
      <div className="hidden lg:flex w-1/2 flex-col justify-between relative bg-slate-900 p-12 text-white">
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
          <span className="text-xl font-bold tracking-tight">CertVerify System</span>
        </div>
        <div className="relative z-10 max-w-lg mb-12">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
            Verify authenticity with confidence.
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Securely access the global verification database. Manage certificates, issue credentials, and monitor system integrity from one centralized portal.
          </p>
          <div className="mt-8 flex gap-4 text-sm font-medium text-slate-400">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
              <span>256-bit Encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
              <span>Real-time Sync</span>
            </div>
          </div>
        </div>
        <div className="relative z-10 text-sm text-slate-500">
          © 2024 CertVerify Inc. All rights reserved.
        </div>
      </div>

      {/* Right Section */}
      <div className="flex w-full lg:w-1/2 flex-col justify-center items-center bg-white dark:bg-background-dark p-6 sm:p-12 xl:p-24 transition-colors duration-200">
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          <h1 className="text-3xl font-bold text-center mb-6">Login</h1>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg mb-2">
            <button
              className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-md ${
                role === 'Administrator'
                  ? 'bg-slate-900 text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10'
                  : 'text-white bg-slate-900 hover:bg-slate-700'
              } transition-all`}
              onClick={() => handleRoleSwitch('Administrator')}
            >
              Administrator
            </button>
            <button
              className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-md ${
                role === 'Student'
                  ? 'bg-slate-900 text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10'
                  : 'text-white bg-slate-900 hover:bg-slate-700'
              } transition-all`}
              onClick={() => handleRoleSwitch('Student')}
            >
              Student
            </button>
          </div>
          {role === 'Student' ? (
            <form className="flex flex-col gap-5">
              <label className="flex flex-col gap-2">
                <p className="text-[#111418] dark:text-slate-200 text-sm font-medium leading-normal">Certificate ID</p>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-1 focus:ring-primary border border-[#dbe0e6] dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary h-12 pl-4 pr-4 placeholder:text-[#617589] dark:placeholder:text-slate-500 text-base font-normal leading-normal transition-all"
                  placeholder="Enter your Certificate ID"
                  value={certificateID}
                  onChange={(e) => setCertificateID(e.target.value)}
                />
              </label>
              <button
                className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-slate-900 hover:bg-slate-700 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-sm hover:shadow-md mt-2"
                type="button"
                onClick={handleLogin}
              >
                Verify Certificate
              </button>
            </form>
          ) : (
            <form className="flex flex-col gap-5">
              <label className="flex flex-col gap-2">
                <p className="text-[#111418] dark:text-slate-200 text-sm font-medium leading-normal">Email Address</p>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-1 focus:ring-primary border border-[#dbe0e6] dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary h-12 pl-4 pr-4 placeholder:text-[#617589] dark:placeholder:text-slate-500 text-base font-normal leading-normal transition-all"
                  placeholder="Enter your email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="flex flex-col gap-2">
                <p className="text-[#111418] dark:text-slate-200 text-sm font-medium leading-normal">Password</p>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-1 focus:ring-primary border border-[#dbe0e6] dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary h-12 pl-4 pr-4 placeholder:text-[#617589] dark:placeholder:text-slate-500 text-base font-normal leading-normal transition-all"
                  placeholder="Enter your password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button
                className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-slate-900 hover:bg-slate-700 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-sm hover:shadow-md mt-2"
                type="button"
                onClick={handleLogin}
              >
                Login
              </button>
            </form>
          )}
          {message && <p className="text-red-500 text-center mt-4">{message}</p>}
          <div className="flex justify-between mt-4 text-sm">
            <button
              className="text-slate-900 hover:underline"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>
            <button
              className="text-slate-900 hover:underline"
              onClick={handleSignUp}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;


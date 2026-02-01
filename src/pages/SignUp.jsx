import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    try {
      // Simulate API call to register user
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        setMessage('Your account has been successfully created.');
        setTimeout(() => navigate('/login'), 2000); // Redirect to login page after success
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || 'Failed to create account.');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-row overflow-hidden">
      <div className="flex w-full flex-col justify-center items-center bg-white dark:bg-background-dark p-6 sm:p-12 xl:p-24 transition-colors duration-200">
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          <h1 className="text-3xl font-bold text-center mb-6">Sign Up</h1>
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
            <label className="flex flex-col gap-2">
              <p className="text-[#111418] dark:text-slate-200 text-sm font-medium leading-normal">Confirm Password</p>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-1 focus:ring-primary border border-[#dbe0e6] dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary h-12 pl-4 pr-4 placeholder:text-[#617589] dark:placeholder:text-slate-500 text-base font-normal leading-normal transition-all"
                placeholder="Confirm your password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </label>
            <button
              className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary hover:bg-primary/90 active:bg-primary/95 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-sm hover:shadow-md mt-2"
              type="button"
              onClick={handleSubmit}
            >
              Sign Up
            </button>
          </form>
          {message && <p className="text-green-500 text-center mt-4">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default SignUp;
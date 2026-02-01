import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('cvs_user');
    return storedUser ? JSON.parse(storedUser) : null;
  }); // Initialize user from localStorage

  useEffect(() => {
    if (user) {
      console.log('User updated. Saving to localStorage:', user);
      localStorage.setItem('cvs_user', JSON.stringify(user));
    } else {
      console.log('User cleared. Removing from localStorage.');
      localStorage.removeItem('cvs_user');
    }
  }, [user]);

  const login = (role, name = '') => {
    console.log('Login called. Role:', role, 'Name:', name);
    const normalizedRole = role.toLowerCase();
    const newUser = { role: normalizedRole, name };
    setUser(newUser);
    localStorage.setItem('cvs_user', JSON.stringify(newUser)); // Ensure localStorage is updated
    console.log('User after login:', newUser);
  };

  const logout = () => {
    console.log('Logout called.');
    setUser(null);
    console.log('User after logout:', user);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

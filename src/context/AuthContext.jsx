import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      console.log('Token set in axios:', token); // Debug log
      setUser({ role: localStorage.getItem('role') });
    } else {
      console.log('No token found in localStorage');
    }
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post('https://college-backend-2-o810.onrender.com/api/auth/login', { email, password });
      const { token } = res.data;
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      const decoded = JSON.parse(atob(token.split('.')[1]));
      localStorage.setItem('role', decoded.role);
      setUser({ role: decoded.role });
      console.log('Login successful, token:', token); // Debug log
    } catch (error) {
      console.error('Login failed:', error.response?.data || error.message);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const res = await axios.post('https://college-backend-2-o810.onrender.com/api/auth/register', userData);
      const { token } = res.data;
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      const decoded = JSON.parse(atob(token.split('.')[1]));
      localStorage.setItem('role', decoded.role);
      setUser({ role: decoded.role });
      console.log('Registration successful, token:', token); // Debug log
    } catch (error) {
      console.error('Registration failed:', error.response?.data || error.message);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    console.log('Logged out'); // Debug log
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
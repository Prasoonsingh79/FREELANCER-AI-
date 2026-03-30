import { createContext, useContext, useState, useEffect } from 'react';
import { login, register } from '../api/authApi';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      setUser({ token }); // Placeholder for user data
    }
  }, []);

  const handleLogin = async (credentials) => {
    const res = await login(credentials);
    localStorage.setItem('access_token', res.access);
    localStorage.setItem('refresh_token', res.refresh);
    setUser({ token: res.access });
  };

  const handleRegister = async (data) => {
    await register(data);
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, handleLogin, handleRegister, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

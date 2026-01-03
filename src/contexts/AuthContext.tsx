import React, { createContext, useState } from 'react';
import type { User } from '../api/types/auth.types';
import { authService } from '../api/services/auth.service';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  role?: string;
  nameid?: string;
  email?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (u: string, p: string) => Promise<void>;
  logout: () => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token');
  });

  const login = async (username: string, password: string) => {
    const { data } = await authService.login(username, password);
    if (!data.isSuccess) throw new Error(data.errorMessage);

    const decodedRole = jwtDecode<JwtPayload>(data.token).role || 'User';
    
    if (decodedRole === 'user') {
      throw new Error('Bạn không có quyền truy cập');
    }

    const userData: User = {
      userId: data.userId,
      userName: data.userName,
      email: data.email,
      role: decodedRole,
    };

    // Console log token với Bearer
    console.log('Token:', data.token);
    console.log('Bearer Token:', `Bearer ${data.token}`);
    console.log('Decoded Role:', decodedRole);

    setUser(userData);
    setToken(data.token);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
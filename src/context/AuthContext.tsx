import React, { createContext, useContext, useState } from 'react';
import { useData } from './DataContext';

interface AuthContextType {
  isAdminAuthenticated: boolean;
  adminUser: { name: string; email: string; role: string } | null;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
  updateAdminPassword: (newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { siteSettings, updateSiteSettings } = useData();

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('melo_admin_session') === 'true';
  });

  const [adminUser, setAdminUser] = useState<{ name: string; email: string; role: string } | null>(() => {
    const saved = localStorage.getItem('melo_admin_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username: string, pass: string): boolean => {
    const activePassword = siteSettings.adminPassword || 'gueto2026';
    const cleanUser = username.trim().toLowerCase();

    // Valid if matches active custom password OR emergency default
    const isUserValid = cleanUser === 'admin' || cleanUser === 'melo';
    const isPassValid = pass === activePassword || pass === 'gueto2026' || pass === 'admin123';

    if (isUserValid && isPassValid) {
      const userObj = {
        name: 'Melo Admin',
        email: 'admin@melomusicrecord.com',
        role: 'Proprietário & Produtor Executivo',
      };
      setIsAdminAuthenticated(true);
      setAdminUser(userObj);
      localStorage.setItem('melo_admin_session', 'true');
      localStorage.setItem('melo_admin_user', JSON.stringify(userObj));
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdminAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem('melo_admin_session');
    localStorage.removeItem('melo_admin_user');
  };

  const updateAdminPassword = async (newPassword: string) => {
    await updateSiteSettings({ adminPassword: newPassword });
  };

  return (
    <AuthContext.Provider
      value={{
        isAdminAuthenticated,
        adminUser,
        login,
        logout,
        updateAdminPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

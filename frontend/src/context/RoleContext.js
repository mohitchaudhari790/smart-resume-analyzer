import React, { createContext, useContext, useState } from 'react';

const RoleContext = createContext();

export const useRole = () => useContext(RoleContext);

export const RoleProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'user', // 'user', 'recruiter', 'admin'
  });

  const hasPermission = (requiredRole) => {
    const roleHierarchy = {
      admin: 3,
      recruiter: 2,
      user: 1,
    };
    return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
  };

  const isRole = (role) => user.role === role;

  const switchRole = (newRole) => {
    setUser({ ...user, role: newRole });
  };

  return (
    <RoleContext.Provider value={{ user, hasPermission, isRole, switchRole }}>
      {children}
    </RoleContext.Provider>
  );
};

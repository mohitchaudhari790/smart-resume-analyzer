import React from 'react';
import ModernSidebar from './ModernSidebar';
import { useTheme } from '../context/ThemeContext';

function ModernLayout({ children }) {
  const { darkMode } = useTheme();
  
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: darkMode ? '#0f0f1e' : '#f5f7fa'
    }}>
      <ModernSidebar />
      <div style={{
        marginLeft: '250px',
        transition: 'margin-left 0.3s ease'
      }}>
        <main style={{ padding: '30px' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default ModernLayout;

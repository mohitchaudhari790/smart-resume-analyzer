import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    document.body.style.backgroundColor = darkMode ? '#0f0f1e' : '#f5f7fa';
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const theme = {
    // Background colors
    bg: {
      primary: darkMode ? '#0f0f1e' : '#f5f7fa',
      secondary: darkMode ? '#1a1a2e' : '#ffffff',
      tertiary: darkMode ? '#16213e' : '#f8f9fa',
    },
    // Text colors
    text: {
      primary: darkMode ? '#ffffff' : '#1a1a2e',
      secondary: darkMode ? '#b0b0b0' : '#666666',
      tertiary: darkMode ? '#808080' : '#999999',
    },
    // Border colors
    border: {
      primary: darkMode ? '#2a2a3e' : '#e0e0e0',
      secondary: darkMode ? '#3a3a4e' : '#ddd',
    },
    // Accent colors (same for both themes)
    accent: {
      primary: '#667eea',
      secondary: '#f093fb',
      success: '#43e97b',
      warning: '#feca57',
      danger: '#ff4444',
    },
    // Card styles
    card: {
      background: darkMode ? '#1a1a2e' : '#ffffff',
      shadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
    },
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

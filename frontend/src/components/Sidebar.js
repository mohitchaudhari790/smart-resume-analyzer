import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useRole } from '../context/RoleContext';

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useRole();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/dashboard' },
    { icon: '📄', label: 'Upload Resume', path: '/upload-resume' },
    { icon: '💼', label: 'Job Listings', path: '/jobs' },
    { icon: '🎯', label: 'AI Matches', path: '/matches' },
    { icon: '📈', label: 'Analytics', path: '/analytics' },
    { icon: '⚙️', label: 'Settings', path: '/settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div style={{...styles.sidebar, width: collapsed ? '80px' : '250px'}}>
      {/* Logo */}
      <div style={styles.logo}>
        <span style={styles.logoIcon}>🤖</span>
        {!collapsed && <span style={styles.logoText}>ResumeAI</span>}
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setCollapsed(!collapsed)} 
        style={styles.toggleBtn}
        title={collapsed ? 'Expand' : 'Collapse'}
      >
        {collapsed ? '→' : '←'}
      </button>

      {/* Menu Items */}
      <nav style={styles.nav}>
        {menuItems.map((item) => (
          <div
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              ...styles.menuItem,
              ...(isActive(item.path) ? styles.menuItemActive : {}),
            }}
            title={collapsed ? item.label : ''}
          >
            <span style={styles.icon}>{item.icon}</span>
            {!collapsed && <span style={styles.label}>{item.label}</span>}
          </div>
        ))}
      </nav>

      {/* User Section */}
      <div style={styles.userSection}>
        <div style={styles.avatar}>👤</div>
        {!collapsed && (
          <div style={styles.userInfo}>
            <div style={styles.userName}>{user.name}</div>
            <div style={styles.userEmail}>{user.email}</div>
          </div>
        )}
      </div>

      {/* Logout */}
      <button 
        onClick={() => navigate('/login')} 
        style={styles.logoutBtn}
        title={collapsed ? 'Logout' : ''}
      >
        <span style={styles.icon}>🚪</span>
        {!collapsed && <span>Logout</span>}
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    height: '100vh',
    backgroundColor: '#1a1a2e',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    left: 0,
    top: 0,
    transition: 'width 0.3s ease',
    boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
    zIndex: 1000,
  },
  logo: {
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  },
  logoIcon: {
    fontSize: '32px',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  toggleBtn: {
    position: 'absolute',
    right: '-15px',
    top: '30px',
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    transition: 'transform 0.2s',
  },
  nav: {
    flex: 1,
    padding: '20px 0',
    overflowY: 'auto',
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px 20px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    borderLeft: '3px solid transparent',
  },
  menuItemActive: {
    backgroundColor: 'rgba(102, 126, 234, 0.2)',
    borderLeft: '3px solid #667eea',
  },
  icon: {
    fontSize: '24px',
    minWidth: '24px',
  },
  label: {
    fontSize: '16px',
    whiteSpace: 'nowrap',
  },
  userSection: {
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#667eea',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: '14px',
    fontWeight: 'bold',
  },
  userEmail: {
    fontSize: '12px',
    color: '#aaa',
  },
  logoutBtn: {
    margin: '10px 20px 20px',
    padding: '12px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    justifyContent: 'center',
    transition: 'background-color 0.2s',
  },
};

export default Sidebar;

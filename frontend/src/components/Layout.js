import React from 'react';
import Sidebar from './Sidebar';

function Layout({ children }) {
  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.content}>
        {children}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f5f7fa',
  },
  content: {
    marginLeft: '250px',
    flex: 1,
    padding: '30px',
    transition: 'margin-left 0.3s ease',
  },
};

export default Layout;

import React, { useState } from 'react';
import ModernLayout from '../components/ModernLayout';
import { useTheme } from '../context/ThemeContext';

function JobBookmarks() {
  const { darkMode } = useTheme();
  const [bookmarks] = useState([
    { id: 1, title: 'Senior React Developer', company: 'TechCorp', location: 'Remote', salary: '$120k-$150k', saved: '2 days ago' },
    { id: 2, title: 'Full Stack Engineer', company: 'StartupXYZ', location: 'San Francisco', salary: '$130k-$160k', saved: '5 days ago' },
    { id: 3, title: 'Frontend Developer', company: 'BigTech Inc', location: 'New York', salary: '$110k-$140k', saved: '1 week ago' },
  ]);

  const cardStyle = {
    backgroundColor: darkMode ? '#1a1a2e' : '#ffffff',
    borderRadius: '12px',
    boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
    padding: '24px',
    transition: 'box-shadow 0.2s'
  };

  return (
    <ModernLayout>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: darkMode ? '#ffffff' : '#1a1a2e',
            margin: 0
          }}>
            Job Bookmarks
          </h1>
          <p style={{
            marginTop: '8px',
            color: darkMode ? '#9ca3af' : '#666666'
          }}>
            {bookmarks.length} saved jobs
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {bookmarks.map((job) => (
            <div
              key={job.id}
              style={cardStyle}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = darkMode ? '0 4px 12px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.12)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.08)'}
            >
              <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: darkMode ? '#ffffff' : '#1a1a2e',
                    marginBottom: '4px'
                  }}>
                    {job.title}
                  </h3>
                  <p style={{
                    marginTop: '4px',
                    color: darkMode ? '#9ca3af' : '#666666'
                  }}>
                    {job.company}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '12px' }}>
                    <span style={{
                      fontSize: '14px',
                      color: darkMode ? '#9ca3af' : '#666666'
                    }}>
                      📍 {job.location}
                    </span>
                    <span style={{
                      fontSize: '14px',
                      color: darkMode ? '#9ca3af' : '#666666'
                    }}>
                      💰 {job.salary}
                    </span>
                    <span style={{
                      fontSize: '14px',
                      color: darkMode ? '#9ca3af' : '#666666'
                    }}>
                      🕒 Saved {job.saved}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{
                    padding: '8px 16px',
                    backgroundColor: '#667eea',
                    color: '#ffffff',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5568d3'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#667eea'}
                  >
                    Apply
                  </button>
                  <button style={{
                    padding: '8px 16px',
                    backgroundColor: darkMode ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2',
                    color: darkMode ? '#fca5a5' : '#dc2626',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = darkMode ? 'rgba(239, 68, 68, 0.3)' : '#fecaca'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = darkMode ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2'}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModernLayout>
  );
}

export default JobBookmarks;

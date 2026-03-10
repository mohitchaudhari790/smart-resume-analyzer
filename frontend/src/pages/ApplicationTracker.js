import React, { useState } from 'react';
import ModernLayout from '../components/ModernLayout';
import { useTheme } from '../context/ThemeContext';

function ApplicationTracker() {
  const { darkMode } = useTheme();
  const [applications] = useState({
    applied: [
      { id: 1, title: 'React Developer', company: 'TechCorp', date: '2024-01-15' },
      { id: 2, title: 'Frontend Engineer', company: 'StartupXYZ', date: '2024-01-14' },
    ],
    interview: [
      { id: 3, title: 'Full Stack Dev', company: 'BigTech', date: '2024-01-10' },
    ],
    offer: [
      { id: 4, title: 'Senior Developer', company: 'MegaCorp', date: '2024-01-05' },
    ],
    rejected: [
      { id: 5, title: 'Backend Dev', company: 'OldCorp', date: '2024-01-01' },
    ],
  });

  const stages = [
    { key: 'applied', title: 'Applied', color: '#3b82f6', count: applications.applied.length },
    { key: 'interview', title: 'Interview', color: '#f59e0b', count: applications.interview.length },
    { key: 'offer', title: 'Offer', color: '#10b981', count: applications.offer.length },
    { key: 'rejected', title: 'Rejected', color: '#ef4444', count: applications.rejected.length },
  ];

  return (
    <ModernLayout>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: darkMode ? '#ffffff' : '#1a1a2e',
            margin: 0
          }}>
            Application Tracker
          </h1>
          <p style={{
            marginTop: '8px',
            color: darkMode ? '#9ca3af' : '#666666'
          }}>
            Track your job applications
          </p>
        </div>

        {/* Kanban Board */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {stages.map((stage) => (
            <div key={stage.key} style={{
              backgroundColor: darkMode ? '#1a1a2e' : '#f3f4f6',
              borderRadius: '12px',
              padding: '16px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <h3 style={{
                  fontWeight: '600',
                  color: darkMode ? '#ffffff' : '#1a1a2e',
                  margin: 0
                }}>
                  {stage.title}
                </h3>
                <span style={{
                  backgroundColor: stage.color,
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  padding: '4px 8px',
                  borderRadius: '9999px'
                }}>
                  {stage.count}
                </span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {applications[stage.key].map((app) => (
                  <div
                    key={app.id}
                    style={{
                      backgroundColor: darkMode ? '#2a2a3e' : '#ffffff',
                      padding: '16px',
                      borderRadius: '8px',
                      boxShadow: darkMode ? '0 1px 3px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.1)',
                      cursor: 'pointer',
                      transition: 'box-shadow 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = darkMode ? '0 4px 6px rgba(0,0,0,0.4)' : '0 4px 6px rgba(0,0,0,0.15)'}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = darkMode ? '0 1px 3px rgba(0,0,0,0.3)' : '0 1px 3px rgba(0,0,0,0.1)'}
                  >
                    <h4 style={{
                      fontWeight: '500',
                      color: darkMode ? '#ffffff' : '#1a1a2e',
                      marginBottom: '4px'
                    }}>
                      {app.title}
                    </h4>
                    <p style={{
                      fontSize: '14px',
                      marginTop: '4px',
                      color: darkMode ? '#9ca3af' : '#666666'
                    }}>
                      {app.company}
                    </p>
                    <p style={{
                      fontSize: '12px',
                      marginTop: '8px',
                      color: darkMode ? '#6b7280' : '#9ca3af'
                    }}>
                      {app.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModernLayout>
  );
}

export default ApplicationTracker;

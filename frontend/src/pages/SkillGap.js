import React from 'react';
import ModernLayout from '../components/ModernLayout';
import { useTheme } from '../context/ThemeContext';

function SkillGap() {
  const { darkMode } = useTheme();

  const yourSkills = ['Python', 'JavaScript', 'React', 'SQL', 'Git'];
  const jobRequirements = ['Python', 'JavaScript', 'React', 'Docker', 'Kubernetes', 'AWS'];
  const matchingSkills = yourSkills.filter(skill => jobRequirements.includes(skill));
  const missingSkills = jobRequirements.filter(skill => !yourSkills.includes(skill));
  const matchPercentage = Math.round((matchingSkills.length / jobRequirements.length) * 100);

  const courses = [
    { skill: 'Docker', platform: 'Udemy', duration: '8 hours', rating: 4.7 },
    { skill: 'Kubernetes', platform: 'Coursera', duration: '12 hours', rating: 4.8 },
    { skill: 'AWS', platform: 'A Cloud Guru', duration: '20 hours', rating: 4.9 },
  ];

  const cardStyle = {
    backgroundColor: darkMode ? '#1a1a2e' : '#ffffff',
    borderRadius: '12px',
    boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
    padding: '24px'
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
            Skill Gap Analysis
          </h1>
          <p style={{
            marginTop: '8px',
            color: darkMode ? '#9ca3af' : '#666666'
          }}>
            Compare your skills with job requirements
          </p>
        </div>

        {/* Match Score */}
        <div style={{ ...cardStyle, marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: darkMode ? '#ffffff' : '#1a1a2e',
                margin: 0
              }}>
                Skill Match Score
              </h2>
              <p style={{
                marginTop: '4px',
                color: darkMode ? '#9ca3af' : '#666666'
              }}>
                {matchingSkills.length} of {jobRequirements.length} required skills
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: matchPercentage >= 70 ? '#10b981' : matchPercentage >= 50 ? '#f59e0b' : '#ef4444'
              }}>
                {matchPercentage}%
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '24px' }}>
          {/* Matching Skills */}
          <div style={cardStyle}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: darkMode ? '#ffffff' : '#1a1a2e'
            }}>
              <span style={{ color: '#10b981' }}>✓</span> Matching Skills
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {matchingSkills.map((skill, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: darkMode ? 'rgba(16, 185, 129, 0.2)' : '#d1fae5',
                    color: darkMode ? '#6ee7b7' : '#065f46',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Skills */}
          <div style={cardStyle}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: darkMode ? '#ffffff' : '#1a1a2e'
            }}>
              <span style={{ color: '#ef4444' }}>✗</span> Missing Skills
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {missingSkills.map((skill, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: darkMode ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2',
                    color: darkMode ? '#fca5a5' : '#991b1b',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Courses */}
        <div style={cardStyle}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '24px',
            color: darkMode ? '#ffffff' : '#1a1a2e'
          }}>
            📚 Recommended Courses
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {courses.map((course, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  borderRadius: '8px',
                  border: `1px solid ${darkMode ? '#2a2a3e' : '#e5e7eb'}`,
                  backgroundColor: darkMode ? 'transparent' : '#ffffff',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = darkMode ? '#2a2a3e' : '#f9fafb'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = darkMode ? 'transparent' : '#ffffff'}
              >
                <div>
                  <h4 style={{
                    fontWeight: '600',
                    color: darkMode ? '#ffffff' : '#1a1a2e',
                    marginBottom: '4px'
                  }}>
                    {course.skill} Masterclass
                  </h4>
                  <p style={{
                    fontSize: '14px',
                    color: darkMode ? '#9ca3af' : '#666666'
                  }}>
                    {course.platform} • {course.duration} • ⭐ {course.rating}
                  </p>
                </div>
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
                  Enroll
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModernLayout>
  );
}

export default SkillGap;

import React, { useState } from 'react';
import ModernLayout from '../components/ModernLayout';
import { useTheme } from '../context/ThemeContext';

function ResumeScore() {
  const { darkMode } = useTheme();
  const [score, setScore] = useState(78);
  const [selectedResume, setSelectedResume] = useState('resume1.pdf');

  const scoreCategories = [
    { name: 'ATS Compatibility', score: 85, color: '#10b981' },
    { name: 'Keywords Match', score: 72, color: '#3b82f6' },
    { name: 'Format & Structure', score: 90, color: '#8b5cf6' },
    { name: 'Content Quality', score: 65, color: '#f59e0b' },
    { name: 'Action Verbs', score: 80, color: '#6366f1' },
  ];

  const suggestions = [
    { type: 'critical', text: 'Add more quantifiable achievements with numbers' },
    { type: 'warning', text: 'Include industry-specific keywords from job description' },
    { type: 'info', text: 'Consider adding a professional summary section' },
  ];

  const cardStyle = {
    backgroundColor: darkMode ? '#1a1a2e' : '#ffffff',
    borderRadius: '12px',
    boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
    padding: '32px',
    marginBottom: '24px'
  };

  return (
    <ModernLayout>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: darkMode ? '#ffffff' : '#1a1a2e',
            margin: 0
          }}>
            Resume Score
          </h1>
          <p style={{
            marginTop: '8px',
            color: darkMode ? '#9ca3af' : '#666666'
          }}>
            AI-powered ATS compatibility checker
          </p>
        </div>

        {/* Score Card */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <h2 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: darkMode ? '#ffffff' : '#1a1a2e',
                margin: 0
              }}>
                Overall ATS Score
              </h2>
              <p style={{
                fontSize: '14px',
                color: darkMode ? '#9ca3af' : '#666666',
                marginTop: '4px'
              }}>
                Resume: {selectedResume}
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '128px', height: '128px' }}>
                <svg style={{ width: '128px', height: '128px', transform: 'rotate(-90deg)' }}>
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke={darkMode ? '#2a2a3e' : '#e5e7eb'}
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#667eea"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - score / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                </svg>
                <div style={{ position: 'absolute' }}>
                  <span style={{
                    fontSize: '36px',
                    fontWeight: 'bold',
                    color: darkMode ? '#ffffff' : '#1a1a2e'
                  }}>
                    {score}
                  </span>
                  <span style={{
                    fontSize: '18px',
                    color: darkMode ? '#9ca3af' : '#666666'
                  }}>
                    /100
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Score Breakdown */}
          <div style={{ marginTop: '32px' }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: darkMode ? '#ffffff' : '#1a1a2e',
              marginBottom: '16px'
            }}>
              Score Breakdown
            </h3>
            {scoreCategories.map((category, idx) => (
              <div key={idx} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    color: darkMode ? '#d1d5db' : '#374151'
                  }}>
                    {category.name}
                  </span>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: darkMode ? '#d1d5db' : '#374151'
                  }}>
                    {category.score}%
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: darkMode ? '#2a2a3e' : '#e5e7eb',
                  overflow: 'hidden'
                }}>
                  <div
                    style={{
                      height: '8px',
                      borderRadius: '4px',
                      backgroundColor: category.color,
                      width: `${category.score}%`,
                      transition: 'width 0.5s ease'
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestions */}
        <div style={cardStyle}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: darkMode ? '#ffffff' : '#1a1a2e',
            marginBottom: '16px'
          }}>
            AI Recommendations
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {suggestions.map((suggestion, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'start',
                  gap: '12px',
                  padding: '16px',
                  borderRadius: '8px',
                  backgroundColor: suggestion.type === 'critical'
                    ? (darkMode ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2')
                    : suggestion.type === 'warning'
                    ? (darkMode ? 'rgba(245, 158, 11, 0.1)' : '#fffbeb')
                    : (darkMode ? 'rgba(59, 130, 246, 0.1)' : '#eff6ff')
                }}
              >
                <span style={{ fontSize: '20px' }}>
                  {suggestion.type === 'critical' ? '🔴' : suggestion.type === 'warning' ? '⚠️' : 'ℹ️'}
                </span>
                <p style={{
                  fontSize: '14px',
                  color: darkMode ? '#d1d5db' : '#374151',
                  margin: 0
                }}>
                  {suggestion.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModernLayout>
  );
}

export default ResumeScore;

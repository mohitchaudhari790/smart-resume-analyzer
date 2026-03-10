import React from 'react';

function Logo({ size = 40, showText = true }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background Circle */}
        <circle cx="50" cy="50" r="48" fill="url(#gradient)" />
        
        {/* Document Icon */}
        <path d="M30 25 H55 L70 40 V75 H30 Z" fill="white" opacity="0.9" />
        <path d="M55 25 V40 H70" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
        
        {/* AI Brain Lines */}
        <circle cx="50" cy="52" r="12" fill="none" stroke="#667eea" strokeWidth="2.5" />
        <circle cx="50" cy="52" r="3" fill="#667eea" />
        <line x1="50" y1="40" x2="50" y2="35" stroke="#667eea" strokeWidth="2" />
        <line x1="62" y1="52" x2="67" y2="52" stroke="#667eea" strokeWidth="2" />
        <line x1="38" y1="52" x2="33" y2="52" stroke="#667eea" strokeWidth="2" />
        <line x1="57" y1="45" x2="61" y2="41" stroke="#667eea" strokeWidth="2" />
        <line x1="43" y1="45" x2="39" y2="41" stroke="#667eea" strokeWidth="2" />
        
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
        </defs>
      </svg>
      
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea', lineHeight: '1.2' }}>
            ResumeAI
          </span>
          <span style={{ fontSize: '10px', color: '#9ca3af', letterSpacing: '1px' }}>
            SMART HIRING
          </span>
        </div>
      )}
    </div>
  );
}

export default Logo;

import React, { useState } from 'react';
import ModernLayout from '../components/ModernLayout';
import { useTheme } from '../context/ThemeContext';

function SearchFilters() {
  const { darkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    jobType: '',
    salary: '',
    remote: false,
  });

  const jobPortals = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/jobs/search/?keywords=', icon: '💼', color: '#0077b5' },
    { name: 'Naukri.com', url: 'https://www.naukri.com/jobs-in-india?k=', icon: '🔍', color: '#4a90e2' },
    { name: 'Internshala', url: 'https://internshala.com/jobs/', icon: '🎓', color: '#00a5ec' },
    { name: 'Indeed', url: 'https://www.indeed.com/jobs?q=', icon: '🌐', color: '#2164f3' },
    { name: 'Monster', url: 'https://www.monster.com/jobs/search/?q=', icon: '👾', color: '#6e46ae' },
    { name: 'Glassdoor', url: 'https://www.glassdoor.com/Job/jobs.htm?sc.keyword=', icon: '🏢', color: '#0caa41' },
  ];

  const handlePortalSearch = (portal) => {
    const query = searchTerm || 'software developer';
    window.open(portal.url + encodeURIComponent(query), '_blank');
  };

  const jobs = [
    { id: 1, title: 'Senior React Developer', company: 'TechCorp', location: 'Remote', type: 'Full-time', salary: '$120k-$150k' },
    { id: 2, title: 'Full Stack Engineer', company: 'StartupXYZ', location: 'San Francisco', type: 'Full-time', salary: '$130k-$160k' },
    { id: 3, title: 'Frontend Developer', company: 'BigTech Inc', location: 'New York', type: 'Contract', salary: '$110k-$140k' },
  ];

  const cardStyle = {
    backgroundColor: darkMode ? '#1a1a2e' : '#ffffff',
    borderRadius: '12px',
    boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.08)',
    padding: '24px'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: `1px solid ${darkMode ? '#2a2a3e' : '#d1d5db'}`,
    backgroundColor: darkMode ? '#2a2a3e' : '#ffffff',
    color: darkMode ? '#ffffff' : '#1a1a2e',
    fontSize: '14px',
    outline: 'none'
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
            Search & Filters
          </h1>
          <p style={{
            marginTop: '8px',
            color: darkMode ? '#9ca3af' : '#666666'
          }}>
            Find your perfect job
          </p>
        </div>

        {/* Job Portals Quick Search */}
        <div style={{ ...cardStyle, marginBottom: '24px' }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '16px',
            color: darkMode ? '#ffffff' : '#1a1a2e'
          }}>
            🚀 Search on Job Portals
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '12px'
          }}>
            {jobPortals.map((portal) => (
              <button
                key={portal.name}
                onClick={() => handlePortalSearch(portal)}
                style={{
                  padding: '16px',
                  backgroundColor: darkMode ? '#2a2a3e' : '#ffffff',
                  border: `2px solid ${portal.color}`,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = portal.color;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 4px 12px ${portal.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = darkMode ? '#2a2a3e' : '#ffffff';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span style={{ fontSize: '28px' }}>{portal.icon}</span>
                <span style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: darkMode ? '#ffffff' : '#1a1a2e'
                }}>
                  {portal.name}
                </span>
              </button>
            ))}
          </div>
          <p style={{
            marginTop: '12px',
            fontSize: '13px',
            color: darkMode ? '#9ca3af' : '#666666',
            textAlign: 'center'
          }}>
            Click to search "{searchTerm || 'software developer'}" on external job portals
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ ...cardStyle, marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="Search jobs by title, company, or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Filters */}
        <div style={{ ...cardStyle, marginBottom: '24px' }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '16px',
            color: darkMode ? '#ffffff' : '#1a1a2e'
          }}>
            Filters
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            <select
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              style={inputStyle}
            >
              <option value="">All Locations</option>
              <option value="remote">Remote</option>
              <option value="sf">San Francisco</option>
              <option value="ny">New York</option>
            </select>

            <select
              value={filters.jobType}
              onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
              style={inputStyle}
            >
              <option value="">All Types</option>
              <option value="fulltime">Full-time</option>
              <option value="contract">Contract</option>
              <option value="parttime">Part-time</option>
            </select>

            <select
              value={filters.salary}
              onChange={(e) => setFilters({ ...filters, salary: e.target.value })}
              style={inputStyle}
            >
              <option value="">All Salaries</option>
              <option value="100k">$100k+</option>
              <option value="120k">$120k+</option>
              <option value="150k">$150k+</option>
            </select>

            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: darkMode ? '#d1d5db' : '#374151'
            }}>
              <input
                type="checkbox"
                checked={filters.remote}
                onChange={(e) => setFilters({ ...filters, remote: e.target.checked })}
                style={{
                  width: '16px',
                  height: '16px',
                  cursor: 'pointer'
                }}
              />
              <span style={{ fontSize: '14px' }}>Remote Only</span>
            </label>
          </div>
        </div>

        {/* Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {jobs.map((job) => (
            <div
              key={job.id}
              style={{
                ...cardStyle,
                transition: 'box-shadow 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = darkMode ? '0 4px 12px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.12)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.08)'}
            >
              <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between' }}>
                <div>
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
                      💼 {job.type}
                    </span>
                    <span style={{
                      fontSize: '14px',
                      color: darkMode ? '#9ca3af' : '#666666'
                    }}>
                      💰 {job.salary}
                    </span>
                  </div>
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
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModernLayout>
  );
}

export default SearchFilters;

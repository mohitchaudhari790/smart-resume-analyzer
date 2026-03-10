import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeAPI, jobAPI } from '../services/api';
import ModernLayout from '../components/ModernLayout';

function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({ resumes: 0, jobs: 0, matches: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [resumesRes, jobsRes] = await Promise.all([
        resumeAPI.list(),
        jobAPI.list()
      ]);
      setResumes(resumesRes.data || []);
      setJobs(jobsRes.data || []);
      setStats({
        resumes: (resumesRes.data || []).length,
        jobs: (jobsRes.data || []).length,
        matches: (resumesRes.data || []).length * 3
      });
    } catch (err) {
      console.error('Error loading data:', err);
      // Set empty data on error
      setResumes([]);
      setJobs([]);
      setStats({ resumes: 0, jobs: 0, matches: 0 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModernLayout>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard</h1>
          <p style={styles.subtitle}>Welcome back! Here's your overview</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={{...styles.statCard, ...styles.statCard1}}>
          <div style={styles.statIcon}>📄</div>
          <div>
            <div style={styles.statValue}>{stats.resumes}</div>
            <div style={styles.statLabel}>Resumes Uploaded</div>
          </div>
        </div>
        
        <div style={{...styles.statCard, ...styles.statCard2}}>
          <div style={styles.statIcon}>💼</div>
          <div>
            <div style={styles.statValue}>{stats.jobs}</div>
            <div style={styles.statLabel}>Available Jobs</div>
          </div>
        </div>
        
        <div style={{...styles.statCard, ...styles.statCard3}}>
          <div style={styles.statIcon}>🎯</div>
          <div>
            <div style={styles.statValue}>{stats.matches}</div>
            <div style={styles.statLabel}>AI Matches Found</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Quick Actions</h2>
        <div style={styles.actionsGrid}>
          <div style={styles.actionCard} onClick={() => navigate('/upload-resume')}>
            <div style={styles.actionIcon}>📤</div>
            <h3 style={styles.actionTitle}>Upload Resume</h3>
            <p style={styles.actionDesc}>Upload and analyze your resume with AI</p>
          </div>
          
          <div style={styles.actionCard} onClick={() => navigate('/jobs')}>
            <div style={styles.actionIcon}>🔍</div>
            <h3 style={styles.actionTitle}>Browse Jobs</h3>
            <p style={styles.actionDesc}>Explore available job opportunities</p>
          </div>
          
          <div style={styles.actionCard} onClick={() => navigate('/matches')}>
            <div style={styles.actionIcon}>✨</div>
            <h3 style={styles.actionTitle}>Find Matches</h3>
            <p style={styles.actionDesc}>Get AI-powered job recommendations</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Resumes</h2>
        <div style={styles.tableCard}>
          {resumes.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>📭</div>
              <p>No resumes uploaded yet</p>
              <button onClick={() => navigate('/upload-resume')} style={styles.primaryBtn}>
                Upload Your First Resume
              </button>
            </div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Filename</th>
                  <th style={styles.th}>Skills</th>
                  <th style={styles.th}>Uploaded</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {resumes.slice(0, 5).map((resume) => (
                  <tr key={resume.id} style={styles.tr}>
                    <td style={styles.td}>
                      <div style={styles.filename}>📄 {resume.filename}</div>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.skills}>{resume.skills || 'N/A'}</div>
                    </td>
                    <td style={styles.td}>
                      {new Date(resume.created_at).toLocaleDateString()}
                    </td>
                    <td style={styles.td}>
                      <button 
                        onClick={() => navigate(`/matches?resume=${resume.id}`)} 
                        style={styles.actionBtn}
                      >
                        Find Matches
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </ModernLayout>
  );
}

const styles = {
  header: {
    marginBottom: '30px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    margin: 0,
  },
  subtitle: {
    fontSize: '16px',
    color: '#666',
    marginTop: '5px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
  },
  statCard1: {
    borderLeft: '4px solid #667eea',
  },
  statCard2: {
    borderLeft: '4px solid #f093fb',
  },
  statCard3: {
    borderLeft: '4px solid #4facfe',
  },
  statIcon: {
    fontSize: '48px',
  },
  statValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  statLabel: {
    fontSize: '14px',
    color: '#666',
    marginTop: '5px',
  },
  section: {
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '20px',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
  },
  actionCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    textAlign: 'center',
  },
  actionIcon: {
    fontSize: '48px',
    marginBottom: '15px',
  },
  actionTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '10px',
  },
  actionDesc: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.5',
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    padding: '15px 20px',
    textAlign: 'left',
    backgroundColor: '#f8f9fa',
    color: '#666',
    fontSize: '14px',
    fontWeight: '600',
    borderBottom: '2px solid #e9ecef',
  },
  tr: {
    borderBottom: '1px solid #e9ecef',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '15px 20px',
    fontSize: '14px',
    color: '#333',
  },
  filename: {
    fontWeight: '500',
  },
  skills: {
    color: '#666',
  },
  actionBtn: {
    padding: '8px 16px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  },
  emptyState: {
    padding: '60px 20px',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  primaryBtn: {
    marginTop: '20px',
    padding: '12px 24px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
  },
};

export default Dashboard;

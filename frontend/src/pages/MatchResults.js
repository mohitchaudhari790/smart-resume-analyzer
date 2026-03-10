import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { resumeAPI, matchAPI } from '../services/api';

function MatchResults() {
  const [searchParams] = useSearchParams();
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadResumes();
    const resumeId = searchParams.get('resume');
    if (resumeId) {
      setSelectedResume(resumeId);
      findMatches(resumeId);
    }
  }, []);

  const loadResumes = async () => {
    try {
      const response = await resumeAPI.list();
      setResumes(response.data);
    } catch (err) {
      console.error('Error loading resumes:', err);
    }
  };

  const findMatches = async (resumeId) => {
    if (!resumeId) return;

    setLoading(true);
    try {
      const response = await matchAPI.matchJobs(resumeId, 10);
      setMatches(response.data);
    } catch (err) {
      alert('Error finding matches: ' + (err.response?.data?.detail || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleResumeChange = (e) => {
    const resumeId = e.target.value;
    setSelectedResume(resumeId);
    if (resumeId) {
      findMatches(resumeId);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 70) return '#28a745';
    if (score >= 50) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back</button>
        <h2>AI Job Matching</h2>
      </div>

      <div style={styles.card}>
        <h3>Select Resume</h3>
        <select value={selectedResume} onChange={handleResumeChange} style={styles.select}>
          <option value="">-- Select a resume --</option>
          {resumes.map((resume) => (
            <option key={resume.id} value={resume.id}>
              {resume.filename}
            </option>
          ))}
        </select>

        {loading && <p style={styles.loading}>🔍 Finding best matches...</p>}

        {!loading && matches.length > 0 && (
          <div style={styles.results}>
            <h3>Top {matches.length} Matching Jobs</h3>
            <p style={styles.info}>Jobs are ranked by AI-powered similarity score</p>

            {matches.map((match, index) => (
              <div key={match.job_id} style={styles.matchCard}>
                <div style={styles.matchHeader}>
                  <div>
                    <span style={styles.rank}>#{index + 1}</span>
                    <h4 style={styles.jobTitle}>{match.job_title}</h4>
                    <p style={styles.company}>{match.company}</p>
                  </div>
                  <div style={{ ...styles.score, backgroundColor: getScoreColor(match.match_score) }}>
                    {match.match_score.toFixed(1)}%
                  </div>
                </div>
                <p style={styles.description}>{match.description}</p>
              </div>
            ))}
          </div>
        )}

        {!loading && selectedResume && matches.length === 0 && (
          <p style={styles.noResults}>No matching jobs found. Try uploading more resumes or check back later for new job postings.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '40px' },
  header: { maxWidth: '1000px', margin: '0 auto 30px', display: 'flex', alignItems: 'center', gap: '20px' },
  backBtn: { padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  card: { maxWidth: '1000px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  select: { width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px', marginTop: '10px' },
  loading: { textAlign: 'center', fontSize: '18px', marginTop: '30px', color: '#007bff' },
  results: { marginTop: '30px' },
  info: { color: '#666', marginBottom: '20px' },
  matchCard: { backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '15px', border: '1px solid #dee2e6' },
  matchHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' },
  rank: { backgroundColor: '#007bff', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', marginRight: '10px' },
  jobTitle: { display: 'inline', fontSize: '20px', margin: 0 },
  company: { color: '#666', marginTop: '5px' },
  score: { color: 'white', padding: '10px 20px', borderRadius: '8px', fontSize: '20px', fontWeight: 'bold' },
  description: { lineHeight: '1.6', color: '#333' },
  noResults: { textAlign: 'center', marginTop: '30px', color: '#666', fontSize: '16px' }
};

export default MatchResults;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobAPI } from '../services/api';

function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', company: '', description: '', requirements: '', location: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const response = await jobAPI.list();
      setJobs(response.data);
    } catch (err) {
      console.error('Error loading jobs:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await jobAPI.create(formData);
      setFormData({ title: '', company: '', description: '', requirements: '', location: '' });
      setShowForm(false);
      loadJobs();
    } catch (err) {
      alert('Error creating job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back</button>
        <h2>Job Listings</h2>
        <button onClick={() => setShowForm(!showForm)} style={styles.addBtn}>
          {showForm ? 'Cancel' : '+ Post Job'}
        </button>
      </div>

      {showForm && (
        <div style={styles.formCard}>
          <h3>Post New Job</h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              placeholder="Job Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              style={styles.input}
            />
            <input
              type="text"
              placeholder="Company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              required
              style={styles.input}
            />
            <textarea
              placeholder="Job Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              style={styles.textarea}
            />
            <textarea
              placeholder="Requirements"
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              style={styles.textarea}
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              style={styles.input}
            />
            <button type="submit" disabled={loading} style={styles.submitBtn}>
              {loading ? 'Posting...' : 'Post Job'}
            </button>
          </form>
        </div>
      )}

      <div style={styles.jobsList}>
        {jobs.length === 0 ? (
          <p>No jobs available.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} style={styles.jobCard}>
              <h3>{job.title}</h3>
              <p style={styles.company}>{job.company}</p>
              {job.location && <p style={styles.location}>📍 {job.location}</p>}
              <p style={styles.description}>{job.description}</p>
              {job.requirements && (
                <div style={styles.requirements}>
                  <strong>Requirements:</strong>
                  <p>{job.requirements}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '40px' },
  header: { maxWidth: '1000px', margin: '0 auto 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  backBtn: { padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  addBtn: { padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  formCard: { maxWidth: '1000px', margin: '0 auto 30px', backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' },
  input: { padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' },
  textarea: { padding: '12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px', minHeight: '100px' },
  submitBtn: { padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' },
  jobsList: { maxWidth: '1000px', margin: '0 auto' },
  jobCard: { backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', marginBottom: '20px' },
  company: { color: '#666', fontSize: '16px', marginTop: '5px' },
  location: { color: '#007bff', fontSize: '14px', marginTop: '5px' },
  description: { marginTop: '15px', lineHeight: '1.6' },
  requirements: { marginTop: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '4px' }
};

export default JobListings;

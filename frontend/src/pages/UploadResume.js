import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeAPI } from '../services/api';

function UploadResume() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.name.endsWith('.pdf') || selectedFile.name.endsWith('.docx'))) {
      setFile(selectedFile);
      setError('');
    } else {
      setError('Please select a PDF or DOCX file');
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const response = await resumeAPI.upload(file);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back</button>
        <h2>Upload Resume</h2>
      </div>

      <div style={styles.card}>
        <h3>Select Resume File</h3>
        <p style={styles.info}>Supported formats: PDF, DOCX</p>

        <input
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          style={styles.fileInput}
        />

        {file && (
          <div style={styles.fileInfo}>
            <p>Selected: {file.name}</p>
            <button onClick={handleUpload} disabled={uploading} style={styles.uploadBtn}>
              {uploading ? 'Uploading...' : 'Upload & Analyze'}
            </button>
          </div>
        )}

        {error && <div style={styles.error}>{error}</div>}

        {result && (
          <div style={styles.result}>
            <h3>✓ Resume Analyzed Successfully!</h3>
            <div style={styles.resultItem}>
              <strong>Filename:</strong> {result.filename}
            </div>
            <div style={styles.resultItem}>
              <strong>Skills Detected:</strong> {result.skills || 'None detected'}
            </div>
            <div style={styles.resultItem}>
              <strong>Education:</strong> {result.education || 'None detected'}
            </div>
            <div style={styles.resultItem}>
              <strong>Experience:</strong> {result.experience || 'None detected'}
            </div>
            <button onClick={() => navigate(`/matches?resume=${result.id}`)} style={styles.matchBtn}>
              Find Matching Jobs
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '40px' },
  header: { maxWidth: '800px', margin: '0 auto 30px', display: 'flex', alignItems: 'center', gap: '20px' },
  backBtn: { padding: '8px 16px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  card: { maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  info: { color: '#666', marginBottom: '20px' },
  fileInput: { display: 'block', marginBottom: '20px', padding: '10px', width: '100%' },
  fileInfo: { marginTop: '20px' },
  uploadBtn: { padding: '12px 24px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' },
  error: { backgroundColor: '#f8d7da', color: '#721c24', padding: '10px', borderRadius: '4px', marginTop: '20px' },
  result: { marginTop: '30px', padding: '20px', backgroundColor: '#d4edda', borderRadius: '4px' },
  resultItem: { marginTop: '10px', padding: '10px', backgroundColor: 'white', borderRadius: '4px' },
  matchBtn: { marginTop: '20px', padding: '12px 24px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }
};

export default UploadResume;

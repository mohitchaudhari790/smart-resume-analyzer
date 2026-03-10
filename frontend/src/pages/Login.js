import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useRole } from '../context/RoleContext';
import Logo from '../components/Logo';
import Loader from '../components/Loader';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate();
  const { switchRole } = useRole();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Attempting login with:', email);
      const response = await authAPI.login(email, password);
      console.log('Login response:', response);
      
      if (response.data && response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('refresh_token', response.data.refresh_token);
        switchRole('user');
        console.log('Tokens saved, navigating to dashboard');
        navigate('/dashboard');
      } else {
        setError('Invalid response from server');
      }
    } catch (err) {
      console.error('Login error:', err);
      console.error('Error response:', err.response);
      const errorMsg = err.response?.data?.detail || err.message || 'Login failed. Check if backend is running on port 8080';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const styles = {
    container: { display: 'flex', minHeight: '100vh', backgroundColor: darkMode ? '#0f0f1e' : '#f9fafb' },
    leftPanel: { flex: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px' },
    brandSection: { textAlign: 'center', color: 'white' },
    brandTitle: { fontSize: '48px', fontWeight: 'bold', margin: '20px 0 10px', color: 'white' },
    brandSubtitle: { fontSize: '18px', opacity: 0.9, marginBottom: '40px' },
    features: { display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start', maxWidth: '300px', margin: '0 auto' },
    feature: { fontSize: '16px', opacity: 0.95, textAlign: 'left' },
    rightPanel: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px', backgroundColor: darkMode ? '#1a1a2e' : '#ffffff', position: 'relative' },
    card: { backgroundColor: darkMode ? '#16213e' : '#ffffff', padding: '50px', borderRadius: '16px', boxShadow: darkMode ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.1)', width: '100%', maxWidth: '450px', border: darkMode ? '1px solid #2a2a3e' : 'none' },
    subtitle: { textAlign: 'center', color: darkMode ? '#ffffff' : '#1a1a2e', fontSize: '24px', fontWeight: '600', marginBottom: '30px' },
    form: { display: 'flex', flexDirection: 'column', gap: '20px' },
    input: { padding: '14px 16px', border: `2px solid ${darkMode ? '#2a2a3e' : '#e5e7eb'}`, borderRadius: '8px', fontSize: '15px', transition: 'all 0.2s', outline: 'none', backgroundColor: darkMode ? '#0f0f1e' : '#ffffff', color: darkMode ? '#ffffff' : '#1a1a2e' },
    button: { padding: '14px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: '600', transition: 'transform 0.2s', marginTop: '10px' },
    error: { backgroundColor: '#fee2e2', color: '#991b1b', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' },
    link: { textAlign: 'center', marginTop: '24px', color: darkMode ? '#9ca3af' : '#6b7280', fontSize: '14px' },
    linkText: { color: '#667eea', textDecoration: 'none', fontWeight: '600' },
    themeToggle: { position: 'fixed', top: '20px', right: '20px', padding: '12px 20px', backgroundColor: '#667eea', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', color: 'white', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)', zIndex: 9999 }
  };

  return (
    <div style={styles.container}>
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        style={styles.themeToggle}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <div style={styles.leftPanel}>
        <div style={styles.brandSection}>
          <Logo size={80} showText={false} />
          <h1 style={styles.brandTitle}>ResumeAI</h1>
          <p style={styles.brandSubtitle}>AI-Powered Resume Analysis & Job Matching</p>
          <div style={styles.features}>
            <div style={styles.feature}>✓ Smart Resume Parsing</div>
            <div style={styles.feature}>✓ AI Job Matching</div>
            <div style={styles.feature}>✓ Skill Gap Analysis</div>
            <div style={styles.feature}>✓ ATS Score Checker</div>
          </div>
        </div>
      </div>
      
      <div style={styles.rightPanel}>
        <div style={styles.card}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <Logo size={50} showText={true} />
          </div>
          <h3 style={styles.subtitle}>Welcome Back</h3>
        
          {error && <div style={styles.error}>{error}</div>}
        
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          
            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>
        
          <p style={styles.link}>
            Don't have an account? <Link to="/register" style={styles.linkText}>Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

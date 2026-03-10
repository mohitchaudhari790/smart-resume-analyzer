import React, { useState } from 'react';
import ModernLayout from '../components/ModernLayout';
import { useTheme } from '../context/ThemeContext';

function Settings() {
  const { darkMode, toggleDarkMode, theme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    fullName: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    location: 'San Francisco, CA',
    bio: 'Full-stack developer with 5 years of experience',
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    jobAlerts: true,
    weeklyDigest: false,
    darkMode: false,
    language: 'en',
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: '30',
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'preferences', label: 'Preferences', icon: '⚙️' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
  ];

  return (
    <ModernLayout>
      <div style={styles.container}>
        <h1 style={styles.title}>Settings</h1>
        <p style={styles.subtitle}>Manage your account settings and preferences</p>

        <div style={styles.content}>
          {/* Tabs */}
          <div style={styles.sidebar}>
            {tabs.map((tab) => (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  ...styles.tab,
                  ...(activeTab === tab.id ? styles.tabActive : {}),
                }}
              >
                <span style={styles.tabIcon}>{tab.icon}</span>
                <span style={styles.tabLabel}>{tab.label}</span>
              </div>
            ))}
          </div>

          {/* Content */}
          <div style={styles.main}>
            {activeTab === 'profile' && (
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Profile Information</h2>
                
                <div style={styles.avatarSection}>
                  <div style={styles.avatar}>👤</div>
                  <div>
                    <button style={styles.uploadBtn}>Upload Photo</button>
                    <p style={styles.hint}>JPG, PNG or GIF. Max size 2MB</p>
                  </div>
                </div>

                <div style={styles.form}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Full Name</label>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Phone</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({...profile, phone: e.target.value})}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile({...profile, location: e.target.value})}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile({...profile, bio: e.target.value})}
                      style={{...styles.input, minHeight: '100px'}}
                    />
                  </div>

                  <button style={styles.saveBtn}>Save Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Preferences</h2>

                <div style={styles.preferenceGroup}>
                  <h3 style={styles.preferenceTitle}>Appearance</h3>
                  <div style={styles.preferenceItem}>
                    <div>
                      <div style={styles.preferenceLabel}>Dark Mode</div>
                      <div style={styles.preferenceDesc}>Use dark theme across the app</div>
                    </div>
                    <label style={styles.switch}>
                      <input
                        type="checkbox"
                        checked={darkMode}
                        onChange={toggleDarkMode}
                      />
                      <span style={styles.slider}></span>
                    </label>
                  </div>
                </div>

                <div style={styles.preferenceGroup}>
                  <h3 style={styles.preferenceTitle}>Language & Region</h3>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Language</label>
                    <select
                      value={preferences.language}
                      onChange={(e) => setPreferences({...preferences, language: e.target.value})}
                      style={styles.input}
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                    </select>
                  </div>
                </div>

                <div style={styles.preferenceGroup}>
                  <h3 style={styles.preferenceTitle}>Job Search</h3>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Preferred Job Type</label>
                    <select style={styles.input}>
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Contract</option>
                      <option>Freelance</option>
                    </select>
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Remote Preference</label>
                    <select style={styles.input}>
                      <option>Remote Only</option>
                      <option>Hybrid</option>
                      <option>On-site</option>
                      <option>No Preference</option>
                    </select>
                  </div>
                </div>

                <button style={styles.saveBtn}>Save Preferences</button>
              </div>
            )}

            {activeTab === 'security' && (
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Security Settings</h2>

                <div style={styles.securityCard}>
                  <div style={styles.securityIcon}>🔐</div>
                  <div style={styles.securityContent}>
                    <h3 style={styles.securityTitle}>Change Password</h3>
                    <p style={styles.securityDesc}>Update your password regularly to keep your account secure</p>
                    <button style={styles.secondaryBtn}>Change Password</button>
                  </div>
                </div>

                <div style={styles.securityCard}>
                  <div style={styles.securityIcon}>📱</div>
                  <div style={styles.securityContent}>
                    <h3 style={styles.securityTitle}>Two-Factor Authentication</h3>
                    <p style={styles.securityDesc}>Add an extra layer of security to your account</p>
                    <label style={styles.switch}>
                      <input
                        type="checkbox"
                        checked={security.twoFactorAuth}
                        onChange={(e) => setSecurity({...security, twoFactorAuth: e.target.checked})}
                      />
                      <span style={styles.slider}></span>
                    </label>
                  </div>
                </div>

                <div style={styles.securityCard}>
                  <div style={styles.securityIcon}>⏱️</div>
                  <div style={styles.securityContent}>
                    <h3 style={styles.securityTitle}>Session Timeout</h3>
                    <p style={styles.securityDesc}>Automatically log out after inactivity</p>
                    <select
                      value={security.sessionTimeout}
                      onChange={(e) => setSecurity({...security, sessionTimeout: e.target.value})}
                      style={{...styles.input, width: '200px'}}
                    >
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="never">Never</option>
                    </select>
                  </div>
                </div>

                <div style={styles.dangerZone}>
                  <h3 style={styles.dangerTitle}>Danger Zone</h3>
                  <div style={styles.dangerCard}>
                    <div>
                      <div style={styles.dangerLabel}>Delete Account</div>
                      <div style={styles.dangerDesc}>Permanently delete your account and all data</div>
                    </div>
                    <button style={styles.dangerBtn}>Delete Account</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Notification Settings</h2>

                <div style={styles.notificationGroup}>
                  <h3 style={styles.notificationTitle}>Email Notifications</h3>
                  
                  <div style={styles.notificationItem}>
                    <div>
                      <div style={styles.notificationLabel}>Job Alerts</div>
                      <div style={styles.notificationDesc}>Get notified when new jobs match your profile</div>
                    </div>
                    <label style={styles.switch}>
                      <input
                        type="checkbox"
                        checked={preferences.jobAlerts}
                        onChange={(e) => setPreferences({...preferences, jobAlerts: e.target.checked})}
                      />
                      <span style={styles.slider}></span>
                    </label>
                  </div>

                  <div style={styles.notificationItem}>
                    <div>
                      <div style={styles.notificationLabel}>Application Updates</div>
                      <div style={styles.notificationDesc}>Status changes on your applications</div>
                    </div>
                    <label style={styles.switch}>
                      <input type="checkbox" checked={true} />
                      <span style={styles.slider}></span>
                    </label>
                  </div>

                  <div style={styles.notificationItem}>
                    <div>
                      <div style={styles.notificationLabel}>Weekly Digest</div>
                      <div style={styles.notificationDesc}>Summary of your activity and recommendations</div>
                    </div>
                    <label style={styles.switch}>
                      <input
                        type="checkbox"
                        checked={preferences.weeklyDigest}
                        onChange={(e) => setPreferences({...preferences, weeklyDigest: e.target.checked})}
                      />
                      <span style={styles.slider}></span>
                    </label>
                  </div>
                </div>

                <button style={styles.saveBtn}>Save Notification Settings</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </ModernLayout>
  );
}

const styles = {
  container: {
    padding: '0',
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
    marginBottom: '30px',
  },
  content: {
    display: 'flex',
    gap: '30px',
  },
  sidebar: {
    width: '250px',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    height: 'fit-content',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '15px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  tabActive: {
    backgroundColor: '#667eea',
    color: 'white',
  },
  tabIcon: {
    fontSize: '20px',
  },
  tabLabel: {
    fontSize: '15px',
    fontWeight: '500',
  },
  main: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  section: {
    maxWidth: '700px',
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '25px',
  },
  avatarSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: '#667eea',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '40px',
  },
  uploadBtn: {
    padding: '10px 20px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  hint: {
    fontSize: '12px',
    color: '#666',
    marginTop: '8px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
  },
  input: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
  },
  saveBtn: {
    padding: '12px 24px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    marginTop: '10px',
    width: 'fit-content',
  },
  preferenceGroup: {
    marginBottom: '30px',
  },
  preferenceTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '15px',
  },
  preferenceItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    marginBottom: '10px',
  },
  preferenceLabel: {
    fontSize: '15px',
    fontWeight: '500',
    color: '#333',
  },
  preferenceDesc: {
    fontSize: '13px',
    color: '#666',
    marginTop: '4px',
  },
  switch: {
    position: 'relative',
    display: 'inline-block',
    width: '50px',
    height: '26px',
  },
  slider: {
    position: 'absolute',
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ccc',
    transition: '0.4s',
    borderRadius: '26px',
  },
  securityCard: {
    display: 'flex',
    gap: '20px',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  securityIcon: {
    fontSize: '40px',
  },
  securityContent: {
    flex: 1,
  },
  securityTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '8px',
  },
  securityDesc: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '15px',
  },
  secondaryBtn: {
    padding: '10px 20px',
    backgroundColor: 'white',
    color: '#667eea',
    border: '2px solid #667eea',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  dangerZone: {
    marginTop: '40px',
    padding: '20px',
    border: '2px solid #ff4444',
    borderRadius: '12px',
  },
  dangerTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#ff4444',
    marginBottom: '15px',
  },
  dangerCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dangerLabel: {
    fontSize: '15px',
    fontWeight: '500',
    color: '#333',
  },
  dangerDesc: {
    fontSize: '13px',
    color: '#666',
    marginTop: '4px',
  },
  dangerBtn: {
    padding: '10px 20px',
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  notificationGroup: {
    marginBottom: '30px',
  },
  notificationTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '15px',
  },
  notificationItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    marginBottom: '10px',
  },
  notificationLabel: {
    fontSize: '15px',
    fontWeight: '500',
    color: '#333',
  },
  notificationDesc: {
    fontSize: '13px',
    color: '#666',
    marginTop: '4px',
  },
};

export default Settings;

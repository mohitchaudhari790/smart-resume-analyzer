import React, { useState, useEffect } from 'react';
import ModernLayout from '../components/ModernLayout';

function Analytics() {
  const [stats, setStats] = useState({
    totalResumes: 12,
    totalApplications: 45,
    interviewsScheduled: 8,
    offersReceived: 3,
    avgMatchScore: 78,
    topSkills: ['Python', 'JavaScript', 'React', 'SQL', 'AWS'],
    applicationsByMonth: [5, 8, 12, 15, 18, 22],
    matchScoreDistribution: [2, 5, 15, 25, 30, 23],
  });

  const [timeRange, setTimeRange] = useState('6months');

  return (
    <ModernLayout>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Analytics Dashboard</h1>
            <p style={styles.subtitle}>Track your job search performance</p>
          </div>
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} style={styles.select}>
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>
        </div>

        {/* Key Metrics */}
        <div style={styles.metricsGrid}>
          <div style={{...styles.metricCard, borderLeft: '4px solid #667eea'}}>
            <div style={styles.metricIcon}>📄</div>
            <div>
              <div style={styles.metricValue}>{stats.totalResumes}</div>
              <div style={styles.metricLabel}>Total Resumes</div>
              <div style={styles.metricChange}>+2 this month</div>
            </div>
          </div>

          <div style={{...styles.metricCard, borderLeft: '4px solid #f093fb'}}>
            <div style={styles.metricIcon}>📤</div>
            <div>
              <div style={styles.metricValue}>{stats.totalApplications}</div>
              <div style={styles.metricLabel}>Applications Sent</div>
              <div style={styles.metricChange}>+12 this month</div>
            </div>
          </div>

          <div style={{...styles.metricCard, borderLeft: '4px solid #4facfe'}}>
            <div style={styles.metricIcon}>📅</div>
            <div>
              <div style={styles.metricValue}>{stats.interviewsScheduled}</div>
              <div style={styles.metricLabel}>Interviews Scheduled</div>
              <div style={styles.metricChange}>+3 this month</div>
            </div>
          </div>

          <div style={{...styles.metricCard, borderLeft: '4px solid #43e97b'}}>
            <div style={styles.metricIcon}>🎉</div>
            <div>
              <div style={styles.metricValue}>{stats.offersReceived}</div>
              <div style={styles.metricLabel}>Offers Received</div>
              <div style={styles.metricChange}>+1 this month</div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div style={styles.chartsGrid}>
          {/* Applications Over Time */}
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Applications Over Time</h3>
            <div style={styles.chart}>
              <div style={styles.barChart}>
                {stats.applicationsByMonth.map((value, index) => (
                  <div key={index} style={styles.barContainer}>
                    <div style={{...styles.bar, height: `${(value / 25) * 100}%`}}></div>
                    <div style={styles.barLabel}>M{index + 1}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Match Score Distribution */}
          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Match Score Distribution</h3>
            <div style={styles.chart}>
              <div style={styles.barChart}>
                {stats.matchScoreDistribution.map((value, index) => (
                  <div key={index} style={styles.barContainer}>
                    <div style={{...styles.bar, height: `${(value / 30) * 100}%`, backgroundColor: '#f093fb'}}></div>
                    <div style={styles.barLabel}>{(index + 1) * 10}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top Skills & Insights */}
        <div style={styles.insightsGrid}>
          {/* Top Skills */}
          <div style={styles.insightCard}>
            <h3 style={styles.insightTitle}>🏆 Top Skills</h3>
            <div style={styles.skillsList}>
              {stats.topSkills.map((skill, index) => (
                <div key={index} style={styles.skillItem}>
                  <span style={styles.skillRank}>#{index + 1}</span>
                  <span style={styles.skillName}>{skill}</span>
                  <div style={styles.skillBar}>
                    <div style={{...styles.skillProgress, width: `${100 - index * 15}%`}}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Success Rate */}
          <div style={styles.insightCard}>
            <h3 style={styles.insightTitle}>📊 Success Metrics</h3>
            <div style={styles.successMetrics}>
              <div style={styles.successItem}>
                <div style={styles.successLabel}>Application → Interview</div>
                <div style={styles.successBar}>
                  <div style={{...styles.successProgress, width: '18%', backgroundColor: '#667eea'}}></div>
                </div>
                <div style={styles.successValue}>18%</div>
              </div>
              <div style={styles.successItem}>
                <div style={styles.successLabel}>Interview → Offer</div>
                <div style={styles.successBar}>
                  <div style={{...styles.successProgress, width: '38%', backgroundColor: '#43e97b'}}></div>
                </div>
                <div style={styles.successValue}>38%</div>
              </div>
              <div style={styles.successItem}>
                <div style={styles.successLabel}>Overall Success Rate</div>
                <div style={styles.successBar}>
                  <div style={{...styles.successProgress, width: '7%', backgroundColor: '#f093fb'}}></div>
                </div>
                <div style={styles.successValue}>7%</div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div style={styles.insightCard}>
            <h3 style={styles.insightTitle}>💡 AI Recommendations</h3>
            <div style={styles.recommendations}>
              <div style={styles.recommendation}>
                <span style={styles.recommendIcon}>🎯</span>
                <div>
                  <div style={styles.recommendTitle}>Improve Resume Score</div>
                  <div style={styles.recommendDesc}>Add more quantifiable achievements</div>
                </div>
              </div>
              <div style={styles.recommendation}>
                <span style={styles.recommendIcon}>📈</span>
                <div>
                  <div style={styles.recommendTitle}>Learn New Skills</div>
                  <div style={styles.recommendDesc}>Docker and Kubernetes are trending</div>
                </div>
              </div>
              <div style={styles.recommendation}>
                <span style={styles.recommendIcon}>💼</span>
                <div>
                  <div style={styles.recommendTitle}>Apply More</div>
                  <div style={styles.recommendDesc}>Target 15-20 applications per week</div>
                </div>
              </div>
            </div>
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  select: {
    padding: '10px 20px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '14px',
    cursor: 'pointer',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  metricCard: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  metricIcon: {
    fontSize: '48px',
  },
  metricValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  metricLabel: {
    fontSize: '14px',
    color: '#666',
    marginTop: '5px',
  },
  metricChange: {
    fontSize: '12px',
    color: '#43e97b',
    marginTop: '5px',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  chartCard: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  chartTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '20px',
  },
  chart: {
    height: '250px',
  },
  barChart: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: '100%',
    gap: '10px',
  },
  barContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    height: '100%',
  },
  bar: {
    width: '100%',
    backgroundColor: '#667eea',
    borderRadius: '4px 4px 0 0',
    transition: 'height 0.3s ease',
  },
  barLabel: {
    fontSize: '12px',
    color: '#666',
    marginTop: '8px',
  },
  insightsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '20px',
  },
  insightCard: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  insightTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '20px',
  },
  skillsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  skillItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  skillRank: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#667eea',
    minWidth: '30px',
  },
  skillName: {
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '100px',
  },
  skillBar: {
    flex: 1,
    height: '8px',
    backgroundColor: '#f0f0f0',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  skillProgress: {
    height: '100%',
    backgroundColor: '#667eea',
    borderRadius: '4px',
  },
  successMetrics: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  successItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  successLabel: {
    fontSize: '14px',
    color: '#666',
  },
  successBar: {
    height: '12px',
    backgroundColor: '#f0f0f0',
    borderRadius: '6px',
    overflow: 'hidden',
  },
  successProgress: {
    height: '100%',
    borderRadius: '6px',
  },
  successValue: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  recommendations: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  recommendation: {
    display: 'flex',
    gap: '15px',
    padding: '15px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  },
  recommendIcon: {
    fontSize: '24px',
  },
  recommendTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '5px',
  },
  recommendDesc: {
    fontSize: '13px',
    color: '#666',
  },
};

export default Analytics;

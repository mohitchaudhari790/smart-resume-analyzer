# Production Deployment Checklist

## Pre-Deployment Checklist

### Security
- [ ] Change SECRET_KEY to a strong random value
  ```bash
  openssl rand -hex 32
  ```
- [ ] Update database password
- [ ] Configure CORS with production domain
- [ ] Enable HTTPS/SSL certificates
- [ ] Set secure cookie flags
- [ ] Implement rate limiting
- [ ] Add API key authentication (optional)
- [ ] Enable SQL query logging (for monitoring)
- [ ] Set up firewall rules
- [ ] Disable debug mode

### Environment Configuration
- [ ] Create production .env file
- [ ] Set DATABASE_URL to production database
- [ ] Configure SECRET_KEY
- [ ] Set proper token expiration times
- [ ] Update REACT_APP_API_URL to production URL
- [ ] Configure email settings (if applicable)
- [ ] Set up logging configuration
- [ ] Configure file upload limits
- [ ] Set max request size

### Database
- [ ] Create production database
- [ ] Run migrations
- [ ] Set up database backups
- [ ] Configure connection pooling
- [ ] Add database indexes
- [ ] Set up read replicas (optional)
- [ ] Configure database monitoring
- [ ] Test database connection
- [ ] Set up automated backups

### Backend
- [ ] Install all dependencies
- [ ] Download spaCy model
- [ ] Test all API endpoints
- [ ] Configure logging
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure file storage (S3, etc.)
- [ ] Test file upload functionality
- [ ] Verify JWT token generation
- [ ] Test password hashing
- [ ] Run security audit

### Frontend
- [ ] Build production bundle
- [ ] Optimize images and assets
- [ ] Configure CDN (optional)
- [ ] Test all pages
- [ ] Verify API integration
- [ ] Test authentication flow
- [ ] Check responsive design
- [ ] Test file upload UI
- [ ] Verify error handling
- [ ] Test on multiple browsers

### Docker
- [ ] Build Docker images
- [ ] Test docker-compose setup
- [ ] Configure volume mounts
- [ ] Set up health checks
- [ ] Configure restart policies
- [ ] Test container networking
- [ ] Optimize image sizes
- [ ] Set resource limits

### Testing
- [ ] Run backend unit tests
- [ ] Run integration tests
- [ ] Test authentication flow
- [ ] Test file upload
- [ ] Test AI matching
- [ ] Load testing
- [ ] Security testing
- [ ] Cross-browser testing
- [ ] Mobile responsiveness testing

## Deployment Steps

### 1. Server Setup
```bash
# Update system
sudo apt-get update && sudo apt-get upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Install Git
sudo apt-get install git -y
```

### 2. Clone Repository
```bash
git clone <your-repository-url>
cd ai-ml-mini-project
```

### 3. Configure Environment
```bash
# Backend
cd backend
cp .env.example .env
nano .env  # Edit with production values

# Frontend
cd ../frontend
echo "REACT_APP_API_URL=https://api.yourdomain.com" > .env
```

### 4. Build and Deploy
```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# Check logs
docker-compose logs -f
```

### 5. Database Setup
```bash
# Run migrations (if needed)
docker-compose exec backend python -c "from app.core.database import engine, Base; from app.models.models import *; Base.metadata.create_all(bind=engine)"

# Seed sample data (optional)
docker-compose exec backend python seed_data.py
```

### 6. SSL/HTTPS Setup
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

### 7. Nginx Configuration (if not using Docker)
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Post-Deployment Checklist

### Verification
- [ ] Access frontend URL
- [ ] Test user registration
- [ ] Test user login
- [ ] Upload test resume
- [ ] Create test job
- [ ] Test job matching
- [ ] Verify email notifications (if configured)
- [ ] Check error logging
- [ ] Test API endpoints
- [ ] Verify database connections

### Monitoring Setup
- [ ] Set up application monitoring
- [ ] Configure error tracking
- [ ] Set up uptime monitoring
- [ ] Configure log aggregation
- [ ] Set up performance monitoring
- [ ] Configure alerts
- [ ] Set up database monitoring
- [ ] Monitor disk space
- [ ] Monitor memory usage
- [ ] Monitor CPU usage

### Backup Configuration
- [ ] Set up automated database backups
- [ ] Test backup restoration
- [ ] Configure file storage backups
- [ ] Set up backup retention policy
- [ ] Document backup procedures
- [ ] Test disaster recovery plan

### Documentation
- [ ] Update README with production URLs
- [ ] Document deployment process
- [ ] Create runbook for common issues
- [ ] Document backup/restore procedures
- [ ] Create user guide
- [ ] Document API changes
- [ ] Update architecture diagrams

### Performance Optimization
- [ ] Enable gzip compression
- [ ] Configure caching headers
- [ ] Optimize database queries
- [ ] Add database indexes
- [ ] Configure CDN (if applicable)
- [ ] Optimize images
- [ ] Enable lazy loading
- [ ] Minify CSS/JS

### Security Hardening
- [ ] Run security audit
- [ ] Configure firewall
- [ ] Set up fail2ban
- [ ] Disable unnecessary services
- [ ] Configure SSH key authentication
- [ ] Disable root login
- [ ] Set up intrusion detection
- [ ] Configure security headers
- [ ] Enable HSTS
- [ ] Configure CSP headers

## Maintenance Checklist

### Daily
- [ ] Check application logs
- [ ] Monitor error rates
- [ ] Check system resources
- [ ] Verify backups completed

### Weekly
- [ ] Review security logs
- [ ] Check disk space
- [ ] Review performance metrics
- [ ] Update dependencies (if needed)

### Monthly
- [ ] Security updates
- [ ] Database optimization
- [ ] Review and rotate logs
- [ ] Test backup restoration
- [ ] Review access logs
- [ ] Update documentation

### Quarterly
- [ ] Security audit
- [ ] Performance review
- [ ] Capacity planning
- [ ] Disaster recovery test
- [ ] Update SSL certificates (if needed)

## Rollback Plan

### If Deployment Fails
```bash
# Stop new containers
docker-compose down

# Restore previous version
git checkout <previous-commit>

# Rebuild and restart
docker-compose build
docker-compose up -d

# Restore database (if needed)
docker-compose exec -T db psql -U postgres resume_analyzer < backup.sql
```

### Database Rollback
```bash
# Create backup before deployment
docker-compose exec db pg_dump -U postgres resume_analyzer > pre-deploy-backup.sql

# If rollback needed
docker-compose exec -T db psql -U postgres resume_analyzer < pre-deploy-backup.sql
```

## Troubleshooting

### Common Issues

#### Container Won't Start
```bash
# Check logs
docker-compose logs <service-name>

# Check container status
docker-compose ps

# Restart service
docker-compose restart <service-name>
```

#### Database Connection Error
```bash
# Check database is running
docker-compose ps db

# Check database logs
docker-compose logs db

# Test connection
docker-compose exec backend python -c "from app.core.database import engine; engine.connect()"
```

#### High Memory Usage
```bash
# Check resource usage
docker stats

# Restart services
docker-compose restart

# Clear unused resources
docker system prune -a
```

## Support Contacts

- **Technical Lead**: [email]
- **DevOps**: [email]
- **Database Admin**: [email]
- **Security Team**: [email]

## Emergency Procedures

### Service Down
1. Check logs: `docker-compose logs -f`
2. Restart services: `docker-compose restart`
3. If persists, rollback to previous version
4. Notify team
5. Investigate root cause

### Database Issues
1. Check database logs
2. Verify connections
3. Check disk space
4. Restore from backup if needed
5. Contact database admin

### Security Incident
1. Isolate affected systems
2. Preserve logs
3. Notify security team
4. Follow incident response plan
5. Document incident

## Success Criteria

- [ ] All services running without errors
- [ ] API response time < 200ms
- [ ] Database queries optimized
- [ ] Zero critical security vulnerabilities
- [ ] Uptime > 99.9%
- [ ] Automated backups working
- [ ] Monitoring and alerts configured
- [ ] Documentation complete
- [ ] Team trained on deployment process

---

**Deployment Date**: _______________
**Deployed By**: _______________
**Version**: _______________
**Sign-off**: _______________

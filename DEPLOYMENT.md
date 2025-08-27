# Production Deployment Checklist

## Before Deployment

### 1. Environment Variables ✅
- [ ] `NODE_ENV=production`
- [ ] `PORT` (usually auto-set by platform)
- [ ] `MONGO_URI` (production database)
- [ ] `SESSION_SECRET` (strong, unique secret)
- [ ] `CLOUDINARY_CLOUD_NAME`
- [ ] `CLOUDINARY_API_KEY`
- [ ] `CLOUDINARY_API_SECRET`
- [ ] `GEMINI_API_KEY`
- [ ] `ALLOWED_ORIGINS` (your frontend URLs)
- [ ] `LOG_LEVEL=info`

### 2. Database Setup ✅
- [ ] MongoDB Atlas cluster configured
- [ ] Database connection string updated
- [ ] Network access configured (0.0.0.0/0 or specific IPs)
- [ ] Database user with appropriate permissions

### 3. Security ✅
- [ ] Strong session secret configured
- [ ] CORS origins limited to your frontend domains
- [ ] Rate limiting enabled
- [ ] Helmet security headers enabled
- [ ] Input validation implemented

### 4. Code Quality ✅
- [ ] All dependencies updated
- [ ] No security vulnerabilities
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Health checks working

## Platform-Specific Deployment

### Render
1. Connect GitHub repository
2. Choose "Web Service"
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables
6. Deploy

### Railway
1. Connect GitHub repository
2. Add environment variables
3. Deploy (auto-detects Node.js)

### Heroku
```bash
heroku create your-app-name
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=your_mongo_uri
# Add other environment variables
git push heroku main
```

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`
3. Configure environment variables in dashboard

## Post-Deployment Verification

### 1. Health Checks
- [ ] `GET /health` returns 200
- [ ] `GET /ready` returns 200
- [ ] `GET /live` returns 200

### 2. API Endpoints
- [ ] Authentication endpoints working
- [ ] CRUD operations functional
- [ ] File uploads working (if applicable)
- [ ] Error responses properly formatted

### 3. Performance
- [ ] Response times acceptable
- [ ] Database connections stable
- [ ] Memory usage within limits
- [ ] No memory leaks

### 4. Monitoring
- [ ] Logs are being generated
- [ ] Error tracking working
- [ ] Health checks responding
- [ ] Database metrics normal

## Troubleshooting Common Issues

### Connection Issues
- Check environment variables
- Verify database connection string
- Ensure network access configured

### Authentication Issues
- Verify JWT secrets
- Check CORS configuration
- Validate session configuration

### Performance Issues
- Monitor database queries
- Check memory usage
- Review rate limiting settings

## Maintenance

### Regular Tasks
- [ ] Monitor logs for errors
- [ ] Update dependencies monthly
- [ ] Review security alerts
- [ ] Backup database regularly
- [ ] Monitor performance metrics

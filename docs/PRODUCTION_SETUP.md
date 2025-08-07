# Production Setup Guide

## 🗄️ Neon PostgreSQL Database Setup

### Database Details
- **Project ID**: `fragrant-unit-79634545`
- **Database**: `neondb`
- **Branch**: `main` (ID: `br-round-hall-aenaf5gd`)
- **Region**: AWS US East 2

### Connection String
```
postgresql://neondb_owner:npg_DJZ2lOSwt7Pj@ep-rapid-rain-aenaf5gd-pooler.c-2.us-east-2.aws.neon.tech/neondb?channel_binding=require&sslmode=require
```

### Database Schema Status
✅ **All tables created successfully:**
- `users` - User accounts and roles
- `applications` - Visa applications
- `documents` - Uploaded documents
- `payments` - Payment records
- `messages` - Communication messages
- `notes` - Internal notes
- `system_configs` - System configuration
- `visa_types` - Visa type definitions

### Seeded Data
✅ **Initial data inserted:**
- **Users**: 3 (Admin, Agent, Applicant)
- **Visa Types**: 5 (Tourist, Business, Student, Work, Family)
- **Sample Applications**: 2
- **System Configs**: 5

## 🔧 Environment Variables Setup

Create a `.env.production` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://neondb_owner:npg_DJZ2lOSwt7Pj@ep-rapid-rain-aenaf5gd-pooler.c-2.us-east-2.aws.neon.tech/neondb?channel_binding=require&sslmode=require"

# Authentication
JWT_SECRET="your-production-jwt-secret-key-change-this-in-production"
NEXTAUTH_SECRET="your-production-nextauth-secret-change-this-in-production"
NEXTAUTH_URL="https://your-domain.com"

# Stripe (Production Keys)
STRIPE_SECRET_KEY="your-production-stripe-secret-key"
STRIPE_PUBLISHABLE_KEY="your-production-stripe-publishable-key"
STRIPE_WEBHOOK_SECRET="your-production-stripe-webhook-secret"

# OpenAI (Production Key)
OPENAI_API_KEY="your-production-openai-api-key"

# Application Settings
NODE_ENV="production"
NEXT_PUBLIC_APP_URL="https://your-domain.com"

# Monitoring
NEXT_PUBLIC_MONITORING_ENABLED="true"

# Security
CORS_ORIGIN="https://your-domain.com"
RATE_LIMIT_MAX="100"
RATE_LIMIT_WINDOW_MS="900000"

# File Upload
MAX_FILE_SIZE="10485760"
ALLOWED_FILE_TYPES="pdf,jpg,jpeg,png,doc,docx"

# Email (if using email service)
SMTP_HOST="your-smtp-host"
SMTP_PORT="587"
SMTP_USER="your-smtp-user"
SMTP_PASS="your-smtp-password"

# Analytics
NEXT_PUBLIC_GA_ID="your-google-analytics-id"
NEXT_PUBLIC_MIXPANEL_TOKEN="your-mixpanel-token"
```

## 🚀 Deployment Steps

### 1. Update Environment Variables
- Replace placeholder values with actual production credentials
- Update domain URLs to your actual domain
- Set secure JWT and NextAuth secrets

### 2. Deploy to Production
```bash
# Deploy to Vercel
npm run deploy:production

# Or manually
vercel --prod
```

### 3. Verify Deployment
```bash
# Check health endpoint
curl https://your-domain.com/api/health

# Check monitoring endpoint
curl https://your-domain.com/api/monitoring
```

### 4. Test Database Connection
```bash
# Test database connectivity
npm run monitoring:health
```

## 🔐 Security Checklist

- [ ] Update JWT_SECRET with a strong random string
- [ ] Update NEXTAUTH_SECRET with a strong random string
- [ ] Configure CORS_ORIGIN to your domain
- [ ] Set up Stripe production keys
- [ ] Configure OpenAI production API key
- [ ] Set up email service credentials
- [ ] Configure analytics tracking

## 📊 Monitoring Setup

### Health Check Endpoints
- `/api/health` - Basic health check
- `/api/monitoring?type=health` - Detailed health status
- `/api/monitoring?type=performance` - Performance metrics
- `/api/monitoring?type=errors` - Error logs

### Database Monitoring
- Monitor connection pool usage
- Track query performance
- Set up alerts for high CPU usage
- Monitor storage growth

## 🔄 Database Management

### Backup Strategy
- Neon provides automatic backups
- Consider additional manual backups for critical data
- Test restore procedures regularly

### Migration Management
```bash
# Run migrations in production
npm run db:migrate

# Generate new migration
npm run db:generate

# Reset database (development only)
npm run db:reset
```

### Seeding Production Data
```bash
# Seed production database
npm run db:seed
```

## 📈 Performance Optimization

### Database Optimization
- Monitor slow queries
- Add indexes for frequently queried columns
- Optimize connection pooling
- Consider read replicas for high traffic

### Application Optimization
- Enable caching strategies
- Optimize bundle size
- Implement CDN for static assets
- Monitor Core Web Vitals

## 🆘 Support & Troubleshooting

### Common Issues
1. **Database Connection**: Verify DATABASE_URL is correct
2. **Authentication**: Check JWT and NextAuth secrets
3. **File Uploads**: Verify file size and type limits
4. **Payments**: Test Stripe integration in production

### Monitoring Tools
- Vercel Analytics
- Neon Database Monitoring
- Custom monitoring endpoints
- Error tracking services

---

**Status**: ✅ Production database ready
**Next Steps**: Configure environment variables and deploy to production 
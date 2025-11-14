# 🚀 Deployment Guide

Complete deployment instructions for the Social Branding Pipeline.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development](#local-development)
3. [OrbStack Kubernetes (Local)](#orbstack-kubernetes-local)
4. [Vercel (Production)](#vercel-production)
5. [Google Cloud GKE](#google-cloud-gke)
6. [Environment Variables](#environment-variables)
7. [Database Setup](#database-setup)
8. [Platform API Setup](#platform-api-setup)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Accounts
- [ ] Supabase account
- [ ] OpenAI API key
- [ ] Twitter Developer Account
- [ ] LinkedIn Developer Account
- [ ] Google Cloud Account (for YouTube API)
- [ ] Meta Developer Account (for Instagram)
- [ ] TikTok Developer Account
- [ ] Vercel account (for production)

### Required Software
- Node.js 20+
- npm 10+
- Docker
- OrbStack (for local Kubernetes)
- kubectl
- git

---

## Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual credentials.

### 3. Run Development Server

```bash
npm run dev
```

App will be available at `http://localhost:3000`

### Using Docker Compose

```bash
docker-compose up
```

This will:
- Build the development image
- Mount your code for hot-reload
- Expose port 3000

---

## OrbStack Kubernetes (Local)

Perfect for testing Kubernetes deployment locally on macOS.

### Step 1: Install OrbStack

Download from [orbstack.dev](https://orbstack.dev)

### Step 2: Enable Kubernetes

```bash
orb start k8s
```

Verify:
```bash
kubectl cluster-info
kubectl get nodes
```

### Step 3: Build Docker Image

```bash
docker build -t social-branding-pipeline:latest .
```

OrbStack automatically shares Docker images with Kubernetes.

### Step 4: Create Secrets

```bash
# Copy the example
cp k8s/secrets.example.yaml k8s/secrets.yaml

# Edit with your real credentials
nano k8s/secrets.yaml

# Apply to cluster
kubectl apply -f k8s/secrets.yaml
```

### Step 5: Deploy Application

```bash
# Create namespace
kubectl apply -f k8s/namespace.yaml

# Create config map
kubectl apply -f k8s/configmap.yaml

# Deploy application
kubectl apply -f k8s/deployment.yaml
```

### Step 6: Verify Deployment

```bash
# Check pods
kubectl get pods -n social-branding

# Check services
kubectl get svc -n social-branding

# View logs
kubectl logs -n social-branding -l app=social-branding-pipeline
```

### Step 7: Access Application

OrbStack provides direct access to services:

```bash
# Option 1: Port forward
kubectl port-forward -n social-branding svc/social-branding-pipeline-service 3000:80

# Option 2: Get LoadBalancer IP
kubectl get svc -n social-branding
# Access via the EXTERNAL-IP shown
```

Visit `http://localhost:3000`

### Updating the Deployment

```bash
# Rebuild image
docker build -t social-branding-pipeline:latest .

# Restart deployment
kubectl rollout restart deployment/social-branding-pipeline -n social-branding

# Watch rollout
kubectl rollout status deployment/social-branding-pipeline -n social-branding
```

---

## Vercel (Production)

### Step 1: Connect GitHub Repository

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository

### Step 2: Configure Build Settings

**Framework Preset:** Next.js

**Build Command:** `npm run build`

**Output Directory:** `.next`

**Install Command:** `npm install`

### Step 3: Configure Environment Variables

Add all variables from `.env.example` in Vercel dashboard:

1. Go to Project Settings → Environment Variables
2. Add each variable:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `OPENAI_API_KEY`
   - `TWITTER_CLIENT_ID`
   - `TWITTER_CLIENT_SECRET`
   - ... (all from .env.example)

### Step 4: Deploy

```bash
# Option 1: Deploy via Git push
git push origin main

# Option 2: Deploy via Vercel CLI
npm i -g vercel
vercel --prod
```

### Step 5: Configure Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed

### Step 6: Enable Edge Functions (Optional)

For better performance with global audience.

---

## Google Cloud GKE

For production Kubernetes deployment.

### Step 1: Set Up GCP Project

```bash
# Install gcloud CLI
# https://cloud.google.com/sdk/docs/install

# Login
gcloud auth login

# Create project
gcloud projects create social-branding-prod

# Set project
gcloud config set project social-branding-prod

# Enable required APIs
gcloud services enable container.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

### Step 2: Create GKE Cluster

```bash
gcloud container clusters create social-branding-cluster \
  --zone us-central1-a \
  --num-nodes 3 \
  --machine-type n1-standard-2 \
  --enable-autoscaling \
  --min-nodes 2 \
  --max-nodes 10
```

### Step 3: Connect to Cluster

```bash
gcloud container clusters get-credentials social-branding-cluster \
  --zone us-central1-a
```

### Step 4: Build and Push Docker Image

```bash
# Build for production
docker build -t gcr.io/social-branding-prod/social-branding-pipeline:latest .

# Push to Google Container Registry
docker push gcr.io/social-branding-prod/social-branding-pipeline:latest
```

### Step 5: Update Kubernetes Manifests

Edit `k8s/deployment.yaml`:

```yaml
spec:
  template:
    spec:
      containers:
      - name: app
        image: gcr.io/social-branding-prod/social-branding-pipeline:latest
```

### Step 6: Deploy to GKE

```bash
# Create secrets
kubectl create secret generic app-secrets --from-env-file=.env.production

# Deploy
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/ingress.yaml
```

### Step 7: Set Up Ingress with SSL

```bash
# Install cert-manager
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml

# Create ClusterIssuer for Let's Encrypt
kubectl apply -f k8s/cluster-issuer.yaml
```

---

## Environment Variables

### Required Variables

**Supabase:**
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (secret)

**AI:**
- `OPENAI_API_KEY` - OpenAI API key

**Twitter/X:**
- `TWITTER_CLIENT_ID` - OAuth 2.0 client ID
- `TWITTER_CLIENT_SECRET` - OAuth 2.0 client secret

**LinkedIn:**
- `LINKEDIN_CLIENT_ID` - OAuth client ID
- `LINKEDIN_CLIENT_SECRET` - OAuth client secret

**YouTube:**
- `YOUTUBE_CLIENT_ID` - Google OAuth client ID
- `YOUTUBE_CLIENT_SECRET` - Google OAuth client secret
- `GOOGLE_CLOUD_PROJECT_ID` - GCP project ID

**Instagram:**
- `INSTAGRAM_APP_ID` - Facebook/Meta app ID
- `INSTAGRAM_APP_SECRET` - App secret

**TikTok:**
- `TIKTOK_CLIENT_KEY` - Client key
- `TIKTOK_CLIENT_SECRET` - Client secret

### Optional Variables

- `GOOGLE_VERTEX_AI_PROJECT` - For Vertex AI instead of OpenAI
- `ENCRYPTION_KEY` - For encrypting OAuth tokens

---

## Database Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Note your project URL and keys

### 2. Run Database Schema

1. Open Supabase SQL Editor
2. Copy contents of `supabase/schema.sql`
3. Execute

### 3. Seed Initial Data

1. Get your user ID (sign up first via the app)
2. Edit `supabase/seed.sql`
3. Replace `YOUR_USER_ID_HERE` with your actual user ID
4. Execute in SQL Editor

### 4. Verify Tables

Check that these tables exist:
- `social_accounts`
- `posts`
- `platform_posts`
- `content_templates`
- `brand_voice`
- `content_calendar`
- `thread_templates`
- `video_scripts`
- `analytics`

---

## Platform API Setup

### Twitter/X API

1. Go to [developer.twitter.com](https://developer.twitter.com)
2. Create a new app
3. Enable OAuth 2.0
4. Add callback URL: `https://your-domain.com/api/auth/callback/twitter`
5. Request elevated access for posting
6. Copy Client ID and Client Secret

### LinkedIn API

1. Go to [developers.linkedin.com](https://developers.linkedin.com)
2. Create a new app
3. Add redirect URLs
4. Request access to:
   - `r_liteprofile`
   - `w_member_social`
5. Copy Client ID and Client Secret

### YouTube API

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create new project or select existing
3. Enable YouTube Data API v3
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs
6. Copy Client ID and Client Secret

### Instagram API

1. Go to [developers.facebook.com](https://developers.facebook.com)
2. Create a new app
3. Add Instagram Graph API
4. Configure Instagram Basic Display or Business
5. Add OAuth redirect URIs
6. Copy App ID and App Secret

### TikTok API

1. Go to [developers.tiktok.com](https://developers.tiktok.com)
2. Register as a developer
3. Create a new app
4. Request access to Content Posting API
5. Configure redirect URIs
6. Copy Client Key and Client Secret

---

## Troubleshooting

### Build Failures

**Issue:** `Module not found` errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Kubernetes Pod Crashes

**Issue:** Pods in `CrashLoopBackOff`

```bash
# Check logs
kubectl logs -n social-branding <pod-name>

# Check events
kubectl describe pod -n social-branding <pod-name>

# Common fixes:
# 1. Verify all secrets are created
kubectl get secrets -n social-branding

# 2. Check environment variables
kubectl exec -n social-branding <pod-name> -- env
```

### Database Connection Issues

**Issue:** Cannot connect to Supabase

1. Verify URL and keys in environment variables
2. Check Supabase project is active
3. Verify RLS policies allow access
4. Check network connectivity

### OAuth Callback Errors

**Issue:** OAuth redirect fails

1. Verify callback URLs match exactly in platform settings
2. Check that URLs are HTTPS in production
3. Ensure environment variables are set correctly
4. Clear browser cookies and try again

### Port Conflicts

**Issue:** Port 3000 already in use

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

---

## Health Checks

### Check Application Health

```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2025-01-15T10:30:00.000Z",
  "service": "social-branding-pipeline"
}
```

### Check Database Connection

```bash
# In Next.js app
# Navigate to /api/health/db
```

### Check OAuth Connections

```bash
# In dashboard
# Navigate to Settings → Connected Accounts
# All platforms should show "Connected" status
```

---

## Backup and Recovery

### Database Backup

Supabase provides automatic backups. To create manual backup:

1. Go to Supabase Dashboard
2. Database → Backups
3. Click "Create backup"

### Application Backup

```bash
# Backup Kubernetes manifests
kubectl get all -n social-branding -o yaml > backup-k8s.yaml

# Backup secrets (encrypted)
kubectl get secrets -n social-branding -o yaml > backup-secrets.yaml
```

---

## Monitoring

### Kubernetes Monitoring

```bash
# Watch pods
kubectl get pods -n social-branding -w

# Resource usage
kubectl top pods -n social-branding

# Logs
kubectl logs -f -n social-branding -l app=social-branding-pipeline
```

### Application Monitoring

**Recommended Tools:**
- Vercel Analytics (for Vercel deployment)
- Google Cloud Monitoring (for GKE)
- Sentry (for error tracking)
- LogRocket (for session replay)

---

## Performance Optimization

### Image Optimization

Next.js automatically optimizes images. Ensure you use:

```tsx
import Image from 'next/image';

<Image
  src="/image.jpg"
  width={800}
  height={600}
  alt="Description"
/>
```

### API Route Caching

```typescript
export const revalidate = 3600; // Cache for 1 hour
```

### Database Queries

Use indexes and optimize queries:

```sql
CREATE INDEX idx_posts_user_status ON posts(user_id, status);
```

---

**Need help?** Create an issue on GitHub or contact support.

**Building the future at 19-hour speed.** 🚀

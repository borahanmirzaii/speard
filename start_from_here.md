# Complete Prompt for Claude to Build Your Multi-Platform Social Media Content Creation App

Here's a comprehensive, structured prompt you can give to Claude (with GitHub, Vercel, and Supabase access) to build your application locally in OrbStack Kubernetes, then deploy to production.

---

## **Prompt for Claude**

```markdown
I need you to build a multi-platform social media content creation and publishing application using Next.js 15, deployed first to my local OrbStack Kubernetes cluster, then to production on Vercel.

## Project Overview

**Application Purpose:**
Create and publish content to X (Twitter), LinkedIn, YouTube, Instagram, and TikTok from a single platform.

**Tech Stack:**
- Frontend & Backend: Next.js 15 (App Router, TypeScript)
- Database: Supabase (PostgreSQL)
- Authentication: Supabase Auth + OAuth 2.0 for social platforms
- Hosting: Vercel (production), OrbStack Kubernetes (local dev)
- AI Content Generation: Google Vertex AI / OpenAI API
- Storage: Supabase Storage (for images/videos)
- Job Queue: Vercel Cron / Supabase Edge Functions

## Requirements

### 1. Project Structure

Create a Next.js monorepo with:
```
social-content-app/
├── .github/workflows/       # CI/CD pipelines
├── k8s/                     # Kubernetes manifests
│   ├── deployment.yaml
│   ├── service.yaml
│   ├── ingress.yaml
│   └── configmap.yaml
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API routes
│   │   │   ├── auth/       # OAuth callback handlers
│   │   │   ├── posts/      # Post creation/scheduling
│   │   │   └── platforms/  # Platform-specific APIs
│   │   ├── dashboard/      # Main dashboard
│   │   ├── create/         # Content creation UI
│   │   └── analytics/      # Analytics dashboard
│   ├── components/          # React components
│   ├── lib/
│   │   ├── supabase/       # Supabase client
│   │   ├── oauth/          # OAuth handlers for each platform
│   │   └── apis/           # Platform API integrations
│   └── types/              # TypeScript types
├── Dockerfile              # Production Dockerfile
├── Dockerfile.dev          # Development Dockerfile
├── docker-compose.yml      # Local development
├── next.config.mjs
├── package.json
└── .env.example
```

### 2. Environment Variables

Create `.env.example` with:
```
# App Config
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Social Content Creator

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# X (Twitter) API
TWITTER_CLIENT_ID=
TWITTER_CLIENT_SECRET=

# LinkedIn API
LINKEDIN_CLIENT_ID=
LINKEDIN_CLIENT_SECRET=

# YouTube API
YOUTUBE_CLIENT_ID=
YOUTUBE_CLIENT_SECRET=

# Instagram (Meta) API
INSTAGRAM_APP_ID=
INSTAGRAM_APP_SECRET=

# TikTok API
TIKTOK_CLIENT_KEY=
TIKTOK_CLIENT_SECRET=

# AI APIs
OPENAI_API_KEY=
GOOGLE_VERTEX_AI_PROJECT=
```

### 3. Docker Setup

Create a production-ready multi-stage Dockerfile:
```
FROM node:20-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000

CMD ["node", "server.js"]
```

Create `Dockerfile.dev` for local development with hot-reload:
```
FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

Create `docker-compose.yml` for local development:
```
version: '3.8'
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
    env_file:
      - .env.local
```

### 4. Kubernetes Manifests

Create `k8s/deployment.yaml`:
```
apiVersion: apps/v1
kind: Deployment
metadata:
  name: social-content-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: social-content-app
  template:
    metadata:
      labels:
        app: social-content-app
    spec:
      containers:
      - name: app
        image: social-content-app:latest
        ports:
        - containerPort: 3000
        envFrom:
        - configMapRef:
            name: app-config
        - secretRef:
            name: app-secrets
```

Create `k8s/service.yaml`:
```
apiVersion: v1
kind: Service
metadata:
  name: social-content-app-service
spec:
  selector:
    app: social-content-app
  ports:
    - protocol: TCP
      port: 80
      targetPort: 3000
  type: LoadBalancer
```

Create `k8s/configmap.yaml`:
```
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  NEXT_PUBLIC_SITE_URL: "http://localhost:3000"
  NODE_ENV: "production"
```

### 5. Core Features to Implement

#### A. Authentication System
- Supabase Auth for user login/signup
- OAuth 2.0 integration for each social platform
- Secure token storage (encrypted in Supabase)
- Token refresh mechanism

#### B. Content Creation Interface
- Rich text editor for captions
- Image upload with preview
- Video upload support
- Platform-specific formatting (character limits, hashtags)
- AI-powered content generation (using OpenAI/Vertex AI)

#### C. Platform Integrations
Implement API clients for:
- **X (Twitter)**: Post tweets with media
- **LinkedIn**: Share posts (text + images)
- **YouTube**: Upload videos (with title, description)
- **Instagram**: Post images/videos to feed
- **TikTok**: Upload videos

Each client should handle:
- OAuth authentication flow
- Rate limiting
- Error handling
- Retry logic

#### D. Scheduling System
- Calendar view for scheduled posts
- Queue management (using Supabase or Vercel Cron)
- Auto-publish at scheduled time
- Post status tracking (draft, scheduled, published, failed)

#### E. Analytics Dashboard
- Engagement metrics per platform
- Post performance tracking
- Audience insights
- Chart visualizations

### 6. Database Schema (Supabase)

```
-- Users table (managed by Supabase Auth)

-- Social accounts table
CREATE TABLE social_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  platform TEXT NOT NULL, -- 'twitter', 'linkedin', 'youtube', 'instagram', 'tiktok'
  account_name TEXT,
  access_token TEXT, -- Encrypted
  refresh_token TEXT, -- Encrypted
  token_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Posts table
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT,
  media_urls TEXT[],
  platforms TEXT[], -- Array of platform names
  status TEXT DEFAULT 'draft', -- 'draft', 'scheduled', 'publishing', 'published', 'failed'
  scheduled_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Platform posts (tracking individual platform publishes)
CREATE TABLE platform_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  platform_post_id TEXT, -- ID from the platform
  status TEXT DEFAULT 'pending',
  error_message TEXT,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE social_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_posts ENABLE ROW LEVEL SECURITY;

-- RLS Policies (users can only access their own data)
CREATE POLICY "Users can view own social accounts" ON social_accounts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own posts" ON posts
  FOR ALL USING (auth.uid() = user_id);
```

### 7. Implementation Steps

#### Phase 1: Local Development Setup
1. Initialize Next.js project with TypeScript
2. Set up Supabase client and authentication
3. Create basic UI layout (dashboard, sidebar, navigation)
4. Implement user authentication (signup/login)

#### Phase 2: OAuth Integration
1. Implement OAuth flow for X (Twitter)
2. Implement OAuth flow for other platforms
3. Store encrypted tokens in Supabase
4. Build "Connect Account" UI for each platform

#### Phase 3: Content Creation
1. Build content creation form
2. Add media upload (images/videos)
3. Integrate AI content generation
4. Platform-specific validation and formatting

#### Phase 4: Publishing Logic
1. Implement API clients for each platform
2. Build scheduling system
3. Create job queue for publishing
4. Add error handling and retry logic

#### Phase 5: Analytics
1. Fetch engagement data from platform APIs
2. Build analytics dashboard
3. Create charts and visualizations

#### Phase 6: Kubernetes Deployment
1. Build Docker image
2. Load image into OrbStack
3. Deploy to local Kubernetes cluster
4. Test all features locally

#### Phase 7: Production Deployment
1. Set up Vercel project
2. Configure environment variables
3. Connect GitHub repository
4. Deploy to production

### 8. Local Testing with OrbStack Kubernetes

Commands to run:
```
# Start OrbStack Kubernetes
orb start k8s

# Build Docker image
docker build -t social-content-app:latest .

# Load image into Kubernetes (OrbStack automatically shares Docker images)
# No need to push to registry for local testing

# Apply Kubernetes manifests
kubectl apply -f k8s/configmap.yaml
kubectl create secret generic app-secrets --from-env-file=.env.local
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

# Check deployment
kubectl get pods
kubectl get services

# Access the app
kubectl port-forward service/social-content-app-service 3000:80
# Visit http://localhost:3000
```

### 9. Best Practices

- **Security**: 
  - Encrypt all OAuth tokens before storing in database
  - Use HTTPS for all OAuth callbacks
  - Implement PKCE for OAuth flows
  - Never expose service role keys client-side

- **Performance**:
  - Use Next.js Image optimization
  - Implement caching for API responses
  - Use Supabase real-time subscriptions for live updates

- **Error Handling**:
  - Implement comprehensive error logging
  - Add user-friendly error messages
  - Retry failed API calls with exponential backoff

- **Testing**:
  - Write unit tests for API clients
  - Test OAuth flows thoroughly
  - Validate all platform-specific requirements

### 10. Git Repository Setup

Access my GitHub, create a new repository named `social-content-creator`, and:
1. Initialize with README.md
2. Create `.gitignore` for Next.js
3. Set up branch protection rules
4. Create initial project structure
5. Push first commit with base setup

### 11. Deliverables

Provide:
1. Complete codebase in GitHub repository
2. Working Kubernetes deployment in OrbStack
3. Deployment instructions
4. API documentation
5. Environment variables guide
6. Troubleshooting guide

## Execution

Start by creating the project structure, then work through each phase systematically. Commit frequently with clear messages. Test each feature before moving to the next.

Begin now by creating the GitHub repository and setting up the initial Next.js project structure.
```

***

## **Additional Claude Instructions**

To maximize effectiveness with Claude Code's GitHub integration:[1][2][3]

### **Setup Steps:**

1. **Install Claude GitHub App** on your repository[2][1]
2. **Create `CLAUDE.md`** in repo root with project context:[3][1]

```markdown
# Social Content Creator - Project Context

## Architecture
- Next.js 15 App Router with TypeScript
- Supabase for database and auth
- OAuth 2.0 for social platform integration
- Deployed to Vercel (prod) and OrbStack Kubernetes (local)

## Coding Standards
- Use TypeScript strict mode
- Follow Next.js best practices
- Implement proper error boundaries
- Use Tailwind CSS for styling
- Write clean, documented code

## Key Commands
- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `docker build -t social-content-app .` - Build Docker image
- `kubectl apply -f k8s/` - Deploy to Kubernetes

## Database
- Use Supabase client from `@/lib/supabase`
- Always implement RLS policies
- Encrypt sensitive data (tokens)

## OAuth Implementation
- Store refresh tokens securely
- Implement token refresh before expiry
- Handle rate limits gracefully
```

3. **Create `.github/workflows/claude.yml`**:[1]

```yaml
name: Claude Code Integration
on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]

jobs:
  claude:
    runs-on: ubuntu-latest
    if: contains(github.event.comment.body, '@claude')
    steps:
      - uses: actions/checkout@v3
      - name: Run Claude
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: |
          # Claude Code CLI commands here
```

### **Working with Claude:**

**For feature requests:**
```
@claude implement OAuth authentication for Twitter API with token refresh logic in src/lib/oauth/twitter.ts
```

**For code reviews:**
```
@claude review this PR for security issues, especially around token storage and OAuth flows
```

**For bug fixes:**
```
@claude fix the token refresh error in src/lib/oauth/refresh.ts that's causing 401 responses
```

**For questions:**
```
@claude explain how the post scheduling queue works and where jobs are processed
```

***

## **OrbStack-Specific Considerations**

OrbStack provides lightweight Kubernetes with excellent macOS integration:[4][5][6]

### **Advantages:**
- **Fast startup**: Kubernetes cluster boots in seconds[6][4]
- **Network integration**: Direct access to pods and services from macOS[4]
- **No port forwarding needed**: Services accessible at their cluster IPs[4]
- **Low resource usage**: Much lighter than Docker Desktop + Minikube[7][6][4]
- **GUI integration**: Manage containers from menu bar[6][4]

### **Key Commands:**
```bash
# Start/stop Kubernetes
orb start k8s
orb stop k8s
orb restart k8s

# Check status
kubectl cluster-info
kubectl get nodes

# Access services directly (no port-forward needed)
kubectl get services  # Note the EXTERNAL-IP
curl http://<service-ip>

# Or use port-forward if needed
kubectl port-forward svc/social-content-app-service 3000:80
```

### **Development Workflow:**
1. Make code changes locally
2. Build Docker image: `docker build -t social-content-app:latest .`
3. Image automatically available to Kubernetes (OrbStack shares Docker daemon)
4. Restart deployment: `kubectl rollout restart deployment/social-content-app`
5. Test at `http://localhost:3000` or service cluster IP

***

## **Next Steps After Claude Builds It**

1. **Review the code** Claude generates, especially OAuth implementations[3][1]
2. **Test locally** in OrbStack Kubernetes cluster[8][9][4]
3. **Configure Vercel** project with environment variables[10][11][12]
4. **Connect Vercel to GitHub** for automatic deployments[13][14]
5. **Set up Supabase** tables and RLS policies[12][15][10]
6. **Test OAuth flows** for each platform thoroughly[16][17][18]
7. **Monitor performance** and iterate based on real usage[19][20]

***

This comprehensive prompt gives Claude everything needed to build your application with proper architecture, security, and deployment configuration for both local Kubernetes development and production Vercel hosting.[9][14][21][8][2][13][10][12][1][3][6]

[1](https://www.eesel.ai/blog/claude-code-github-integration)
[2](https://support.claude.com/en/articles/10167454-using-the-github-integration)
[3](https://www.anthropic.com/engineering/claude-code-best-practices)
[4](https://docs.orbstack.dev/kubernetes/)
[5](https://github.com/orbstack/orbstack/issues/1)
[6](https://orbstack.dev)
[7](https://www.linkedin.com/pulse/orbstack-deep-dive-container-kubernetes-development-janakiram-msv-j8owc)
[8](https://blog.t1m.me/blog/nextjs-on-kubernetes)
[9](https://clouddevs.com/next/optimizing-for-kubernetes/)
[10](https://makerkit.dev/docs/next-supabase-turbo/configuration/environment-variables)
[11](https://community.vercel.com/t/vercel-can-t-read-supabase-environment-variables/22719)
[12](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
[13](https://nextjs.org/docs/app/getting-started/deploying)
[14](https://nextjs.org/docs/14/app/building-your-application/deploying)
[15](https://supabase.com/docs/guides/functions/secrets)
[16](https://bika.ai/it/blog/how-to-get-access-to-the-twitter-api)
[17](https://developers.tiktok.com/doc/display-api-get-started/)
[18](https://getlate.dev/blog/tiktok-api)
[19](https://500apps.com/oauth-token-authentication)
[20](https://getlate.dev/blog/social-media-posting-api)
[21](https://peturgeorgievv.com/blog/create-production-dockerfile-for-nextjs-deploy-everywhere)
[22](https://kusk.io/blog/deploy-nextjs-in-kubernetes)
[23](https://www.cncf.io/blog/2024/08/19/build-an-api-in-next-js-and-deploy-with-rancher/)
[24](https://www.youtube.com/watch?v=ZysSRWPgAyY)
[25](https://www.builder.io/blog/claude-code)
[26](https://www.localcan.com/blog/self-host-nextjs-with-docker-swarm-and-ci-cd)
[27](https://www.reddit.com/r/kubernetes/comments/w5lp4s/nextjs_on_kubernetes/)
[28](https://github.com/hesreallyhim/awesome-claude-code)
[29](https://betterstack.com/community/guides/scaling-docker/kubernetes-getting-started/)
[30](https://nextjs.org/docs/app/guides/self-hosting)
[31](https://dev.to/ujjavala/a-week-with-claude-code-lessons-surprises-and-smarter-workflows-23ip)
[32](https://github.com/leerob/next-self-host)
[33](https://javascript.plainenglish.io/deploying-a-full-stack-next-js-blog-on-kubernetes-aws-3b15b27fc812)
[34](https://dev.to/mohamed_amine_78123694764/best-practices-of-docker-docker-compose-for-nextjs-application-2kdm)
[35](https://www.reddit.com/r/Supabase/comments/12ehsx3/supabase_and_nextjs_environment_variables/)
[36](https://frontendworld.substack.com/p/dockerizing-a-nextjs-application)
[37](https://github.com/kristiyan-velkov/nextjs-prod-dockerfile)
[38](https://codeparrot.ai/blogs/deploy-nextjs-app-with-docker-complete-guide-for-2025)
[39](https://www.reddit.com/r/kubernetes/comments/1bp1eka/quick_deploy_of_kubernetes_cluster_for_developmen/)
[40](https://stackoverflow.com/questions/76793067/next-js-environment-variables-can-be-logged-but-not-used-during-execution)
[41](https://javascript.plainenglish.io/dockerizing-a-next-js-application-in-2025-production-ready-setup-2627f1d8038c)
[42](https://nextjs.org/docs/pages/guides/environment-variables)

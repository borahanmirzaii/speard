# 🚀 Social Branding Pipeline

**AI-powered multi-platform content creation and publishing system for technical founders.**

Build your brand at 19-hour speed. Ship content daily, grow your audience, build in public.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Brand Strategy](#brand-strategy)
- [Usage Guide](#usage-guide)
- [API Reference](#api-reference)
- [Contributing](#contributing)

---

## 🎯 Overview

This is a complete social branding pipeline designed for technical founders who want to:

- **Build in public** with consistent, high-quality content
- **Automate content creation** using AI aligned with your brand voice
- **Publish everywhere** from a single platform (Twitter, LinkedIn, Instagram, YouTube, TikTok)
- **Execute at speed** with a pre-planned 30-day content calendar
- **Track performance** across all platforms

### Why This Exists

Most founders struggle with:
- Consistency in content creation
- Maintaining brand voice across platforms
- Time management (content creation takes hours)
- Platform-specific optimization

This pipeline solves all of that.

---

## ✨ Features

### 📅 30-Day Content Calendar
- Pre-planned content strategy based on 6 core content categories
- Automated content generation from calendar ideas
- Week-by-week execution plan (Establish Authority → Technical Depth → Founder Journey → Community)

### 🤖 AI Content Generation
- GPT-4 powered content creation aligned with your brand voice
- Platform-specific optimization (Twitter threads, LinkedIn posts, Instagram captions)
- Multi-platform content generation from a single idea
- Content improvement and iteration

### 🎨 Brand Voice System
- 4 narrative pillars (The Builder, The System Builder, The Execution Machine, The Technical Authority)
- 6 content categories with defined percentages
- Tone guidelines (Technical but Accessible, High-Energy, Transparent, Visionary)
- Platform-specific strategies

### 📱 Multi-Platform Publishing
- **Twitter/X**: Single tweets and threaded content
- **LinkedIn**: Professional posts with engagement optimization
- **Instagram**: Visual-first content with captions
- **YouTube**: Video script generation and publishing
- **TikTok**: Short-form video content

### 📊 Analytics Dashboard
- Track engagement across all platforms
- Post performance metrics
- Audience growth tracking
- Content category analysis

### 🔒 Enterprise-Grade Security
- OAuth 2.0 for all platform integrations
- Encrypted token storage in Supabase
- Row-level security (RLS) policies
- Automatic token refresh

---

## 🛠 Tech Stack

### Frontend & Backend
- **Next.js 15** - App Router, Server Components, API Routes
- **TypeScript** - Type safety across the entire stack
- **Tailwind CSS** - Utility-first styling
- **React Query** - Data fetching and caching

### Database & Auth
- **Supabase** - PostgreSQL database with real-time subscriptions
- **Supabase Auth** - User authentication
- **Row Level Security** - Database-level access control

### AI & Content
- **OpenAI GPT-4** - Content generation
- **Google Vertex AI** - Alternative AI provider
- **Custom prompts** - Brand voice enforcement

### Platform APIs
- **Twitter API v2** - Tweet posting and threads
- **LinkedIn API** - Professional network publishing
- **YouTube Data API** - Video management
- **Instagram Graph API** - Image and video posting
- **TikTok API** - Short-form video content

### DevOps
- **Docker** - Containerization
- **Kubernetes** - Orchestration (OrbStack for local dev)
- **Vercel** - Production deployment
- **GitHub Actions** - CI/CD pipeline

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ and npm
- Supabase account
- OpenAI API key
- Social platform API credentials (Twitter, LinkedIn, etc.)
- OrbStack (for local Kubernetes development)

### 1. Clone the Repository

```bash
git clone https://github.com/borahanmirzaii/speard.git
cd speard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI
OPENAI_API_KEY=your-openai-api-key

# Twitter
TWITTER_CLIENT_ID=your-twitter-client-id
TWITTER_CLIENT_SECRET=your-twitter-client-secret

# LinkedIn
LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret

# ... (see .env.example for complete list)
```

### 4. Set Up Supabase Database

1. Create a new Supabase project
2. Run the schema:

```bash
# In Supabase SQL Editor, run:
supabase/schema.sql
```

3. Seed the database with your brand configuration:

```bash
# Edit supabase/seed.sql with your user ID
# Then run in Supabase SQL Editor:
supabase/seed.sql
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🐳 Deployment

### Local Kubernetes with OrbStack

1. **Start OrbStack Kubernetes:**

```bash
orb start k8s
```

2. **Build Docker Image:**

```bash
docker build -t social-branding-pipeline:latest .
```

3. **Create Kubernetes Secrets:**

```bash
# Copy and edit the secrets template
cp k8s/secrets.example.yaml k8s/secrets.yaml
# Edit k8s/secrets.yaml with your real credentials

# Apply secrets
kubectl apply -f k8s/secrets.yaml
```

4. **Deploy to Kubernetes:**

```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
```

5. **Check Status:**

```bash
kubectl get pods -n social-branding
kubectl get services -n social-branding
```

6. **Access the App:**

```bash
kubectl port-forward -n social-branding svc/social-branding-pipeline-service 3000:80
```

### Production Deployment on Vercel

1. **Connect GitHub Repository to Vercel**

2. **Configure Environment Variables** in Vercel dashboard (same as `.env.local`)

3. **Deploy:**

```bash
git push origin main
```

Vercel will automatically build and deploy.

### Production Deployment on Google Cloud (GKE)

```bash
# Build and push to Google Container Registry
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/social-branding-pipeline

# Deploy to GKE
kubectl apply -f k8s/
```

---

## 🎨 Brand Strategy

### Positioning Phrase

**"Building the future at 19-hour speed. AI systems, real execution, no excuses."**

### 4 Narrative Pillars

**A: The 0.01% Builder** 🚀
- Mastered modern stack, built 8 startups, Dubai positioning

**B: ADHD-Powered System Builder** 🧠
- Building personal AGI, turning chaos into advantage

**C: Transparent Execution Machine** ⚡
- Building in public, sharing real metrics and challenges

**D: Technical Authority** 💻
- Deep technical expertise, AI agents, full-stack mastery

### 6 Content Categories

1. **Build Logs (25%)** - Daily progress, behind-the-scenes
2. **Technical Deep Dives (20%)** - Architecture, tutorials
3. **Founder Wisdom (20%)** - Lessons, strategies, insights
4. **Tool Reviews (15%)** - Stack comparisons, tool tips
5. **Dubai Tech (10%)** - Ecosystem insights, events
6. **Personal AGI (10%)** - Automation, AI systems

### Platform Strategy

- **LinkedIn (40%)** - B2B audience, thought leadership
- **Twitter (35%)** - Real-time engagement, technical community
- **Instagram (15%)** - Behind-the-scenes, short videos
- **YouTube (10%)** - Long-form tutorials, vlogs

---

## 📖 Usage Guide

### Creating Content Manually

1. **Navigate to Dashboard** (`/dashboard`)
2. **Click "Create New Post"**
3. **Select content category and pillar**
4. **Write content or generate with AI**
5. **Select target platforms**
6. **Schedule or publish immediately**

### Using AI Content Generation

```typescript
import ContentGenerator from '@/lib/ai/content-generator';

const content = await ContentGenerator.generatePost({
  category: 'technical_deep_dives',
  pillar: 'D',
  topic: 'Building AI agents with Next.js',
  platform: 'linkedin',
});
```

### Publishing to Multiple Platforms

```typescript
const multiPlatformContent = await ContentGenerator.generateMultiPlatformContent({
  category: 'build_logs',
  topic: 'Shipped new feature in 4 hours',
});

// Returns: { linkedin: "...", twitter: "...", instagram: "..." }
```

### Following the 30-Day Calendar

1. Check your content calendar (`/dashboard/calendar`)
2. Each day has a pre-planned content idea
3. Click "Generate Content" to create AI-powered posts
4. Review, edit, and publish across platforms

---

## 🔌 API Reference

### Content Generation

**POST `/api/content/generate`**

Generate AI-powered content based on category and topic.

```json
{
  "category": "technical_deep_dives",
  "pillar": "D",
  "topic": "How I built a personal AGI system",
  "platform": "linkedin"
}
```

### Publishing

**POST `/api/publish/twitter`**

Publish a tweet or thread.

```json
{
  "content": "Your tweet content",
  "threadTweets": ["Tweet 1", "Tweet 2", "Tweet 3"]
}
```

**POST `/api/publish/linkedin`**

Publish a LinkedIn post.

```json
{
  "content": "Your LinkedIn post content",
  "mediaUrls": ["https://..."]
}
```

### Analytics

**GET `/api/analytics/overview`**

Get analytics overview across all platforms.

**GET `/api/analytics/platform/:platform`**

Get platform-specific analytics.

---

## 📂 Project Structure

```
speard/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── auth/              # Authentication pages
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   ├── lib/
│   │   ├── ai/               # AI content generation
│   │   ├── platforms/        # Platform API clients
│   │   ├── supabase/         # Supabase clients
│   │   └── constants/        # Brand configuration
│   └── types/                # TypeScript types
├── supabase/
│   ├── schema.sql            # Database schema
│   └── seed.sql              # Seed data
├── k8s/                      # Kubernetes manifests
├── Dockerfile                # Production container
├── Dockerfile.dev            # Development container
└── docker-compose.yml        # Local development

```

---

## 🎯 30-Day Execution Plan

### Week 1: Establish Authority
- Day 1: Stack reveal
- Day 2: 19-hour workday system
- Day 3: Cursor features quick win
- Day 4: Dubai tech scene
- Day 5: Build log
- Day 6: AI founders opinion
- Day 7: Week wrap

### Week 2: Technical Depth
- Focus on deep dives, tools, and technical content

### Week 3: Founder Journey
- Share stories, lessons, and wisdom from building 8 startups

### Week 4: Community & Authority
- Networking, portfolio showcase, reflections

---

## 🔐 Security Best Practices

- All OAuth tokens encrypted before storage
- Row-level security (RLS) on all database tables
- Environment variables never exposed client-side
- HTTPS enforced for all OAuth callbacks
- Regular token rotation
- Rate limiting on API endpoints

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

MIT License - see LICENSE file for details

---

## 🙏 Acknowledgments

Built with:
- Next.js 15
- Supabase
- OpenAI GPT-4
- Twitter API v2
- LinkedIn API
- And many other amazing open-source tools

---

## 📧 Contact

**Your Name**
- Twitter: [@yourhandle](https://twitter.com/yourhandle)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- Website: [your-site.com](https://your-site.com)

---

**Building the future at 19-hour speed. AI systems, real execution, no excuses.**

🚀 Let's ship daily. 💻 Let's build in public. ⚡ Let's grow together.

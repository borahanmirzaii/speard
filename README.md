# Social Content Creator

A comprehensive multi-platform social media content creation and publishing application. Create, schedule, and publish content to **X (Twitter), LinkedIn, YouTube, Instagram, and TikTok** from a single platform.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Features

- **Multi-Platform Publishing**: Post to 5 major social platforms simultaneously
- **OAuth 2.0 Integration**: Secure authentication with Twitter, LinkedIn, YouTube, Instagram, and TikTok
- **AI-Powered Content**: Generate engaging content using OpenAI or Google Vertex AI
- **Smart Scheduling**: Schedule posts with an intuitive calendar interface
- **Analytics Dashboard**: Track engagement and performance metrics across all platforms
- **Media Upload**: Support for images and videos
- **Secure Token Storage**: Encrypted OAuth tokens in database
- **Docker & Kubernetes Ready**: Easy deployment with Docker and Kubernetes manifests

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth + OAuth 2.0
- **Styling**: Tailwind CSS v4
- **Deployment**: Vercel (production), OrbStack Kubernetes (local)
- **AI**: OpenAI API, Google Vertex AI
- **Storage**: Supabase Storage

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- Supabase account
- OAuth credentials from social platforms
- (Optional) Docker and Kubernetes for containerized deployment

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/speard.git
cd speard
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual credentials (see `.env.example` for all required variables).

4. **Set up Supabase database**

Run the SQL in `supabase-schema.sql` in your Supabase SQL Editor to create tables and policies.

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## OAuth Setup

Each platform requires OAuth credentials. See the full setup guide in the [OAuth Setup Guide](#oauth-setup-guide) section below or check `CLAUDE.md` for detailed instructions.

## Docker Deployment

### Development

```bash
docker-compose up
```

### Production

```bash
docker build -t social-content-app:latest .
docker run -p 3000:3000 --env-file .env.local social-content-app:latest
```

## Kubernetes Deployment

```bash
# Start OrbStack Kubernetes
orb start k8s

# Build and deploy
docker build -t social-content-app:latest .
kubectl create secret generic app-secrets --from-env-file=.env.local
kubectl apply -f k8s/

# Access the app
kubectl port-forward service/social-content-app-service 3000:80
```

See [k8s/README.md](k8s/README.md) for detailed instructions.

## Project Structure

```
speard/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (OAuth, posts, platforms)
│   ├── dashboard/        # Dashboard page
│   └── page.tsx          # Landing page
├── components/           # React components
│   └── ui/              # Reusable UI components
├── lib/                 # Libraries & utilities
│   ├── supabase/       # Supabase clients
│   ├── oauth/          # OAuth helpers
│   └── utils/          # Utilities
├── types/              # TypeScript types
├── k8s/                # Kubernetes manifests
└── public/             # Static assets
```

## Security

- OAuth tokens encrypted using AES-256-GCM
- PKCE implemented for Twitter and TikTok
- Row Level Security (RLS) on all database tables
- Environment variables for sensitive data
- No service role keys exposed client-side

## Documentation

- **[CLAUDE.md](CLAUDE.md)** - Detailed project context and coding standards
- **[k8s/README.md](k8s/README.md)** - Kubernetes deployment guide
- **[supabase-schema.sql](supabase-schema.sql)** - Database schema

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

- Check [CLAUDE.md](CLAUDE.md) for detailed project context
- Review troubleshooting in documentation
- Open an issue on GitHub

---

**Built with Next.js 15 and Supabase**

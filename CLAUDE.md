# Social Content Creator - Project Context

## Overview

This is a multi-platform social media content creation and publishing application built with Next.js 15, allowing users to create and publish content to X (Twitter), LinkedIn, YouTube, Instagram, and TikTok from a single platform.

## Architecture

### Tech Stack

- **Frontend & Backend**: Next.js 15 (App Router, TypeScript)
- **Database**: Supabase (PostgreSQL with RLS)
- **Authentication**: Supabase Auth + OAuth 2.0 for social platforms
- **Hosting**: Vercel (production), OrbStack Kubernetes (local dev)
- **AI Content Generation**: OpenAI API / Google Vertex AI
- **Storage**: Supabase Storage (for images/videos)
- **Job Queue**: Vercel Cron / Supabase Edge Functions

### Key Features

1. **Multi-Platform OAuth Integration**
   - Twitter (with PKCE)
   - LinkedIn
   - YouTube (Google OAuth)
   - Instagram (Meta/Facebook OAuth)
   - TikTok (with PKCE)

2. **Content Management**
   - Create posts with rich text
   - Upload images and videos
   - AI-powered content generation
   - Platform-specific formatting

3. **Scheduling & Publishing**
   - Schedule posts for future publishing
   - Queue management
   - Auto-publish at scheduled time
   - Retry logic for failed posts

4. **Analytics**
   - Engagement metrics per platform
   - Post performance tracking
   - Audience insights

## Project Structure

```
speard/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   ├── auth/            # OAuth handlers for each platform
│   │   ├── posts/           # Post creation/management
│   │   └── platforms/       # Platform-specific APIs
│   ├── dashboard/           # Main dashboard
│   ├── create/              # Content creation UI
│   ├── analytics/           # Analytics dashboard
│   └── page.tsx             # Landing page
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   ├── dashboard/           # Dashboard-specific components
│   ├── create/              # Content creation components
│   └── analytics/           # Analytics components
├── lib/                     # Utilities and libraries
│   ├── supabase/           # Supabase clients (server/client/middleware)
│   ├── oauth/              # OAuth helpers and config
│   ├── apis/               # Platform API integrations
│   └── utils/              # General utilities (encryption, etc.)
├── types/                   # TypeScript type definitions
├── k8s/                     # Kubernetes manifests
├── .github/workflows/       # CI/CD pipelines
├── Dockerfile              # Production Docker image
├── Dockerfile.dev          # Development Docker image
└── docker-compose.yml      # Local development setup
```

## Database Schema

### Tables

1. **social_accounts** - Connected social media accounts with encrypted OAuth tokens
2. **posts** - Main table for post content and metadata
3. **platform_posts** - Tracks individual platform publishes for each post
4. **post_analytics** - Cached analytics data from platforms

All tables use Row Level Security (RLS) to ensure users can only access their own data.

## Coding Standards

### TypeScript

- Use **strict mode** enabled
- Define explicit types for all functions and components
- Use type imports from `@/types` for database and OAuth types
- Avoid `any` types - use `unknown` and type guards instead

### Next.js Best Practices

- Use Server Components by default
- Add `'use client'` only when necessary (interactivity, hooks, browser APIs)
- Use `async/await` for data fetching in Server Components
- Implement proper error boundaries
- Use Next.js Image component for all images

### Supabase

- Always use the appropriate client:
  - Server Components: `lib/supabase/server.ts`
  - Client Components: `lib/supabase/client.ts`
  - Middleware: `lib/supabase/middleware.ts`
- Implement RLS policies for all tables
- **Encrypt sensitive data** (OAuth tokens) before storing
- Use type-safe queries with Database type

### Security

- **Never expose service role keys** client-side
- **Encrypt all OAuth tokens** using `lib/utils/encryption.ts`
- Implement PKCE for OAuth flows (Twitter, TikTok)
- Use HTTPS for all OAuth callbacks in production
- Validate all user inputs
- Implement rate limiting for API routes
- Use environment variables for all secrets

### Error Handling

- Implement comprehensive error logging
- Provide user-friendly error messages
- Add retry logic for failed API calls (exponential backoff)
- Handle OAuth errors gracefully with redirects

### Styling

- Use Tailwind CSS for all styling
- Follow the design system defined in `app/globals.css`
- Use the `cn()` utility for conditional classes
- Maintain responsive design (mobile-first)
- Use semantic HTML elements

### File Organization

- Group related files by feature (colocation)
- Use barrel exports for cleaner imports
- Keep components small and focused (Single Responsibility)
- Extract reusable logic into hooks or utilities

## Environment Variables

Required environment variables are documented in `.env.example`. Key variables:

- Supabase configuration (URL, keys)
- OAuth credentials for each platform
- AI API keys (OpenAI, Vertex AI)
- Encryption key (32 characters)
- Callback URL for OAuth

## Development Workflow

### Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your actual credentials

# Run development server
npm run dev
```

### Docker Development

```bash
# Using Docker Compose
docker-compose up

# Or build and run manually
docker build -f Dockerfile.dev -t social-content-app:dev .
docker run -p 3000:3000 --env-file .env.local social-content-app:dev
```

### Kubernetes Deployment (OrbStack)

```bash
# Start Kubernetes
orb start k8s

# Build production image
docker build -t social-content-app:latest .

# Create secrets
kubectl create secret generic app-secrets --from-env-file=.env.local

# Deploy
kubectl apply -f k8s/

# Access the app
kubectl port-forward service/social-content-app-service 3000:80
```

## Testing

- Write unit tests for utilities and helpers
- Test OAuth flows thoroughly
- Validate platform-specific requirements
- Test error scenarios and edge cases

## Performance

- Use Next.js Image optimization
- Implement caching for API responses
- Use Supabase real-time subscriptions for live updates
- Optimize database queries (indexes, select specific columns)
- Implement pagination for large datasets

## Platform-Specific Notes

### Twitter (X)
- Uses OAuth 2.0 with PKCE
- Requires TWITTER_CLIENT_ID, TWITTER_CLIENT_SECRET
- API v2 endpoints

### LinkedIn
- OAuth 2.0 without PKCE
- Requires LINKEDIN_CLIENT_ID, LINKEDIN_CLIENT_SECRET
- Uses OpenID Connect for user info

### YouTube
- Google OAuth 2.0
- Requires offline access for refresh tokens
- Uses Google Cloud Platform credentials

### Instagram
- Meta/Facebook OAuth
- Requires Instagram Business Account
- Uses Facebook Graph API

### TikTok
- OAuth 2.0 with PKCE
- Requires TikTok Developer account
- Uses TikTok API v2

## Common Issues

### OAuth Redirect Mismatch
- Ensure OAUTH_CALLBACK_URL matches the registered callback in each platform's developer console
- Use exact URLs (http vs https, trailing slashes)

### Token Expiry
- Implement token refresh before expiry
- Store token_expires_at and check before API calls
- Use refresh tokens when available

### CORS Errors
- Configure allowed origins in Next.js config
- Use Next.js API routes as proxy when needed

### Database Permissions
- Verify RLS policies are correctly implemented
- Check user authentication before database queries
- Use service role key only in server-side code

## Future Enhancements

- [ ] Content calendar view
- [ ] Bulk post upload
- [ ] Advanced analytics with charts
- [ ] Team collaboration features
- [ ] Post templates
- [ ] Content approval workflow
- [ ] Multi-language support
- [ ] Mobile app (React Native)

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Twitter API v2](https://developer.twitter.com/en/docs/twitter-api)
- [LinkedIn API](https://learn.microsoft.com/en-us/linkedin/)
- [YouTube Data API](https://developers.google.com/youtube/v3)
- [Instagram Graph API](https://developers.facebook.com/docs/instagram-api)
- [TikTok API](https://developers.tiktok.com/)

## Support

For issues or questions:
1. Check this CLAUDE.md file
2. Review the README.md
3. Check environment variables in .env.example
4. Review platform-specific documentation

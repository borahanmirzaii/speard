# Social Branding Pipeline - Claude Code Context

## Project Overview

This is an AI-powered social branding pipeline for technical founders to create and publish content across multiple platforms (Twitter, LinkedIn, Instagram, YouTube, TikTok) from a single interface.

## Architecture

### Tech Stack
- **Frontend/Backend:** Next.js 15 (App Router, TypeScript)
- **Database:** Supabase (PostgreSQL with RLS)
- **Authentication:** Supabase Auth + OAuth 2.0
- **AI:** OpenAI GPT-4 for content generation
- **Deployment:** Vercel (production), OrbStack Kubernetes (local)
- **Container:** Docker with multi-stage builds

### Key Directories
- `src/app/` - Next.js App Router pages and API routes
- `src/lib/` - Core business logic and utilities
  - `lib/ai/` - AI content generation
  - `lib/platforms/` - Social media API clients
  - `lib/supabase/` - Database clients
  - `lib/constants/` - Brand configuration
- `src/components/` - React components
- `src/types/` - TypeScript type definitions
- `supabase/` - Database schema and migrations
- `k8s/` - Kubernetes deployment manifests

## Core Features

### 1. Brand Voice System
Located in `src/lib/constants/brand-config.ts`
- 4 narrative pillars (A, B, C, D)
- 6 content categories with percentages
- Voice guidelines (technical, transparent, high-energy)
- Platform-specific strategies

### 2. AI Content Generation
Located in `src/lib/ai/content-generator.ts`
- GPT-4 powered content creation
- Brand voice enforcement via system prompts
- Platform-specific optimization
- Multi-platform content generation

### 3. Platform Integrations
Located in `src/lib/platforms/`
- Twitter/X API v2 (tweets and threads)
- LinkedIn API (posts with media)
- YouTube Data API
- Instagram Graph API
- TikTok API

### 4. 30-Day Content Calendar
Seeded in `supabase/seed.sql`
- Pre-planned content strategy
- Week-by-week execution (Authority → Depth → Journey → Community)
- AI generation from calendar items

## Database Schema

### Core Tables
- `social_accounts` - OAuth connections to platforms
- `posts` - Content storage with status tracking
- `platform_posts` - Platform-specific publish tracking
- `content_templates` - Reusable content structures
- `brand_voice` - User's brand configuration
- `content_calendar` - 30-day content plan
- `thread_templates` - Twitter thread templates
- `video_scripts` - Short-form video scripts
- `analytics` - Engagement metrics

### Security
- Row Level Security (RLS) enabled on all tables
- OAuth tokens encrypted before storage
- User isolation via RLS policies

## Coding Standards

### TypeScript
- Strict mode enabled
- No implicit any
- Prefer interfaces for objects, types for unions
- Use proper typing for Supabase queries

### React/Next.js
- Use Server Components by default
- Client Components only when needed (interactivity, hooks)
- Proper error boundaries
- Loading states for all async operations

### API Routes
- Use Next.js route handlers (app/api)
- Proper error handling with try/catch
- Return typed responses
- Rate limiting where appropriate

### Database
- Always use RLS policies
- Parameterized queries to prevent SQL injection
- Use Supabase client helpers
- Encrypt sensitive data (tokens)

### Platform APIs
- Implement token refresh logic
- Handle rate limits gracefully
- Retry with exponential backoff
- Store platform-specific errors

## Key Commands

### Development
```bash
npm run dev              # Start dev server
npm run build           # Build for production
npm run lint            # Run ESLint
npm run type-check      # TypeScript type checking
```

### Database
```bash
npm run db:generate     # Generate TypeScript types from Supabase schema
```

### Docker
```bash
npm run docker:build    # Build production image
npm run docker:dev      # Start dev container
```

### Kubernetes
```bash
npm run k8s:deploy      # Deploy to Kubernetes
npm run k8s:delete      # Delete from Kubernetes
```

## Environment Variables

### Required
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Service role (secret)
- `OPENAI_API_KEY` - OpenAI API key
- Platform API credentials (Twitter, LinkedIn, etc.)

### OAuth Callback URLs
All callbacks follow pattern: `{SITE_URL}/api/auth/callback/{platform}`

## Common Tasks

### Adding a New Platform
1. Create client in `src/lib/platforms/{platform}-client.ts`
2. Implement OAuth flow
3. Add publish methods
4. Update database types
5. Add to platform config

### Creating a New Content Category
1. Add to `BRAND_CONFIG.contentCategories` in `brand-config.ts`
2. Update seed data in `supabase/seed.sql`
3. Add templates if needed
4. Update UI to show new category

### Modifying AI Prompts
1. Edit `ContentGenerator.buildSystemPrompt()` in `content-generator.ts`
2. Test with various inputs
3. Adjust temperature/max_tokens as needed

### Adding Analytics
1. Create analytics endpoint in `app/api/analytics/`
2. Fetch data from platform APIs
3. Store in `analytics` table
4. Display in dashboard

## Error Handling

### API Routes
```typescript
try {
  // Logic
  return NextResponse.json({ success: true, data });
} catch (error) {
  console.error('Error:', error);
  return NextResponse.json(
    { success: false, error: error.message },
    { status: 500 }
  );
}
```

### Platform API Calls
```typescript
try {
  const result = await platformClient.publish(content);
  return { success: true, ...result };
} catch (error) {
  console.error('Platform error:', error);
  return { success: false, error: error.message };
}
```

## Testing Strategy

### Manual Testing
- Test OAuth flows for each platform
- Verify content generation with different categories
- Check database RLS policies
- Test scheduled publishing

### Future Automated Testing
- Unit tests for content generator
- Integration tests for platform APIs
- E2E tests for critical user flows

## Performance Considerations

### Caching
- Cache brand configuration
- Revalidate on-demand for dynamic content
- Use Supabase real-time for live updates

### Rate Limiting
- Implement per-user rate limits
- Respect platform API rate limits
- Queue background jobs for publishing

### Image Optimization
- Use Next.js Image component
- Lazy load images
- Proper sizing and formats

## Security Checklist

- [ ] All OAuth tokens encrypted
- [ ] RLS policies on all tables
- [ ] HTTPS enforced for callbacks
- [ ] PKCE for OAuth flows
- [ ] No service role keys client-side
- [ ] Input validation on all API routes
- [ ] Rate limiting on sensitive endpoints
- [ ] CSRF protection

## Deployment

### Local (OrbStack)
1. Build Docker image
2. Apply Kubernetes manifests
3. Access via port-forward or LoadBalancer

### Production (Vercel)
1. Push to GitHub
2. Automatic deployment
3. Configure environment variables in dashboard

## Known Issues

- LinkedIn API requires business verification for some features
- TikTok API access requires approval process
- YouTube API has quota limits (10,000 units/day)

## Future Enhancements

- [ ] Real-time collaboration
- [ ] Team workspaces
- [ ] Advanced analytics dashboard
- [ ] Content A/B testing
- [ ] Video generation with AI
- [ ] Automated scheduling based on audience insights

## Support

For issues or questions:
- Check DEPLOYMENT.md for deployment help
- Review API documentation in platform clients
- Check Supabase logs for database issues
- Review platform API documentation for integration issues

---

**Building the future at 19-hour speed. AI systems, real execution, no excuses.**

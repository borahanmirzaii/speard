# API Documentation

Complete API reference for the Social Branding Pipeline.

---

## Base URL

- **Development:** `http://localhost:3000/api`
- **Production:** `https://your-domain.com/api`

---

## Authentication

All API endpoints (except auth callbacks) require authentication via Supabase session.

### Headers

```
Authorization: Bearer {supabase_access_token}
Content-Type: application/json
```

---

## Endpoints

### Health Check

#### GET `/api/health`

Check application health status.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2025-01-15T10:30:00.000Z",
  "service": "social-branding-pipeline"
}
```

---

## Content Generation

### Generate Content

#### POST `/api/content/generate`

Generate AI-powered content based on category, pillar, and topic.

**Request Body:**
```json
{
  "category": "technical_deep_dives",
  "pillar": "D",
  "topic": "How I built a personal AGI system",
  "platform": "linkedin",
  "style": "post",
  "additionalContext": "Focus on the architecture"
}
```

**Parameters:**
- `category` (required) - Content category: `build_logs`, `technical_deep_dives`, `founder_wisdom`, `tool_reviews`, `dubai_tech`, `personal_agi`
- `pillar` (optional) - Narrative pillar: `A`, `B`, `C`, `D`
- `topic` (required) - Main topic or idea
- `platform` (required) - Target platform: `twitter`, `linkedin`, `instagram`, `youtube`, `tiktok`
- `style` (optional) - Content style: `post`, `thread`, `video-script` (default: `post`)
- `additionalContext` (optional) - Extra context or instructions

**Response:**
```json
{
  "success": true,
  "content": "Generated content here...",
  "category": "technical_deep_dives",
  "pillar": "D",
  "platform": "linkedin"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message"
}
```

---

### Generate Multi-Platform Content

#### POST `/api/content/generate-multi`

Generate content optimized for multiple platforms from a single idea.

**Request Body:**
```json
{
  "category": "build_logs",
  "topic": "Shipped new feature in 4 hours",
  "pillar": "C"
}
```

**Response:**
```json
{
  "success": true,
  "content": {
    "linkedin": "Generated LinkedIn post...",
    "twitter": "Generated Twitter thread...",
    "instagram": "Generated Instagram caption..."
  }
}
```

---

### Improve Content

#### POST `/api/content/improve`

Improve existing content based on feedback.

**Request Body:**
```json
{
  "content": "Original content here",
  "platform": "twitter",
  "feedback": "Make it more technical and add specific metrics"
}
```

**Response:**
```json
{
  "success": true,
  "improvedContent": "Improved content here..."
}
```

---

## Publishing

### Publish to Twitter

#### POST `/api/publish/twitter`

Publish a tweet or thread to Twitter/X.

**Request Body (Single Tweet):**
```json
{
  "content": "Your tweet content here",
  "mediaUrls": ["https://..."]
}
```

**Request Body (Thread):**
```json
{
  "threadTweets": [
    "Tweet 1 content",
    "Tweet 2 content",
    "Tweet 3 content"
  ]
}
```

**Response:**
```json
{
  "success": true,
  "tweetId": "1234567890",
  "url": "https://twitter.com/i/status/1234567890",
  "platform": "twitter"
}
```

---

### Publish to LinkedIn

#### POST `/api/publish/linkedin`

Publish a post to LinkedIn.

**Request Body:**
```json
{
  "content": "Your LinkedIn post content",
  "mediaUrns": ["urn:li:digitalmediaAsset:..."]
}
```

**Response:**
```json
{
  "success": true,
  "postId": "activity:1234567890",
  "url": "https://www.linkedin.com/feed/update/activity:1234567890"
}
```

---

### Publish to Instagram

#### POST `/api/publish/instagram`

Publish an image or video to Instagram.

**Request Body:**
```json
{
  "caption": "Your caption here",
  "mediaUrl": "https://...",
  "mediaType": "IMAGE"
}
```

**Response:**
```json
{
  "success": true,
  "postId": "123456789",
  "url": "https://www.instagram.com/p/ABC123/"
}
```

---

### Schedule Post

#### POST `/api/posts/schedule`

Schedule a post for future publishing.

**Request Body:**
```json
{
  "content": "Post content",
  "platforms": ["twitter", "linkedin"],
  "scheduledAt": "2025-01-20T10:00:00Z",
  "category": "technical_deep_dives",
  "pillar": "D"
}
```

**Response:**
```json
{
  "success": true,
  "postId": "uuid-here",
  "scheduledAt": "2025-01-20T10:00:00Z"
}
```

---

## Posts Management

### Get All Posts

#### GET `/api/posts`

Retrieve all posts for authenticated user.

**Query Parameters:**
- `status` (optional) - Filter by status: `draft`, `scheduled`, `published`, `failed`
- `category` (optional) - Filter by category
- `platform` (optional) - Filter by platform
- `limit` (optional) - Number of posts (default: 50)
- `offset` (optional) - Pagination offset

**Response:**
```json
{
  "success": true,
  "posts": [
    {
      "id": "uuid",
      "content": "Post content",
      "status": "published",
      "platforms": ["twitter", "linkedin"],
      "category": "build_logs",
      "createdAt": "2025-01-15T10:00:00Z",
      "publishedAt": "2025-01-15T11:00:00Z"
    }
  ],
  "total": 100
}
```

---

### Get Single Post

#### GET `/api/posts/:id`

Retrieve a specific post by ID.

**Response:**
```json
{
  "success": true,
  "post": {
    "id": "uuid",
    "content": "Post content",
    "status": "published",
    "platforms": ["twitter", "linkedin"],
    "category": "build_logs",
    "platformPosts": [
      {
        "platform": "twitter",
        "platformPostId": "1234567890",
        "url": "https://twitter.com/...",
        "status": "published"
      }
    ]
  }
}
```

---

### Update Post

#### PATCH `/api/posts/:id`

Update a post (only drafts and scheduled).

**Request Body:**
```json
{
  "content": "Updated content",
  "scheduledAt": "2025-01-21T10:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "post": {
    "id": "uuid",
    "content": "Updated content",
    "updatedAt": "2025-01-15T12:00:00Z"
  }
}
```

---

### Delete Post

#### DELETE `/api/posts/:id`

Delete a post (cannot delete published posts).

**Response:**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

---

## Content Calendar

### Get Calendar

#### GET `/api/calendar`

Get the 30-day content calendar.

**Query Parameters:**
- `week` (optional) - Filter by week number (1-4)
- `status` (optional) - Filter by status: `planned`, `created`, `scheduled`, `published`

**Response:**
```json
{
  "success": true,
  "calendar": [
    {
      "dayNumber": 1,
      "weekNumber": 1,
      "contentIdea": "Stack reveal",
      "contentDetails": "I've built 8 startups...",
      "category": "technical_deep_dives",
      "pillar": "A",
      "platforms": ["linkedin", "twitter"],
      "status": "planned"
    }
  ]
}
```

---

### Generate from Calendar

#### POST `/api/calendar/:dayNumber/generate`

Generate content for a specific calendar day.

**Response:**
```json
{
  "success": true,
  "content": {
    "linkedin": "Generated content...",
    "twitter": "Generated content..."
  },
  "dayNumber": 1
}
```

---

## Analytics

### Get Overview

#### GET `/api/analytics/overview`

Get analytics overview across all platforms.

**Query Parameters:**
- `startDate` (optional) - Start date (ISO 8601)
- `endDate` (optional) - End date (ISO 8601)

**Response:**
```json
{
  "success": true,
  "analytics": {
    "totalPosts": 30,
    "totalEngagement": 15000,
    "platformBreakdown": {
      "twitter": {
        "posts": 15,
        "impressions": 50000,
        "engagements": 2500
      },
      "linkedin": {
        "posts": 15,
        "impressions": 30000,
        "engagements": 1800
      }
    },
    "topPosts": [
      {
        "id": "uuid",
        "content": "Post content",
        "platform": "twitter",
        "engagements": 500
      }
    ]
  }
}
```

---

### Get Platform Analytics

#### GET `/api/analytics/:platform`

Get analytics for a specific platform.

**Response:**
```json
{
  "success": true,
  "platform": "twitter",
  "analytics": {
    "posts": 15,
    "impressions": 50000,
    "engagements": 2500,
    "followers": 1200,
    "engagementRate": 5.0,
    "topPosts": [...]
  }
}
```

---

## OAuth Integration

### Connect Account

#### GET `/api/auth/:platform`

Initiate OAuth flow for a platform.

**Example:**
```
GET /api/auth/twitter
```

Redirects to platform's OAuth authorization page.

---

### OAuth Callback

#### GET `/api/auth/callback/:platform`

Handle OAuth callback (automatically called by platform).

**Query Parameters (set by platform):**
- `code` - Authorization code
- `state` - State parameter

Redirects to dashboard with success/error message.

---

### Disconnect Account

#### DELETE `/api/auth/:platform`

Disconnect a social media account.

**Response:**
```json
{
  "success": true,
  "message": "Account disconnected"
}
```

---

### Get Connected Accounts

#### GET `/api/auth/accounts`

Get all connected social media accounts.

**Response:**
```json
{
  "success": true,
  "accounts": [
    {
      "platform": "twitter",
      "accountName": "Your Name",
      "accountHandle": "@yourhandle",
      "isActive": true,
      "connectedAt": "2025-01-15T10:00:00Z"
    }
  ]
}
```

---

## Brand Voice

### Get Brand Voice

#### GET `/api/brand-voice`

Get user's brand voice configuration.

**Response:**
```json
{
  "success": true,
  "brandVoice": {
    "positioningPhrase": "Building the future at 19-hour speed",
    "toneCharacteristics": {...},
    "narrativePillars": {...},
    "taglines": {...}
  }
}
```

---

### Update Brand Voice

#### PATCH `/api/brand-voice`

Update brand voice configuration.

**Request Body:**
```json
{
  "positioningPhrase": "New positioning phrase",
  "toneCharacteristics": {...}
}
```

**Response:**
```json
{
  "success": true,
  "brandVoice": {...}
}
```

---

## Error Codes

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (invalid parameters)
- `401` - Unauthorized (not authenticated)
- `403` - Forbidden (no permission)
- `404` - Not Found
- `429` - Too Many Requests (rate limited)
- `500` - Internal Server Error

### Error Response Format

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {...}
}
```

---

## Rate Limits

- **Content Generation:** 100 requests/hour per user
- **Publishing:** 50 requests/hour per user
- **Analytics:** 200 requests/hour per user

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642252800
```

---

## Webhooks (Future)

Webhook endpoints for real-time updates:

- `POST /api/webhooks/analytics` - Analytics updates
- `POST /api/webhooks/engagement` - Engagement notifications

---

## SDK Examples

### JavaScript/TypeScript

```typescript
const response = await fetch('/api/content/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    category: 'technical_deep_dives',
    topic: 'Building with Next.js',
    platform: 'linkedin'
  })
});

const data = await response.json();
```

### cURL

```bash
curl -X POST https://your-domain.com/api/content/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "category": "technical_deep_dives",
    "topic": "Building with Next.js",
    "platform": "linkedin"
  }'
```

---

**Need help?** Check the main README.md or create an issue on GitHub.

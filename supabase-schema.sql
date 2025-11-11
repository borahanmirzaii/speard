-- Supabase Database Schema for Social Content Creator App
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension (if not already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Social Accounts Table
-- Stores connected social media accounts with encrypted OAuth tokens
CREATE TABLE IF NOT EXISTS social_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('twitter', 'linkedin', 'youtube', 'instagram', 'tiktok')),
  account_name TEXT,
  account_handle TEXT,
  account_id TEXT, -- Platform-specific user ID
  profile_image_url TEXT,
  access_token TEXT, -- Encrypted
  refresh_token TEXT, -- Encrypted
  token_expires_at TIMESTAMPTZ,
  scope TEXT, -- OAuth scopes granted
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, platform, account_id)
);

-- Posts Table
-- Main table for storing post content and metadata
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT,
  content TEXT NOT NULL,
  media_urls TEXT[], -- Array of URLs for images/videos
  media_type TEXT, -- 'image', 'video', 'carousel', 'none'
  platforms TEXT[] NOT NULL, -- Array of platform names ['twitter', 'linkedin', etc.]
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'publishing', 'published', 'failed', 'partially_published')),
  scheduled_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  metadata JSONB DEFAULT '{}', -- Platform-specific metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Platform Posts Table
-- Tracks individual platform publishes for each post
CREATE TABLE IF NOT EXISTS platform_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  social_account_id UUID REFERENCES social_accounts(id) ON DELETE CASCADE NOT NULL,
  platform TEXT NOT NULL,
  platform_post_id TEXT, -- ID from the platform (tweet ID, post ID, etc.)
  platform_url TEXT, -- URL to the published post
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'publishing', 'published', 'failed')),
  error_message TEXT,
  retry_count INTEGER DEFAULT 0,
  metadata JSONB DEFAULT '{}', -- Platform-specific response data
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Analytics Table (optional - for caching platform analytics)
CREATE TABLE IF NOT EXISTS post_analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  platform_post_id UUID REFERENCES platform_posts(id) ON DELETE CASCADE NOT NULL,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  clicks INTEGER DEFAULT 0,
  engagement_rate DECIMAL(5,2),
  fetched_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(platform_post_id, fetched_at)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_social_accounts_user_id ON social_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_social_accounts_platform ON social_accounts(platform);
CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
CREATE INDEX IF NOT EXISTS idx_posts_scheduled_at ON posts(scheduled_at);
CREATE INDEX IF NOT EXISTS idx_platform_posts_post_id ON platform_posts(post_id);
CREATE INDEX IF NOT EXISTS idx_platform_posts_status ON platform_posts(status);
CREATE INDEX IF NOT EXISTS idx_post_analytics_platform_post_id ON post_analytics(platform_post_id);

-- Enable Row Level Security (RLS)
ALTER TABLE social_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for social_accounts
CREATE POLICY "Users can view own social accounts"
  ON social_accounts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own social accounts"
  ON social_accounts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own social accounts"
  ON social_accounts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own social accounts"
  ON social_accounts FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for posts
CREATE POLICY "Users can view own posts"
  ON posts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own posts"
  ON posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts"
  ON posts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts"
  ON posts FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for platform_posts
CREATE POLICY "Users can view platform posts for their posts"
  ON platform_posts FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = platform_posts.post_id
      AND posts.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert platform posts for their posts"
  ON platform_posts FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = platform_posts.post_id
      AND posts.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update platform posts for their posts"
  ON platform_posts FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = platform_posts.post_id
      AND posts.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete platform posts for their posts"
  ON platform_posts FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = platform_posts.post_id
      AND posts.user_id = auth.uid()
    )
  );

-- RLS Policies for post_analytics
CREATE POLICY "Users can view analytics for their platform posts"
  ON post_analytics FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM platform_posts
      JOIN posts ON posts.id = platform_posts.post_id
      WHERE platform_posts.id = post_analytics.platform_post_id
      AND posts.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert analytics for their platform posts"
  ON post_analytics FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM platform_posts
      JOIN posts ON posts.id = platform_posts.post_id
      WHERE platform_posts.id = post_analytics.platform_post_id
      AND posts.user_id = auth.uid()
    )
  );

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_social_accounts_updated_at BEFORE UPDATE ON social_accounts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_platform_posts_updated_at BEFORE UPDATE ON platform_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Storage bucket for media files (run this in Supabase Dashboard or via client)
-- This is a comment for reference - create bucket via Supabase Dashboard:
-- Bucket name: post-media
-- Public: false
-- Allowed MIME types: image/*, video/*
-- File size limit: 100MB

-- Storage RLS policies (apply via Supabase Dashboard)
-- Allow users to upload their own media
-- Allow users to view their own media
-- Allow users to delete their own media

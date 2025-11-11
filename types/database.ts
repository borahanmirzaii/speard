// TypeScript types for Supabase database schema

export type Platform = 'twitter' | 'linkedin' | 'youtube' | 'instagram' | 'tiktok';

export type PostStatus = 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed' | 'partially_published';

export type PlatformPostStatus = 'pending' | 'publishing' | 'published' | 'failed';

export type MediaType = 'image' | 'video' | 'carousel' | 'none';

export interface SocialAccount {
  id: string;
  user_id: string;
  platform: Platform;
  account_name: string | null;
  account_handle: string | null;
  account_id: string | null;
  profile_image_url: string | null;
  access_token: string | null;
  refresh_token: string | null;
  token_expires_at: string | null;
  scope: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: string;
  user_id: string;
  title: string | null;
  content: string;
  media_urls: string[] | null;
  media_type: MediaType | null;
  platforms: Platform[];
  status: PostStatus;
  scheduled_at: string | null;
  published_at: string | null;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface PlatformPost {
  id: string;
  post_id: string;
  social_account_id: string;
  platform: Platform;
  platform_post_id: string | null;
  platform_url: string | null;
  status: PlatformPostStatus;
  error_message: string | null;
  retry_count: number;
  metadata: Record<string, any>;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PostAnalytics {
  id: string;
  platform_post_id: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  engagement_rate: number | null;
  fetched_at: string;
  created_at: string;
}

// Database interface for type-safe queries
export interface Database {
  public: {
    Tables: {
      social_accounts: {
        Row: SocialAccount;
        Insert: Omit<SocialAccount, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<SocialAccount, 'id' | 'created_at' | 'updated_at'>>;
      };
      posts: {
        Row: Post;
        Insert: Omit<Post, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Post, 'id' | 'created_at' | 'updated_at'>>;
      };
      platform_posts: {
        Row: PlatformPost;
        Insert: Omit<PlatformPost, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<PlatformPost, 'id' | 'created_at' | 'updated_at'>>;
      };
      post_analytics: {
        Row: PostAnalytics;
        Insert: Omit<PostAnalytics, 'id' | 'created_at'>;
        Update: Partial<Omit<PostAnalytics, 'id' | 'created_at'>>;
      };
    };
  };
}

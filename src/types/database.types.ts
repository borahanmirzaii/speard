export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      social_accounts: {
        Row: {
          id: string;
          user_id: string;
          platform: 'twitter' | 'linkedin' | 'youtube' | 'instagram' | 'tiktok';
          account_name: string | null;
          access_token: string;
          refresh_token: string | null;
          token_expires_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          platform: 'twitter' | 'linkedin' | 'youtube' | 'instagram' | 'tiktok';
          account_name?: string | null;
          access_token: string;
          refresh_token?: string | null;
          token_expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          platform?: 'twitter' | 'linkedin' | 'youtube' | 'instagram' | 'tiktok';
          account_name?: string | null;
          access_token?: string;
          refresh_token?: string | null;
          token_expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          user_id: string;
          content: string;
          media_urls: string[];
          platforms: string[];
          status: 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed';
          scheduled_at: string | null;
          published_at: string | null;
          created_at: string;
          updated_at: string;
          content_category: string | null;
          content_pillar: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          content: string;
          media_urls?: string[];
          platforms?: string[];
          status?: 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed';
          scheduled_at?: string | null;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
          content_category?: string | null;
          content_pillar?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          content?: string;
          media_urls?: string[];
          platforms?: string[];
          status?: 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed';
          scheduled_at?: string | null;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
          content_category?: string | null;
          content_pillar?: string | null;
        };
      };
      platform_posts: {
        Row: {
          id: string;
          post_id: string;
          platform: string;
          platform_post_id: string | null;
          status: 'pending' | 'publishing' | 'published' | 'failed';
          error_message: string | null;
          published_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          platform: string;
          platform_post_id?: string | null;
          status?: 'pending' | 'publishing' | 'published' | 'failed';
          error_message?: string | null;
          published_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          post_id?: string;
          platform?: string;
          platform_post_id?: string | null;
          status?: 'pending' | 'publishing' | 'published' | 'failed';
          error_message?: string | null;
          published_at?: string | null;
          created_at?: string;
        };
      };
      content_templates: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          category: string;
          pillar: string;
          template_content: string;
          variables: Json;
          platform_optimizations: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          category: string;
          pillar: string;
          template_content: string;
          variables?: Json;
          platform_optimizations?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          category?: string;
          pillar?: string;
          template_content?: string;
          variables?: Json;
          platform_optimizations?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      brand_voice: {
        Row: {
          id: string;
          user_id: string;
          positioning_phrase: string;
          tone_characteristics: Json;
          narrative_pillars: Json;
          taglines: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          positioning_phrase: string;
          tone_characteristics?: Json;
          narrative_pillars?: Json;
          taglines?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          positioning_phrase?: string;
          tone_characteristics?: Json;
          narrative_pillars?: Json;
          taglines?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      content_calendar: {
        Row: {
          id: string;
          user_id: string;
          day_number: number;
          week_number: number;
          content_idea: string;
          category: string;
          platforms: string[];
          scheduled_time: string | null;
          post_id: string | null;
          status: 'planned' | 'created' | 'scheduled' | 'published';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          day_number: number;
          week_number: number;
          content_idea: string;
          category: string;
          platforms?: string[];
          scheduled_time?: string | null;
          post_id?: string | null;
          status?: 'planned' | 'created' | 'scheduled' | 'published';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          day_number?: number;
          week_number?: number;
          content_idea?: string;
          category?: string;
          platforms?: string[];
          scheduled_time?: string | null;
          post_id?: string | null;
          status?: 'planned' | 'created' | 'scheduled' | 'published';
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// OAuth types and interfaces
import type { Platform } from './database';

export interface OAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  scope: string[];
  authorizationEndpoint: string;
  tokenEndpoint: string;
  usesPKCE?: boolean;
}

export interface OAuthTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  token_type: string;
  scope?: string;
}

export interface OAuthState {
  platform: Platform;
  userId: string;
  codeVerifier?: string;
  state: string;
}

export interface PlatformConfig {
  twitter: OAuthConfig;
  linkedin: OAuthConfig;
  youtube: OAuthConfig;
  instagram: OAuthConfig;
  tiktok: OAuthConfig;
}

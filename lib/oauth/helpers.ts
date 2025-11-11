// OAuth helper utilities
import crypto from 'crypto';
import type { Platform } from '@/types/database';
import type { OAuthState } from '@/types/oauth';
import { getOAuthConfig } from './config';

/**
 * Generates a random state string for OAuth CSRF protection
 */
export function generateState(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Generates PKCE code verifier
 */
export function generateCodeVerifier(): string {
  return crypto.randomBytes(32).toString('base64url');
}

/**
 * Generates PKCE code challenge from verifier
 */
export function generateCodeChallenge(verifier: string): string {
  return crypto
    .createHash('sha256')
    .update(verifier)
    .digest('base64url');
}

/**
 * Creates OAuth authorization URL for a platform
 */
export function createAuthorizationUrl(
  platform: Platform,
  userId: string
): { url: string; state: OAuthState } {
  const config = getOAuthConfig(platform);
  const state = generateState();
  const oauthState: OAuthState = {
    platform,
    userId,
    state,
  };

  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: 'code',
    scope: config.scope.join(' '),
    state: state,
  });

  // Add PKCE parameters if required
  if (config.usesPKCE) {
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = generateCodeChallenge(codeVerifier);

    params.append('code_challenge', codeChallenge);
    params.append('code_challenge_method', 'S256');

    oauthState.codeVerifier = codeVerifier;
  }

  // Platform-specific adjustments
  if (platform === 'twitter') {
    params.delete('response_type');
    params.append('response_type', 'code');
  }

  if (platform === 'youtube') {
    params.append('access_type', 'offline');
    params.append('prompt', 'consent');
  }

  const url = `${config.authorizationEndpoint}?${params.toString()}`;

  return { url, state: oauthState };
}

/**
 * Exchanges authorization code for access token
 */
export async function exchangeCodeForToken(
  platform: Platform,
  code: string,
  codeVerifier?: string
): Promise<{
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  scope?: string;
}> {
  const config = getOAuthConfig(platform);

  const body = new URLSearchParams({
    grant_type: 'authorization_code',
    code,
    redirect_uri: config.redirectUri,
    client_id: config.clientId,
    client_secret: config.clientSecret,
  });

  // Add PKCE code verifier if required
  if (config.usesPKCE && codeVerifier) {
    body.append('code_verifier', codeVerifier);
  }

  const response = await fetch(config.tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error(`Token exchange failed for ${platform}:`, error);
    throw new Error(`Failed to exchange code for token: ${response.statusText}`);
  }

  const data = await response.json();

  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_in: data.expires_in,
    scope: data.scope,
  };
}

/**
 * Refreshes an OAuth token
 */
export async function refreshAccessToken(
  platform: Platform,
  refreshToken: string
): Promise<{
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
}> {
  const config = getOAuthConfig(platform);

  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
    client_id: config.clientId,
    client_secret: config.clientSecret,
  });

  const response = await fetch(config.tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error(`Token refresh failed for ${platform}:`, error);
    throw new Error(`Failed to refresh token: ${response.statusText}`);
  }

  const data = await response.json();

  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token || refreshToken, // Some platforms don't return new refresh token
    expires_in: data.expires_in,
  };
}

/**
 * Checks if token is expired or will expire soon
 */
export function isTokenExpired(expiresAt: string | null, bufferMinutes: number = 5): boolean {
  if (!expiresAt) return false;

  const expiryTime = new Date(expiresAt).getTime();
  const now = Date.now();
  const buffer = bufferMinutes * 60 * 1000;

  return expiryTime - now < buffer;
}

/**
 * Calculates token expiry timestamp
 */
export function calculateExpiryTimestamp(expiresIn: number): string {
  const now = new Date();
  const expiryDate = new Date(now.getTime() + expiresIn * 1000);
  return expiryDate.toISOString();
}

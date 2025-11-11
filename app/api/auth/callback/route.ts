// Generic OAuth callback handler for all platforms
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { exchangeCodeForToken, calculateExpiryTimestamp } from '@/lib/oauth/helpers';
import { encryptToken } from '@/lib/utils/encryption';
import { cookies } from 'next/headers';
import type { OAuthState } from '@/types/oauth';
import type { Platform } from '@/types/database';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get('code');
    const stateParam = searchParams.get('state');
    const error = searchParams.get('error');

    // Check for OAuth error
    if (error) {
      console.error('OAuth error:', error);
      return NextResponse.redirect(
        new URL(`/dashboard?error=${error}`, request.url)
      );
    }

    if (!code || !stateParam) {
      return NextResponse.redirect(
        new URL('/dashboard?error=missing_code', request.url)
      );
    }

    // Retrieve and validate state
    const cookieStore = await cookies();
    const stateCookie = cookieStore.get('oauth_state');

    if (!stateCookie) {
      return NextResponse.redirect(
        new URL('/dashboard?error=invalid_state', request.url)
      );
    }

    const oauthState: OAuthState = JSON.parse(stateCookie.value);

    // Validate state matches
    if (oauthState.state !== stateParam) {
      return NextResponse.redirect(
        new URL('/dashboard?error=state_mismatch', request.url)
      );
    }

    const { platform, userId, codeVerifier } = oauthState;

    // Exchange code for token
    const tokenResponse = await exchangeCodeForToken(
      platform,
      code,
      codeVerifier
    );

    // Get user profile from platform
    const profileData = await fetchPlatformProfile(
      platform,
      tokenResponse.access_token
    );

    // Calculate token expiry
    const tokenExpiresAt = tokenResponse.expires_in
      ? calculateExpiryTimestamp(tokenResponse.expires_in)
      : null;

    // Store in database
    const supabase = await createClient();

    const { error: dbError } = await supabase
      .from('social_accounts')
      .upsert(
        {
          user_id: userId,
          platform,
          account_name: profileData.name,
          account_handle: profileData.username,
          account_id: profileData.id,
          profile_image_url: profileData.profile_image,
          access_token: encryptToken(tokenResponse.access_token),
          refresh_token: encryptToken(tokenResponse.refresh_token),
          token_expires_at: tokenExpiresAt,
          scope: tokenResponse.scope || '',
          is_active: true,
        },
        {
          onConflict: 'user_id,platform,account_id',
        }
      );

    if (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.redirect(
        new URL('/dashboard?error=db_error', request.url)
      );
    }

    // Clear the state cookie
    cookieStore.delete('oauth_state');

    // Redirect to dashboard with success
    return NextResponse.redirect(
      new URL(`/dashboard?success=${platform}_connected`, request.url)
    );
  } catch (error) {
    console.error('OAuth callback error:', error);
    return NextResponse.redirect(
      new URL('/dashboard?error=callback_failed', request.url)
    );
  }
}

/**
 * Fetches user profile from the platform
 */
async function fetchPlatformProfile(
  platform: Platform,
  accessToken: string
): Promise<{
  id: string;
  name: string;
  username: string;
  profile_image: string;
}> {
  switch (platform) {
    case 'twitter':
      return await fetchTwitterProfile(accessToken);
    case 'linkedin':
      return await fetchLinkedInProfile(accessToken);
    case 'youtube':
      return await fetchYouTubeProfile(accessToken);
    case 'instagram':
      return await fetchInstagramProfile(accessToken);
    case 'tiktok':
      return await fetchTikTokProfile(accessToken);
    default:
      throw new Error(`Unsupported platform: ${platform}`);
  }
}

async function fetchTwitterProfile(accessToken: string) {
  const response = await fetch(
    'https://api.twitter.com/2/users/me?user.fields=profile_image_url,username',
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch Twitter profile');
  }

  const data = await response.json();
  return {
    id: data.data.id,
    name: data.data.name,
    username: data.data.username,
    profile_image: data.data.profile_image_url,
  };
}

async function fetchLinkedInProfile(accessToken: string) {
  const response = await fetch('https://api.linkedin.com/v2/userinfo', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch LinkedIn profile');
  }

  const data = await response.json();
  return {
    id: data.sub,
    name: data.name,
    username: data.email || data.sub,
    profile_image: data.picture || '',
  };
}

async function fetchYouTubeProfile(accessToken: string) {
  const response = await fetch(
    'https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true',
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch YouTube profile');
  }

  const data = await response.json();
  const channel = data.items[0];

  return {
    id: channel.id,
    name: channel.snippet.title,
    username: channel.snippet.customUrl || channel.id,
    profile_image: channel.snippet.thumbnails.default.url,
  };
}

async function fetchInstagramProfile(accessToken: string) {
  const response = await fetch(
    `https://graph.facebook.com/v18.0/me?fields=id,name,username,picture&access_token=${accessToken}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch Instagram profile');
  }

  const data = await response.json();
  return {
    id: data.id,
    name: data.name,
    username: data.username || data.id,
    profile_image: data.picture?.data?.url || '',
  };
}

async function fetchTikTokProfile(accessToken: string) {
  const response = await fetch(
    'https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name,avatar_url',
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch TikTok profile');
  }

  const data = await response.json();
  return {
    id: data.data.user.open_id,
    name: data.data.user.display_name,
    username: data.data.user.display_name,
    profile_image: data.data.user.avatar_url,
  };
}

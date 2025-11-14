// LinkedIn API Client for publishing posts
// Note: LinkedIn API requires business verification for some features

interface LinkedInCredentials {
  accessToken: string;
  personUrn: string; // LinkedIn person identifier
}

export class LinkedInClient {
  private accessToken: string;
  private personUrn: string;
  private baseUrl = 'https://api.linkedin.com/v2';

  constructor(credentials: LinkedInCredentials) {
    this.accessToken = credentials.accessToken;
    this.personUrn = credentials.personUrn;
  }

  async createPost(content: string, mediaUrns?: string[]): Promise<any> {
    try {
      const postData = {
        author: this.personUrn,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: {
              text: content,
            },
            shareMediaCategory: mediaUrns && mediaUrns.length > 0 ? 'IMAGE' : 'NONE',
            ...(mediaUrns &&
              mediaUrns.length > 0 && {
                media: mediaUrns.map((urn) => ({
                  status: 'READY',
                  media: urn,
                })),
              }),
          },
        },
        visibility: {
          'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC',
        },
      };

      const response = await fetch(`${this.baseUrl}/ugcPosts`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
          'X-Restli-Protocol-Version': '2.0.0',
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create LinkedIn post');
      }

      const result = await response.json();

      return {
        success: true,
        postId: result.id,
        url: `https://www.linkedin.com/feed/update/${result.id}`,
      };
    } catch (error: any) {
      console.error('LinkedIn posting error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async uploadImage(imageBuffer: Buffer): Promise<string | null> {
    try {
      // Step 1: Register upload
      const registerResponse = await fetch(
        `${this.baseUrl}/assets?action=registerUpload`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            registerUploadRequest: {
              recipes: ['urn:li:digitalmediaRecipe:feedshare-image'],
              owner: this.personUrn,
              serviceRelationships: [
                {
                  relationshipType: 'OWNER',
                  identifier: 'urn:li:userGeneratedContent',
                },
              ],
            },
          }),
        }
      );

      const registerData = await registerResponse.json();
      const uploadUrl = registerData.value.uploadMechanism[
        'com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest'
      ].uploadUrl;
      const asset = registerData.value.asset;

      // Step 2: Upload image
      await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
        body: imageBuffer,
      });

      return asset;
    } catch (error: any) {
      console.error('LinkedIn image upload error:', error);
      return null;
    }
  }

  async getProfile(): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/me`, {
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
      });

      const data = await response.json();

      return {
        id: data.id,
        firstName: data.localizedFirstName,
        lastName: data.localizedLastName,
      };
    } catch (error: any) {
      console.error('LinkedIn profile error:', error);
      return null;
    }
  }

  // OAuth methods
  static getAuthUrl(): string {
    const clientId = process.env.LINKEDIN_CLIENT_ID!;
    const redirectUri = `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback/linkedin`;
    const scope = 'r_liteprofile w_member_social';
    const state = Math.random().toString(36).substring(7); // Generate random state

    return `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&scope=${encodeURIComponent(scope)}&state=${state}`;
  }

  static async handleCallback(code: string): Promise<{
    accessToken: string;
    expiresIn: number;
  } | null> {
    try {
      const response = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code,
          client_id: process.env.LINKEDIN_CLIENT_ID!,
          client_secret: process.env.LINKEDIN_CLIENT_SECRET!,
          redirect_uri: `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback/linkedin`,
        }),
      });

      const data = await response.json();

      return {
        accessToken: data.access_token,
        expiresIn: data.expires_in,
      };
    } catch (error: any) {
      console.error('LinkedIn OAuth callback error:', error);
      return null;
    }
  }
}

export default LinkedInClient;

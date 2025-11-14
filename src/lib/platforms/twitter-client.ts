import { TwitterApi } from 'twitter-api-v2';

interface TwitterCredentials {
  accessToken: string;
  accessSecret: string;
}

export class TwitterClient {
  private client: TwitterApi;

  constructor(credentials: TwitterCredentials) {
    this.client = new TwitterApi({
      appKey: process.env.TWITTER_CLIENT_ID!,
      appSecret: process.env.TWITTER_CLIENT_SECRET!,
      accessToken: credentials.accessToken,
      accessSecret: credentials.accessSecret,
    });
  }

  async postTweet(content: string, mediaIds?: string[]): Promise<any> {
    try {
      const tweet = await this.client.v2.tweet({
        text: content,
        ...(mediaIds && mediaIds.length > 0 && { media: { media_ids: mediaIds } }),
      });

      return {
        success: true,
        tweetId: tweet.data.id,
        url: `https://twitter.com/i/status/${tweet.data.id}`,
      };
    } catch (error: any) {
      console.error('Twitter posting error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async postThread(tweets: string[]): Promise<any> {
    try {
      const results = [];
      let replyToId: string | undefined;

      for (const tweetText of tweets) {
        const tweet = await this.client.v2.tweet({
          text: tweetText,
          ...(replyToId && { reply: { in_reply_to_tweet_id: replyToId } }),
        });

        results.push({
          id: tweet.data.id,
          text: tweet.data.text,
        });

        replyToId = tweet.data.id;

        // Rate limiting: Wait 1 second between tweets
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      return {
        success: true,
        threadId: results[0].id,
        url: `https://twitter.com/i/status/${results[0].id}`,
        tweets: results,
      };
    } catch (error: any) {
      console.error('Twitter thread posting error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async uploadMedia(imageBuffer: Buffer): Promise<string | null> {
    try {
      const mediaId = await this.client.v1.uploadMedia(imageBuffer, {
        mimeType: 'image/jpeg',
      });
      return mediaId;
    } catch (error: any) {
      console.error('Twitter media upload error:', error);
      return null;
    }
  }

  async getAccountInfo(): Promise<any> {
    try {
      const user = await this.client.v2.me();
      return {
        id: user.data.id,
        username: user.data.username,
        name: user.data.name,
      };
    } catch (error: any) {
      console.error('Twitter account info error:', error);
      return null;
    }
  }

  // OAuth 2.0 methods
  static getAuthUrl(): string {
    const client = new TwitterApi({
      clientId: process.env.TWITTER_CLIENT_ID!,
      clientSecret: process.env.TWITTER_CLIENT_SECRET!,
    });

    const { url, codeVerifier, state } = client.generateOAuth2AuthLink(
      `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback/twitter`,
      { scope: ['tweet.read', 'tweet.write', 'users.read', 'offline.access'] }
    );

    // Store codeVerifier and state in session/database for verification
    return url;
  }

  static async handleCallback(
    code: string,
    codeVerifier: string
  ): Promise<{ accessToken: string; refreshToken: string } | null> {
    try {
      const client = new TwitterApi({
        clientId: process.env.TWITTER_CLIENT_ID!,
        clientSecret: process.env.TWITTER_CLIENT_SECRET!,
      });

      const {
        client: loggedClient,
        accessToken,
        refreshToken,
      } = await client.loginWithOAuth2({
        code,
        codeVerifier,
        redirectUri: `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback/twitter`,
      });

      return {
        accessToken: accessToken!,
        refreshToken: refreshToken!,
      };
    } catch (error: any) {
      console.error('Twitter OAuth callback error:', error);
      return null;
    }
  }

  static async refreshAccessToken(refreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
  } | null> {
    try {
      const client = new TwitterApi({
        clientId: process.env.TWITTER_CLIENT_ID!,
        clientSecret: process.env.TWITTER_CLIENT_SECRET!,
      });

      const {
        client: refreshedClient,
        accessToken,
        refreshToken: newRefreshToken,
      } = await client.refreshOAuth2Token(refreshToken);

      return {
        accessToken: accessToken!,
        refreshToken: newRefreshToken!,
      };
    } catch (error: any) {
      console.error('Twitter token refresh error:', error);
      return null;
    }
  }
}

export default TwitterClient;

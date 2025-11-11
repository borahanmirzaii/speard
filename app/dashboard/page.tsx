import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch connected social accounts
  const { data: socialAccounts } = await supabase
    .from('social_accounts')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_active', true);

  // Fetch recent posts
  const { data: recentPosts } = await supabase
    .from('posts')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5);

  const platforms = [
    { id: 'twitter', name: 'X (Twitter)', icon: '𝕏', color: 'bg-black' },
    { id: 'linkedin', name: 'LinkedIn', icon: 'in', color: 'bg-blue-600' },
    { id: 'youtube', name: 'YouTube', icon: '▶', color: 'bg-red-600' },
    { id: 'instagram', name: 'Instagram', icon: '📷', color: 'bg-pink-600' },
    { id: 'tiktok', name: 'TikTok', icon: '♪', color: 'bg-black' },
  ];

  const connectedPlatforms = new Set(
    socialAccounts?.map((account) => account.platform) || []
  );

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Manage your social media presence.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Quick Actions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Link href="/create">
              <Button className="w-full" size="lg">
                Create New Post
              </Button>
            </Link>
            <Link href="/analytics">
              <Button className="w-full" size="lg" variant="outline">
                View Analytics
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Stats Card */}
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Connected Accounts
              </p>
              <p className="text-3xl font-bold">
                {socialAccounts?.length || 0}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Posts</p>
              <p className="text-3xl font-bold">{recentPosts?.length || 0}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Connected Platforms */}
      <div className="mt-8">
        <h2 className="mb-4 text-2xl font-semibold">Connected Platforms</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {platforms.map((platform) => {
            const isConnected = connectedPlatforms.has(platform.id);
            const account = socialAccounts?.find(
              (acc) => acc.platform === platform.id
            );

            return (
              <Card key={platform.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${platform.color} text-2xl text-white`}
                    >
                      {platform.icon}
                    </div>
                    <h3 className="mb-1 font-semibold">{platform.name}</h3>
                    {isConnected ? (
                      <>
                        <p className="mb-3 text-xs text-muted-foreground">
                          {account?.account_handle || 'Connected'}
                        </p>
                        <p className="text-xs text-green-600">✓ Connected</p>
                      </>
                    ) : (
                      <>
                        <p className="mb-3 text-xs text-muted-foreground">
                          Not connected
                        </p>
                        <Link href={`/api/auth/${platform.id}`}>
                          <Button size="sm" variant="outline">
                            Connect
                          </Button>
                        </Link>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Posts */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Recent Posts</h2>
          <Link href="/posts">
            <Button variant="ghost">View All</Button>
          </Link>
        </div>

        {recentPosts && recentPosts.length > 0 ? (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {post.title && (
                        <h3 className="mb-1 font-semibold">{post.title}</h3>
                      )}
                      <p className="mb-2 line-clamp-2 text-sm text-muted-foreground">
                        {post.content}
                      </p>
                      <div className="flex gap-2">
                        {post.platforms?.map((platform: string) => (
                          <span
                            key={platform}
                            className="inline-flex items-center rounded-full bg-secondary px-2 py-1 text-xs"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${
                        post.status === 'published'
                          ? 'bg-green-100 text-green-700'
                          : post.status === 'scheduled'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">
                No posts yet. Create your first post to get started!
              </p>
              <Link href="/create">
                <Button className="mt-4">Create Post</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

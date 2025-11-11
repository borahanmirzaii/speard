import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-2xl font-bold">Social Content Creator</h1>
          <nav className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h2 className="mb-4 text-5xl font-bold tracking-tight">
            Manage All Your Social Media
            <br />
            From One Place
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
            Create, schedule, and publish content to X (Twitter), LinkedIn,
            YouTube, Instagram, and TikTok - all from a single platform.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg">Go to Dashboard</Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </section>

        <section className="border-t bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <h3 className="mb-12 text-center text-3xl font-bold">
              Supported Platforms
            </h3>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
              {[
                { name: 'X (Twitter)', icon: '𝕏' },
                { name: 'LinkedIn', icon: 'in' },
                { name: 'YouTube', icon: '▶' },
                { name: 'Instagram', icon: '📷' },
                { name: 'TikTok', icon: '♪' },
              ].map((platform) => (
                <div
                  key={platform.name}
                  className="flex flex-col items-center rounded-lg border bg-card p-6"
                >
                  <span className="mb-2 text-4xl">{platform.icon}</span>
                  <span className="text-sm font-medium">{platform.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h3 className="mb-12 text-center text-3xl font-bold">Features</h3>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-lg border bg-card p-6">
                <h4 className="mb-2 text-xl font-semibold">
                  AI-Powered Content
                </h4>
                <p className="text-muted-foreground">
                  Generate engaging content with AI assistance for all your
                  social platforms.
                </p>
              </div>
              <div className="rounded-lg border bg-card p-6">
                <h4 className="mb-2 text-xl font-semibold">
                  Smart Scheduling
                </h4>
                <p className="text-muted-foreground">
                  Schedule posts across platforms with an intuitive calendar
                  interface.
                </p>
              </div>
              <div className="rounded-lg border bg-card p-6">
                <h4 className="mb-2 text-xl font-semibold">
                  Analytics Dashboard
                </h4>
                <p className="text-muted-foreground">
                  Track engagement and performance metrics across all platforms
                  in one place.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Social Content Creator - Multi-Platform Social Media Management</p>
        </div>
      </footer>
    </div>
  );
}

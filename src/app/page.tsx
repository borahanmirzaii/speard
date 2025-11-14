import Link from 'next/link';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function Home() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white mb-6">
            Social Branding Pipeline
          </h1>
          <p className="text-2xl text-purple-200 mb-4">
            Build Your Brand at 19-Hour Speed
          </p>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            AI-powered content creation and multi-platform publishing system for technical founders.
            Ship content daily, grow your audience, build in public.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition"
            >
              Get Started
            </Link>
            <Link
              href="/auth/login"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-semibold text-lg transition"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-bold text-white mb-3">📅 30-Day Content Calendar</h3>
            <p className="text-gray-300">
              Pre-planned content strategy with 6 core pillars. Never run out of ideas.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-bold text-white mb-3">🤖 AI Content Generation</h3>
            <p className="text-gray-300">
              Generate posts aligned with your brand voice. Technical but accessible.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-bold text-white mb-3">🚀 Multi-Platform Publishing</h3>
            <p className="text-gray-300">
              Publish to Twitter, LinkedIn, Instagram, YouTube, and TikTok from one place.
            </p>
          </div>
        </div>

        {/* Content Categories */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            6 Core Content Categories
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-purple-500/30 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Build Logs (25%)</h4>
              <p className="text-gray-400 text-sm">Daily progress, behind-the-scenes</p>
            </div>
            <div className="border border-purple-500/30 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Technical Deep Dives (20%)</h4>
              <p className="text-gray-400 text-sm">Architecture, tutorials, code</p>
            </div>
            <div className="border border-purple-500/30 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Founder Wisdom (20%)</h4>
              <p className="text-gray-400 text-sm">Lessons, strategies, insights</p>
            </div>
            <div className="border border-purple-500/30 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Tool Reviews (15%)</h4>
              <p className="text-gray-400 text-sm">Stack comparisons, tool tips</p>
            </div>
            <div className="border border-purple-500/30 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Dubai Tech (10%)</h4>
              <p className="text-gray-400 text-sm">Ecosystem insights, events</p>
            </div>
            <div className="border border-purple-500/30 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-purple-300 mb-2">Personal AGI (10%)</h4>
              <p className="text-gray-400 text-sm">Automation, AI systems</p>
            </div>
          </div>
        </div>

        {/* Brand Narrative Pillars */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-8">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            Brand Narrative Pillars
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="text-xl font-semibold text-white mb-2">A: The 0.01% Builder</h4>
              <p className="text-gray-300">Mastered modern stack, built 8 startups, Dubai positioning</p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="text-xl font-semibold text-white mb-2">B: ADHD-Powered System Builder</h4>
              <p className="text-gray-300">Building personal AGI, turning chaos into advantage</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="text-xl font-semibold text-white mb-2">C: Transparent Execution Machine</h4>
              <p className="text-gray-300">Building in public, sharing real metrics and challenges</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <h4 className="text-xl font-semibold text-white mb-2">D: Technical Authority</h4>
              <p className="text-gray-300">Deep technical expertise, AI agents, full-stack mastery</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

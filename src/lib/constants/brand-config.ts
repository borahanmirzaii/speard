// Brand Configuration based on the Social Branding Strategy

export const BRAND_CONFIG = {
  positioning: {
    primary: 'Building the future at 19-hour speed. AI systems, real execution, no excuses.',
    alternatives: [
      'Senior fullstack, AI agent architect, zero-to-one builder',
      '19-hour execution machine. Building AGI + startups in Dubai.',
      'Mastering the stack, shipping the future, documenting the chaos',
    ],
  },

  voice: {
    technical_but_accessible: {
      description: 'Explain complex architectures simply. Use analogies. No unnecessary jargon.',
      priority: 1,
    },
    high_energy_execution: {
      description: 'Short sentences. Action verbs. Numbers and metrics. Show momentum.',
      priority: 2,
    },
    radically_transparent: {
      description: 'Share failures alongside wins. Document struggles. Show the real process.',
      priority: 3,
    },
    future_forward_visionary: {
      description: 'Talk about building toward generational wealth. Reference AGI, automation.',
      priority: 4,
    },
    founder_level_authority: {
      description: "Speak as someone who's built 8 startups. You've earned the right.",
      priority: 5,
    },
    practical_wisdom: {
      description: 'Every post should teach something actionable. Real knowledge.',
      priority: 6,
    },
  },

  narrativePillars: {
    A: {
      name: 'The 0.01% Builder Origin Story',
      description: 'Mastered modern stack (Next.js, Supabase, Google Cloud, Rust, Flutter, n8n). Built 8 startups + 15 freelancer projects. Dubai tech ecosystem positioning. Mac M4 Max + Starlink setup. 19 hours/day capacity.',
      emoji: '🚀',
    },
    B: {
      name: 'The ADHD-Powered System Builder',
      description: 'Struggle with perfectionism and too many ideas. Thrive with clear structure. Building personal AGI operating system. Turning chaos into competitive advantage through automation.',
      emoji: '🧠',
    },
    C: {
      name: 'The Transparent Execution Machine',
      description: 'Document building in public. Share what works, what fails, lessons learned. Show real metrics, real code, real challenges. Building toward generational wealth through consistent shipping.',
      emoji: '⚡',
    },
    D: {
      name: 'The Technical Authority',
      description: 'Deep dives into architecture decisions. AI agent development insights. Web3 and blockchain integration expertise. Full-stack to design (Figma, Blender, Unity, Unreal).',
      emoji: '💻',
    },
  },

  contentCategories: {
    build_logs: {
      name: 'Build Logs',
      percentage: 25,
      description: 'Daily/weekly progress updates on current projects. Behind-the-scenes of startup building. Technical challenges and solutions. Tool comparisons and stack decisions.',
      examples: [
        'Shipped feature X in 4 hours. Here\'s the architecture:',
        'Week wrap: 5 things I learned building this week',
        'Behind the scenes: A day in my 19-hour work cycle',
      ],
    },
    technical_deep_dives: {
      name: 'Technical Deep Dives',
      percentage: 20,
      description: 'Architecture breakdowns. AI agent development tutorials. Code snippets and explanations. System design principles.',
      examples: [
        'How I set up my personal AGI system using local LLMs + cloud',
        'Building AI agents on Google Vertex AI: A founder\'s guide',
        'The browser automation stack that runs my business',
      ],
    },
    founder_wisdom: {
      name: 'Founder Wisdom',
      percentage: 20,
      description: 'Lessons from 8 startups. Client acquisition strategies. Productivity systems for ADHD brains. Time management at 19-hour intensity.',
      examples: [
        'My first startup failed. Here\'s why it made me better:',
        'How to find clients as a technical founder',
        'The productivity system I use to manage multiple startups',
      ],
    },
    tool_reviews: {
      name: 'Tool Reviews & Comparisons',
      percentage: 15,
      description: 'Cursor, Raycast, Orbstack reviews. AI tool evaluations. Stack recommendations. Backend comparisons.',
      examples: [
        'Supabase vs Firebase vs Google Cloud: When to use each',
        'Claude vs ChatGPT vs Ollama for coding',
        '3 Cursor features that save me 5 hours/week',
      ],
    },
    dubai_tech: {
      name: 'Dubai Tech Ecosystem',
      percentage: 10,
      description: 'Networking events and opportunities. Dubai startup scene observations. Building in the Middle East advantages. Connecting with local founders.',
      examples: [
        'Dubai\'s tech scene in 2025: Why I moved here to build',
        'Dubai startup events worth attending this month',
        'Building in Dubai: What the ecosystem actually looks like',
      ],
    },
    personal_agi: {
      name: 'Personal AGI Journey',
      percentage: 10,
      description: 'Building hybrid local + cloud AGI system. Automation workflows. n8n integrations. Personal productivity infrastructure.',
      examples: [
        'My favorite n8n workflow for content automation',
        'Built a new automation today. Watch it run:',
        'How I\'m building my personal operating system with AI',
      ],
    },
  },

  taglines: {
    primary: 'Building the future at 19-hour speed',
    bio: 'Senior Fullstack | AI Agents | 8 Startups | Building in Dubai',
    website_header: 'From Code to Company: Building at the Intersection of AI, Web3, and Execution',
    speaking: 'Dubai-based technical founder building personal AGI systems',
    upwork: 'Elite Fullstack Developer: Next.js, Supabase, AI Agents | 8 Startups Built | Fast Execution',
  },

  platforms: {
    linkedin: {
      priority: 1,
      effort: 40,
      focus: 'B2B audience for services. Thought leadership positioning. Daily posts.',
      posting_times: ['8am', '12pm', '5pm'], // Dubai time
      hashtags: 3-5,
      best_days: ['Tuesday', 'Wednesday', 'Thursday'],
    },
    twitter: {
      priority: 2,
      effort: 35,
      focus: 'Real-time engagement. Technical community. Weekly threads. Daily micro-content.',
      posting_times: ['7-10am EST'], // US waking up
      daily_posts: 3-5,
      thread_days: ['Tuesday', 'Wednesday'],
    },
    instagram: {
      priority: 3,
      effort: 15,
      focus: 'Behind-the-scenes content. Short-form videos. Stories for daily updates. Reels for reach.',
      posting_times: ['6-9pm'], // Local Dubai time
      reels_per_week: 3,
      stories_daily: true,
    },
    youtube: {
      priority: 4,
      effort: 10,
      focus: 'Long-form technical tutorials. Startup journey vlogs. Shorts for reach.',
      shorts_per_week: 3,
      long_form_per_month: 2,
    },
  },

  techStack: {
    frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    backend: ['Supabase', 'PostgreSQL', 'Next.js API Routes'],
    cloud: ['Google Cloud', 'Vertex AI', 'Google Cloud Functions'],
    mobile: ['Flutter', 'React Native'],
    automation: ['n8n', 'Playwright', 'Puppeteer'],
    ai: ['OpenAI', 'Claude', 'Ollama', 'Local LLMs'],
    tools: ['Cursor', 'Raycast', 'OrbStack', 'Figma'],
    hosting: ['Vercel', 'Supabase', 'Google Cloud'],
  },
} as const;

export type ContentCategory = keyof typeof BRAND_CONFIG.contentCategories;
export type NarrativePillar = keyof typeof BRAND_CONFIG.narrativePillars;
export type Platform = keyof typeof BRAND_CONFIG.platforms;

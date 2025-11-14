-- Seed data for the Social Branding Pipeline
-- This creates the default brand voice and 30-day content calendar

-- Insert default brand voice configuration
-- Replace the user_id with your actual user ID after signup
INSERT INTO brand_voice (
  user_id,
  positioning_phrase,
  tone_characteristics,
  narrative_pillars,
  taglines,
  content_categories,
  platform_strategies
) VALUES (
  'YOUR_USER_ID_HERE', -- Replace with actual user ID
  'Building the future at 19-hour speed. AI systems, real execution, no excuses.',
  '{
    "technical_but_accessible": "Explain complex architectures simply. Use analogies.",
    "high_energy_execution": "Short sentences. Action verbs. Numbers and metrics.",
    "radically_transparent": "Share failures alongside wins. Show the real building process.",
    "future_forward_visionary": "Talk about building toward generational wealth.",
    "founder_level_authority": "Speak as someone who has built 8 startups.",
    "practical_wisdom": "Every post should teach something actionable."
  }',
  '{
    "A": {
      "name": "The 0.01% Builder Origin Story",
      "description": "Mastered modern stack, built 8 startups, Dubai positioning"
    },
    "B": {
      "name": "The ADHD-Powered System Builder",
      "description": "Building personal AGI, turning chaos into advantage"
    },
    "C": {
      "name": "The Transparent Execution Machine",
      "description": "Document building in public, share metrics and challenges"
    },
    "D": {
      "name": "The Technical Authority",
      "description": "Deep dives into architecture, AI agents, full-stack expertise"
    }
  }',
  '{
    "primary": "Building the future at 19-hour speed",
    "bio": "Senior Fullstack | AI Agents | 8 Startups | Building in Dubai",
    "website": "From Code to Company: Building at the Intersection of AI, Web3, and Execution",
    "speaking": "Dubai-based technical founder building personal AGI systems"
  }',
  '{
    "build_logs": {"percentage": 25, "description": "Daily/weekly progress updates, behind-the-scenes"},
    "technical_deep_dives": {"percentage": 20, "description": "Architecture breakdowns, tutorials"},
    "founder_wisdom": {"percentage": 20, "description": "Lessons from startups, productivity systems"},
    "tool_reviews": {"percentage": 15, "description": "Tool comparisons and stack recommendations"},
    "dubai_tech": {"percentage": 10, "description": "Dubai tech ecosystem insights"},
    "personal_agi": {"percentage": 10, "description": "Building hybrid AGI system"}
  }',
  '{
    "linkedin": {"effort": 40, "focus": "B2B audience, thought leadership, daily posts"},
    "twitter": {"effort": 35, "focus": "Real-time engagement, technical community, threads"},
    "instagram": {"effort": 15, "focus": "Behind-the-scenes, short videos, stories"},
    "youtube": {"effort": 10, "focus": "Long-form tutorials, startup vlogs, shorts"}
  }'
);

-- Insert 30-day content calendar based on the strategy
-- Week 1: Establish Authority
INSERT INTO content_calendar (user_id, day_number, week_number, content_idea, content_details, category, pillar, platforms) VALUES
('YOUR_USER_ID_HERE', 1, 1, 'Stack reveal', 'I''ve built 8 startups in the last few weeks using Next.js + Supabase + Google Cloud. Here''s the exact stack I use for 0→1 speed:', 'technical_deep_dives', 'A', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 2, 1, '19-hour workday system', 'Working 19 hours a day sounds insane. Here''s how I actually do it (with ADHD):', 'founder_wisdom', 'B', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 3, 1, 'Quick win: Cursor features', '3 Cursor features that save me 5 hours/week', 'tool_reviews', 'D', ARRAY['twitter', 'linkedin']),
('YOUR_USER_ID_HERE', 4, 1, 'Dubai tech scene', 'Dubai''s tech scene in 2025: Why I moved here to build', 'dubai_tech', 'A', ARRAY['linkedin', 'twitter', 'instagram']),
('YOUR_USER_ID_HERE', 5, 1, 'Build log', 'Shipped feature X in 4 hours. Here''s the architecture:', 'build_logs', 'C', ARRAY['twitter', 'linkedin']),
('YOUR_USER_ID_HERE', 6, 1, 'AI founders opinion', 'Most AI founders overcomplicate. Here''s what actually matters:', 'founder_wisdom', 'D', ARRAY['twitter', 'linkedin']),
('YOUR_USER_ID_HERE', 7, 1, 'Week wrap', '5 things I learned building this week', 'build_logs', 'C', ARRAY['linkedin', 'twitter', 'instagram']);

-- Week 2: Technical Depth
INSERT INTO content_calendar (user_id, day_number, week_number, content_idea, content_details, category, pillar, platforms) VALUES
('YOUR_USER_ID_HERE', 8, 2, 'Personal AGI system', 'How I set up my personal AGI system using local LLMs + cloud', 'personal_agi', 'B', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 9, 2, 'Backend comparison', 'Supabase vs Firebase vs Google Cloud: When to use each', 'technical_deep_dives', 'D', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 10, 2, 'n8n workflow', 'My favorite n8n workflow for content automation', 'tool_reviews', 'B', ARRAY['twitter', 'linkedin']),
('YOUR_USER_ID_HERE', 11, 2, 'AI agents guide', 'Building AI agents on Google Vertex AI: A founder''s guide', 'technical_deep_dives', 'D', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 12, 2, 'LLM comparison', 'Claude vs ChatGPT vs Ollama for coding', 'tool_reviews', 'D', ARRAY['twitter', 'linkedin']),
('YOUR_USER_ID_HERE', 13, 2, 'Browser automation', 'The browser automation stack that runs my business', 'technical_deep_dives', 'B', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 14, 2, 'Week build log', 'This week''s wins and failures', 'build_logs', 'C', ARRAY['linkedin', 'twitter', 'instagram']);

-- Week 3: Founder Journey
INSERT INTO content_calendar (user_id, day_number, week_number, content_idea, content_details, category, pillar, platforms) VALUES
('YOUR_USER_ID_HERE', 15, 3, 'First startup story', 'My first startup failed. Here''s why it made me better:', 'founder_wisdom', 'C', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 16, 3, 'Client acquisition', 'How to find clients as a technical founder (without selling your soul)', 'founder_wisdom', 'A', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 17, 3, 'Freelancer lessons', '15 freelancer projects taught me this about scoping:', 'founder_wisdom', 'A', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 18, 3, 'Productivity system', 'The productivity system I use to manage multiple startups', 'founder_wisdom', 'B', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 19, 3, 'Building for wealth', 'Why I''m building for generational wealth, not quick exits', 'founder_wisdom', 'C', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 20, 3, 'ADHD advantage', 'ADHD + Perfectionism: How I turned weakness into system design', 'founder_wisdom', 'B', ARRAY['linkedin', 'twitter', 'instagram']),
('YOUR_USER_ID_HERE', 21, 3, 'Milestone update', 'Hit X users/revenue/metric this week', 'build_logs', 'C', ARRAY['linkedin', 'twitter']);

-- Week 4: Community & Authority
INSERT INTO content_calendar (user_id, day_number, week_number, content_idea, content_details, category, pillar, platforms) VALUES
('YOUR_USER_ID_HERE', 22, 4, 'Founder networking', 'Let''s connect: I''m looking for founders building [specific thing]', 'dubai_tech', 'A', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 23, 4, 'Mac setup reveal', 'Here''s every tool in my Mac M4 Max setup (with screenshots)', 'tool_reviews', 'A', ARRAY['twitter', 'linkedin', 'instagram']),
('YOUR_USER_ID_HERE', 24, 4, 'AI founder mistakes', '3 mistakes I see AI founders make repeatedly:', 'founder_wisdom', 'D', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 25, 4, 'Automation demo', 'Built a new automation today. Watch it run (video):', 'build_logs', 'B', ARRAY['twitter', 'linkedin', 'instagram']),
('YOUR_USER_ID_HERE', 26, 4, 'Dubai events', 'Dubai startup events worth attending this month', 'dubai_tech', 'A', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 27, 4, 'Contrarian take', 'My contrarian take on [trending topic in AI/Web3]', 'founder_wisdom', 'D', ARRAY['twitter', 'linkedin']),
('YOUR_USER_ID_HERE', 28, 4, 'Day in the life', 'Behind the scenes: A day in my 19-hour work cycle', 'build_logs', 'C', ARRAY['instagram', 'youtube', 'tiktok']),
('YOUR_USER_ID_HERE', 29, 4, 'Portfolio showcase', 'Portfolio showcase: All 8 startups + 15 projects explained', 'build_logs', 'A', ARRAY['linkedin', 'twitter']),
('YOUR_USER_ID_HERE', 30, 4, '30-day reflection', '30 days of building in public. Here''s what happened:', 'build_logs', 'C', ARRAY['linkedin', 'twitter', 'instagram']);

-- Note: Replace 'YOUR_USER_ID_HERE' with your actual Supabase user ID
-- You can get this from the Supabase dashboard or after creating your account

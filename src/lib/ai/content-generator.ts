import OpenAI from 'openai';
import { BRAND_CONFIG, ContentCategory, NarrativePillar } from '@/lib/constants/brand-config';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface GenerateContentParams {
  category: ContentCategory;
  pillar?: NarrativePillar;
  topic: string;
  platform: string;
  style?: 'thread' | 'post' | 'video-script';
  additionalContext?: string;
}

export class ContentGenerator {
  private static buildSystemPrompt(): string {
    const voice = BRAND_CONFIG.voice;
    const positioning = BRAND_CONFIG.positioning.primary;

    return `You are a content writer for a technical founder with this brand positioning: "${positioning}"

Voice and Tone Guidelines:
1. ${voice.technical_but_accessible.description}
2. ${voice.high_energy_execution.description}
3. ${voice.radically_transparent.description}
4. ${voice.future_forward_visionary.description}
5. ${voice.founder_level_authority.description}
6. ${voice.practical_wisdom.description}

Key Background:
- Built 8 startups and 15 freelancer projects in weeks, not months
- Works 19 hours a day with ADHD, uses systems and automation
- Tech stack: Next.js, Supabase, Google Cloud, Rust, Flutter, n8n
- Based in Dubai, building personal AGI system
- Master of modern full-stack development, AI agents, Web3

Narrative Pillars:
${Object.entries(BRAND_CONFIG.narrativePillars)
  .map(([key, pillar]) => `${key}: ${pillar.name} - ${pillar.description}`)
  .join('\n')}

CRITICAL: Every piece of content must be:
- Actionable and valuable
- Authentic and transparent
- Technical but accessible
- High-energy and concise
- Authority-building

Never use generic advice. Always be specific with examples, numbers, and real experiences.`;
  }

  static async generatePost(params: GenerateContentParams): Promise<string> {
    const { category, pillar, topic, platform, style = 'post', additionalContext } = params;

    const categoryInfo = BRAND_CONFIG.contentCategories[category];
    const pillarInfo = pillar ? BRAND_CONFIG.narrativePillars[pillar] : null;

    const platformGuidelines = this.getPlatformGuidelines(platform);

    const userPrompt = `Generate a ${style} for ${platform} about: ${topic}

Content Category: ${categoryInfo.name} (${categoryInfo.description})
${pillarInfo ? `Narrative Pillar: ${pillarInfo.name} - ${pillarInfo.description}` : ''}

Platform Guidelines:
${platformGuidelines}

${additionalContext ? `Additional Context: ${additionalContext}` : ''}

Examples from this category:
${categoryInfo.examples.join('\n')}

Generate content that:
1. Matches the brand voice perfectly
2. Is optimized for ${platform}
3. Provides real value and actionable insights
4. Aligns with the ${categoryInfo.name} category
${pillarInfo ? `5. Reinforces the "${pillarInfo.name}" narrative` : ''}

${style === 'thread' ? 'Format as a Twitter/X thread with numbered tweets. Each tweet should be under 280 characters.' : ''}
${style === 'video-script' ? 'Format as: HOOK (3 sec), BODY (50 sec), CTA (7 sec)' : ''}
${style === 'post' ? 'Format as a complete social media post ready to publish.' : ''}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: this.buildSystemPrompt() },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 1500,
    });

    return response.choices[0].message.content || '';
  }

  static async generateMultiPlatformContent(
    params: Omit<GenerateContentParams, 'platform'>
  ): Promise<Record<string, string>> {
    const platforms = ['linkedin', 'twitter', 'instagram'];
    const results: Record<string, string> = {};

    for (const platform of platforms) {
      results[platform] = await this.generatePost({
        ...params,
        platform,
      });
    }

    return results;
  }

  static async improveContent(
    originalContent: string,
    platform: string,
    feedback: string
  ): Promise<string> {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: this.buildSystemPrompt() },
        {
          role: 'user',
          content: `Improve this ${platform} content based on the feedback.

Original Content:
${originalContent}

Feedback:
${feedback}

Platform Guidelines:
${this.getPlatformGuidelines(platform)}

Rewrite the content addressing the feedback while maintaining the brand voice.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    return response.choices[0].message.content || '';
  }

  static async generateFromCalendarItem(
    contentIdea: string,
    category: string,
    platforms: string[]
  ): Promise<Record<string, string>> {
    const results: Record<string, string> = {};

    for (const platform of platforms) {
      results[platform] = await this.generatePost({
        category: category as ContentCategory,
        topic: contentIdea,
        platform,
        style: platform === 'twitter' ? 'thread' : 'post',
      });
    }

    return results;
  }

  private static getPlatformGuidelines(platform: string): string {
    const guidelines: Record<string, string> = {
      linkedin: `LinkedIn Guidelines:
- Professional but personal tone
- Longer-form content (1300-1600 characters ideal)
- Use line breaks for readability
- Start with a hook
- End with a clear CTA or question
- Use 3-5 relevant hashtags at the end
- Personal stories and insights perform well`,

      twitter: `Twitter/X Guidelines:
- Concise and punchy
- Hook in first tweet for threads
- Use line breaks between points
- Max 280 characters per tweet
- Threads: 5-10 tweets ideal
- Numbers and data points
- End with CTA (follow, RT, comment)`,

      instagram: `Instagram Guidelines:
- First line is critical (visible in feed)
- Emoji usage acceptable
- Line breaks for readability
- Max 2200 characters but shorter better
- Clear CTA
- Hashtags in first comment, not post
- Visual storytelling focus`,

      youtube: `YouTube Guidelines:
- Attention-grabbing title
- First 3 seconds critical
- Clear value proposition
- Story arc: hook, value, payoff
- Strong CTA at end
- Mention subscribe/like naturally`,

      tiktok: `TikTok Guidelines:
- Ultra-short and punchy
- Hook in first second
- Trending sound/format awareness
- Direct and casual tone
- Quick cuts and energy
- Clear single takeaway`,
    };

    return guidelines[platform] || 'General social media best practices apply.';
  }

  static async generateDailyContent(dayNumber: number): Promise<any> {
    // This would fetch from the content_calendar table and generate content
    // Placeholder for the actual implementation
    return {
      day: dayNumber,
      content: 'Generated content based on calendar',
    };
  }
}

// Export for use in API routes
export default ContentGenerator;

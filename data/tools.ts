import { Tool, ToolCategory, PricingModel } from '../types';

export const TOOLS_DATA: Tool[] = [
  {
    id: 1,
    name: "ChatGPT",
    description: "Advanced conversational AI capable of writing, coding, and reasoning tasks.",
    category: ToolCategory.Chatbots,
    pricing: PricingModel.Freemium,
    features: ["Conversational", "Coding Assistant", "Creative Writing"],
    website: "https://chat.openai.com",
    logo: "https://picsum.photos/seed/chatgpt/200/200",
    featured: true
  },
  {
    id: 2,
    name: "Midjourney",
    description: "Generates high-quality realistic images from text prompts via Discord.",
    category: ToolCategory.ImageGeneration,
    pricing: PricingModel.Paid,
    features: ["Text-to-Image", "High Resolution", "Artistic Styles"],
    website: "https://midjourney.com",
    logo: "https://picsum.photos/seed/midjourney/200/200",
    featured: true
  },
  {
    id: 3,
    name: "GitHub Copilot",
    description: "AI pair programmer that suggests code and entire functions in real-time.",
    category: ToolCategory.Coding,
    pricing: PricingModel.Paid,
    features: ["Code Completion", "Multi-language", "IDE Integration"],
    website: "https://github.com/features/copilot",
    logo: "https://picsum.photos/seed/copilot/200/200"
  },
  {
    id: 4,
    name: "Claude 3",
    description: "Anthropic's next-gen AI assistant with large context windows and nuanced understanding.",
    category: ToolCategory.Chatbots,
    pricing: PricingModel.Freemium,
    features: ["Large Context", "Reasoning", "Safe AI"],
    website: "https://claude.ai",
    logo: "https://picsum.photos/seed/claude/200/200",
    featured: true
  },
  {
    id: 5,
    name: "Notion AI",
    description: "Integrated AI features for summarizing, writing, and organizing within Notion.",
    category: ToolCategory.Productivity,
    pricing: PricingModel.Paid,
    features: ["Summarization", "Content Expansion", "Translation"],
    website: "https://notion.so",
    logo: "https://picsum.photos/seed/notion/200/200"
  },
  {
    id: 6,
    name: "Runway Gen-2",
    description: "A multi-modal AI system that can generate novel videos with text, images, or video clips.",
    category: ToolCategory.Video,
    pricing: PricingModel.Freemium,
    features: ["Text-to-Video", "Video Editing", "Inpainting"],
    website: "https://runwayml.com",
    logo: "https://picsum.photos/seed/runway/200/200"
  },
  {
    id: 7,
    name: "Suno AI",
    description: "Generates realistic songs including vocals and instrumentation from text prompts.",
    category: ToolCategory.AudioMusic,
    pricing: PricingModel.Freemium,
    features: ["Text-to-Music", "Vocals", "Multi-genre"],
    website: "https://suno.ai",
    logo: "https://picsum.photos/seed/suno/200/200"
  },
  {
    id: 8,
    name: "Jasper",
    description: "AI writer built specifically for marketing teams to create blog posts and ad copy.",
    category: ToolCategory.Writing,
    pricing: PricingModel.Paid,
    features: ["Brand Voice", "SEO Mode", "Marketing Copy"],
    website: "https://jasper.ai",
    logo: "https://picsum.photos/seed/jasper/200/200"
  },
  {
    id: 9,
    name: "Perplexity",
    description: "An AI-powered answer engine that provides accurate, cited answers to complex questions.",
    category: ToolCategory.Chatbots,
    pricing: PricingModel.Freemium,
    features: ["Real-time Search", "Citations", "Follow-up Q&A"],
    website: "https://perplexity.ai",
    logo: "https://picsum.photos/seed/perplexity/200/200"
  },
  {
    id: 10,
    name: "Stable Diffusion",
    description: "Open-source latent text-to-image diffusion model capable of generating photorealistic images.",
    category: ToolCategory.ImageGeneration,
    pricing: PricingModel.Free,
    features: ["Open Source", "Local Execution", "Inpainting"],
    website: "https://stability.ai",
    logo: "https://picsum.photos/seed/stable/200/200"
  },
  {
    id: 11,
    name: "Synthesia",
    description: "Create professional AI videos from text in over 120 languages using AI avatars.",
    category: ToolCategory.Video,
    pricing: PricingModel.Paid,
    features: ["AI Avatars", "Text-to-Speech", "Localization"],
    website: "https://synthesia.io",
    logo: "https://picsum.photos/seed/synthesia/200/200"
  },
  {
    id: 12,
    name: "Zapier",
    description: "Automation platform that now connects thousands of apps with AI logic steps.",
    category: ToolCategory.NoCode,
    pricing: PricingModel.Freemium,
    features: ["Workflow Automation", "App Integration", "Logic Paths"],
    website: "https://zapier.com",
    logo: "https://picsum.photos/seed/zapier/200/200"
  },
  {
    id: 13,
    name: "ElevenLabs",
    description: "The most realistic AI text-to-speech and voice cloning software.",
    category: ToolCategory.AudioMusic,
    pricing: PricingModel.Freemium,
    features: ["Voice Cloning", "Text-to-Speech", "Dubbing"],
    website: "https://elevenlabs.io",
    logo: "https://picsum.photos/seed/eleven/200/200"
  },
  {
    id: 14,
    name: "Copy.ai",
    description: "AI-powered copywriter that generates high-quality copy for your business.",
    category: ToolCategory.Writing,
    pricing: PricingModel.Freemium,
    features: ["Email Writing", "Blog Posts", "Social Media"],
    website: "https://copy.ai",
    logo: "https://picsum.photos/seed/copyai/200/200"
  },
  {
    id: 15,
    name: "Cursor",
    description: "An AI code editor built for pair-programming with AI, based on VS Code.",
    category: ToolCategory.Coding,
    pricing: PricingModel.Freemium,
    features: ["Code Editor", "Privacy Focus", "Context Awareness"],
    website: "https://cursor.sh",
    logo: "https://picsum.photos/seed/cursor/200/200",
    featured: true
  },
  {
    id: 16,
    name: "Canva",
    description: "Graphic design platform with powerful magic studio AI tools for image editing.",
    category: ToolCategory.ImageGeneration,
    pricing: PricingModel.Freemium,
    features: ["Magic Edit", "Design Templates", "Easy UI"],
    website: "https://canva.com",
    logo: "https://picsum.photos/seed/canva/200/200"
  },
  {
    id: 17,
    name: "Bubble",
    description: "No-code platform to build full-stack apps without writing code, now with AI features.",
    category: ToolCategory.NoCode,
    pricing: PricingModel.Paid,
    features: ["Web Apps", "Database", "Visual Editor"],
    website: "https://bubble.io",
    logo: "https://picsum.photos/seed/bubble/200/200"
  },
  {
    id: 18,
    name: "Otter.ai",
    description: "AI meeting assistant that records audio, writes notes, and automatically captures slides.",
    category: ToolCategory.Productivity,
    pricing: PricingModel.Freemium,
    features: ["Transcription", "Meeting Notes", "Summary"],
    website: "https://otter.ai",
    logo: "https://picsum.photos/seed/otter/200/200"
  },
  {
    id: 19,
    name: "Hugging Face",
    description: "The platform where the machine learning community collaborates on models, datasets, and apps.",
    category: ToolCategory.Other,
    pricing: PricingModel.Free,
    features: ["Model Hosting", "Datasets", "Community"],
    website: "https://huggingface.co",
    logo: "https://picsum.photos/seed/huggingface/200/200"
  },
  {
    id: 20,
    name: "Descript",
    description: "All-in-one video and podcast editing that is as easy as a doc.",
    category: ToolCategory.Video,
    pricing: PricingModel.Freemium,
    features: ["Audio Editing", "Overdub", "Transcription"],
    website: "https://descript.com",
    logo: "https://picsum.photos/seed/descript/200/200"
  }
];
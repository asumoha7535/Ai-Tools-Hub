export enum ToolCategory {
  Coding = "Coding",
  ImageGeneration = "Image Generation",
  Video = "Video",
  Writing = "Writing",
  Productivity = "Productivity",
  Chatbots = "Chatbots",
  AudioMusic = "Audio/Music",
  NoCode = "No-Code",
  Other = "Other"
}

export enum PricingModel {
  Free = "Free",
  Freemium = "Freemium",
  Paid = "Paid"
}

export interface Tool {
  id: number;
  name: string;
  description: string;
  category: ToolCategory;
  pricing: PricingModel;
  features: string[];
  website: string;
  logo: string;
  featured?: boolean;
  isGenerated?: boolean; // Flag to indicate if tool was fetched via AI
}
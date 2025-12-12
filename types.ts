export enum Language {
  ENGLISH = 'English',
  HINDI = 'Hindi',
  BANGLA = 'Bangla'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  image?: string; // Base64 string
  timestamp: number;
  isError?: boolean;
  feedback?: 'up' | 'down';
}

export interface Session {
  id: string;
  title: string;
  messages: Message[];
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}

export interface MathTopic {
  id: string;
  name: string;
  color: string;
}

export enum ModelType {
  GEMINI_PRO = 'gemini-3-pro-preview'
}

export enum SubscriptionPlan {
  FREE = 'free',
  NO_ADS = 'no_ads',     // ₹29/month
  UNLIMITED = 'unlimited', // ₹49/month
  PRO = 'pro'            // ₹99/month (Step-by-step)
}

export interface UserUsage {
  date: string; // YYYY-MM-DD
  count: number;
}
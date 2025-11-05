import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';
import { env } from '@/lib/env';

// Model configurations
export const models = {
  // OpenAI models
  'gpt-4': openai('gpt-4'),
  'gpt-4-turbo': openai('gpt-4-turbo'),
  'gpt-4o': openai('gpt-4o'),
  'gpt-4o-mini': openai('gpt-4o-mini'),
  'gpt-3.5-turbo': openai('gpt-3.5-turbo'),

  // Anthropic models
  'claude-3-5-sonnet-20241022': anthropic('claude-3-5-sonnet-20241022'),
  'claude-3-5-haiku-20241022': anthropic('claude-3-5-haiku-20241022'),
  'claude-3-opus-20240229': anthropic('claude-3-opus-20240229'),

  // Google models
  'gemini-2.0-flash-exp': google('gemini-2.0-flash-exp'),
  'gemini-1.5-pro-latest': google('gemini-1.5-pro-latest'),
  'gemini-1.5-flash-latest': google('gemini-1.5-flash-latest'),
} as const;

export type ModelId = keyof typeof models;

export function getModel(modelId: ModelId) {
  return models[modelId];
}

// Provider availability checks
export const providersAvailable = {
  openai: !!env.OPENAI_API_KEY,
  anthropic: !!env.ANTHROPIC_API_KEY,
  google: !!env.GOOGLE_API_KEY,
};

export function getAvailableModels(): ModelId[] {
  const available: ModelId[] = [];

  if (providersAvailable.openai) {
    available.push(
      'gpt-4',
      'gpt-4-turbo',
      'gpt-4o',
      'gpt-4o-mini',
      'gpt-3.5-turbo'
    );
  }

  if (providersAvailable.anthropic) {
    available.push(
      'claude-3-5-sonnet-20241022',
      'claude-3-5-haiku-20241022',
      'claude-3-opus-20240229'
    );
  }

  if (providersAvailable.google) {
    available.push(
      'gemini-2.0-flash-exp',
      'gemini-1.5-pro-latest',
      'gemini-1.5-flash-latest'
    );
  }

  return available;
}

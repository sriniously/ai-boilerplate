import { Mastra } from '@mastra/core';
import { env } from '@/lib/env';

// Initialize Mastra with configuration
export const mastra = new Mastra({
  agents: {
    // Define your agents here
  },
  workflows: {
    // Define your workflows here
  },
  vectors: {
    // Vector store configuration for RAG
  },
});

// Example: Create a general-purpose AI agent
export const generalAgent = mastra.agent({
  name: 'general-assistant',
  instructions: 'You are a helpful AI assistant. Answer questions clearly and concisely.',
  model: {
    provider: 'openai',
    name: 'gpt-4o',
    toolChoice: 'auto',
  },
  tools: {
    // Add tools here
  },
});

// Example: Research agent with RAG capabilities
export const researchAgent = mastra.agent({
  name: 'research-assistant',
  instructions:
    'You are a research assistant. Use the provided context to answer questions accurately.',
  model: {
    provider: 'anthropic',
    name: 'claude-3-5-sonnet-20241022',
  },
  enabledTools: ['search', 'retrieve_context'],
});

export * from '@mastra/core';

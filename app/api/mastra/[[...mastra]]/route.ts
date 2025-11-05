import { mastra } from '@/lib/mastra';
import { createMastraAPIRoute } from '@mastra/ai-sdk';

// Create Mastra API route handler for AI SDK integration
export const { GET, POST } = createMastraAPIRoute(mastra);

import { tool } from 'ai';
import { z } from 'zod';

// Example tools for function calling
export const tools = {
  getCurrentWeather: tool({
    description: 'Get the current weather for a location',
    parameters: z.object({
      location: z.string().describe('The city name'),
      unit: z.enum(['celsius', 'fahrenheit']).default('celsius'),
    }),
    execute: async ({ location, unit }) => {
      // This is a mock implementation
      // In production, you would call a weather API
      return {
        location,
        temperature: unit === 'celsius' ? 22 : 72,
        unit,
        condition: 'sunny',
      };
    },
  }),

  searchWeb: tool({
    description: 'Search the web for information',
    parameters: z.object({
      query: z.string().describe('The search query'),
    }),
    execute: async ({ query }) => {
      // Mock implementation
      // In production, integrate with a search API
      return {
        query,
        results: [
          {
            title: 'Example Result',
            snippet: 'This is a mock search result',
            url: 'https://example.com',
          },
        ],
      };
    },
  }),

  calculate: tool({
    description: 'Perform mathematical calculations',
    parameters: z.object({
      expression: z.string().describe('The mathematical expression to evaluate'),
    }),
    execute: async ({ expression }) => {
      try {
        // Simple eval (in production, use a safer math parser)
        // This is just for demo purposes
        const result = eval(expression);
        return { expression, result };
      } catch (error) {
        return { expression, error: 'Invalid expression' };
      }
    },
  }),
};

export type ToolName = keyof typeof tools;

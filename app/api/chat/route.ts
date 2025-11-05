import { streamText, convertToCoreMessages } from 'ai';
import { auth } from '@/lib/auth';
import { getModel, type ModelId } from '@/lib/ai/providers';
import { tools } from '@/lib/ai/tools';
import { db } from '@/lib/db';
import { conversations, messages } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return new Response('Unauthorized', { status: 401 });
    }

    const { messages: chatMessages, conversationId, model = 'gpt-4o' } = await req.json();

    // Validate conversation ownership
    if (conversationId) {
      const conversation = await db.query.conversations.findFirst({
        where: eq(conversations.id, conversationId),
      });

      if (!conversation || conversation.userId !== session.user.id) {
        return new Response('Forbidden', { status: 403 });
      }
    }

    // Convert UI messages to core messages for AI SDK 5
    const coreMessages = convertToCoreMessages(chatMessages);

    // Stream response using AI SDK 5
    const result = streamText({
      model: getModel(model as ModelId),
      messages: coreMessages,
      tools,
      maxSteps: 5, // Allow multi-step tool execution
      onFinish: async ({ text, toolCalls, toolResults }) => {
        // Save messages to database
        if (conversationId) {
          // Save user message
          await db.insert(messages).values({
            conversationId,
            role: 'user',
            content: chatMessages[chatMessages.length - 1].content,
          });

          // Save assistant response
          await db.insert(messages).values({
            conversationId,
            role: 'assistant',
            content: text,
            toolCalls: toolCalls ? JSON.parse(JSON.stringify(toolCalls)) : null,
            toolResults: toolResults ? JSON.parse(JSON.stringify(toolResults)) : null,
          });
        }
      },
    });

    // Return SSE stream response
    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}

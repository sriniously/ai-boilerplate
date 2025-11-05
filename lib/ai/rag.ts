import { db } from '@/lib/db';
import { embeddings } from '@/lib/db/schema';
import { generateEmbedding, cosineSimilarity } from './embeddings';
import { sql } from 'drizzle-orm';

export interface RagContext {
  content: string;
  metadata?: any;
  similarity: number;
}

export async function retrieveContext(
  query: string,
  options: {
    limit?: number;
    conversationId?: string;
    fileId?: string;
    similarityThreshold?: number;
  } = {}
): Promise<RagContext[]> {
  const {
    limit = 5,
    conversationId,
    fileId,
    similarityThreshold = 0.7,
  } = options;

  // Generate embedding for the query
  const queryEmbedding = await generateEmbedding(query);

  // Query embeddings from database
  // Note: This is a simplified version. In production, use pgvector's
  // native similarity search for better performance
  const results = await db
    .select()
    .from(embeddings)
    .where(
      sql`
        ${conversationId ? sql`${embeddings.conversationId} = ${conversationId}` : sql`true`}
        AND ${fileId ? sql`${embeddings.fileId} = ${fileId}` : sql`true`}
      `
    )
    .limit(100); // Get a larger set for similarity calculation

  // Calculate similarities and sort
  const contextsWithSimilarity = results
    .map((result) => {
      const similarity = cosineSimilarity(
        queryEmbedding,
        result.embedding as unknown as number[]
      );
      return {
        content: result.content,
        metadata: result.metadata,
        similarity,
      };
    })
    .filter((ctx) => ctx.similarity >= similarityThreshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);

  return contextsWithSimilarity;
}

export async function storeEmbedding(
  content: string,
  embedding: number[],
  options: {
    conversationId?: string;
    fileId?: string;
    metadata?: any;
  } = {}
) {
  return await db.insert(embeddings).values({
    content,
    embedding: embedding as any, // Drizzle will handle the vector type
    conversationId: options.conversationId,
    fileId: options.fileId,
    metadata: options.metadata,
  });
}

export function buildRagPrompt(context: RagContext[], query: string): string {
  const contextText = context
    .map((ctx, i) => `[${i + 1}] ${ctx.content}`)
    .join('\n\n');

  return `You are a helpful assistant. Use the following context to answer the user's question. If the answer cannot be found in the context, say so.

Context:
${contextText}

Question: ${query}

Answer:`;
}

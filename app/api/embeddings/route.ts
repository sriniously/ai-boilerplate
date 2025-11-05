import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { files } from '@/lib/db/schema';
import { generateEmbeddings, chunkText } from '@/lib/ai/embeddings';
import { storeEmbedding } from '@/lib/ai/rag';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return new Response('Unauthorized', { status: 401 });
    }

    const { fileId, text } = await req.json();

    if (!fileId && !text) {
      return new Response('Missing fileId or text', { status: 400 });
    }

    let content = text;

    // If fileId is provided, get the file content
    if (fileId) {
      const file = await db.query.files.findFirst({
        where: eq(files.id, fileId),
      });

      if (!file || file.userId !== session.user.id) {
        return new Response('File not found', { status: 404 });
      }

      // Extract text from file (simplified - in production, use proper text extraction)
      // For now, we'll assume the file URL contains text or can be processed
      content = `File: ${file.name}\nType: ${file.type}\nSize: ${file.size}`;
    }

    // Chunk the content
    const chunks = chunkText(content);

    // Generate embeddings for all chunks
    const embeddingVectors = await generateEmbeddings(chunks);

    // Store embeddings in database
    for (let i = 0; i < chunks.length; i++) {
      await storeEmbedding(chunks[i], embeddingVectors[i], {
        fileId,
        metadata: {
          chunkIndex: i,
          totalChunks: chunks.length,
        },
      });
    }

    return Response.json({
      success: true,
      chunksProcessed: chunks.length,
    });
  } catch (error) {
    console.error('Embeddings API error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}

import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { files } from '@/lib/db/schema';
import { env } from '@/lib/env';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return new Response('Unauthorized', { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;
    const conversationId = formData.get('conversationId') as string | null;

    if (!file) {
      return new Response('No file provided', { status: 400 });
    }

    // Validate file size
    if (file.size > env.NEXT_PUBLIC_UPLOAD_MAX_SIZE) {
      return new Response('File too large', { status: 400 });
    }

    // In production, upload to S3, Cloudflare R2, or similar
    // For this boilerplate, we'll save file metadata
    // You should implement actual file storage based on your needs

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Generate a storage key (in production, this would be S3 key, etc.)
    const storageKey = `${session.user.id}/${Date.now()}-${file.name}`;

    // For now, we'll store the base64 encoded file
    // In production, upload to object storage
    const base64File = buffer.toString('base64');
    const url = `data:${file.type};base64,${base64File}`;

    // Save file metadata to database
    const [uploadedFile] = await db
      .insert(files)
      .values({
        userId: session.user.id,
        conversationId,
        name: file.name,
        type: file.type,
        size: file.size,
        url,
        storageKey,
      })
      .returning();

    return Response.json({
      success: true,
      file: uploadedFile,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return new Response('Unauthorized', { status: 401 });
    }

    // Get user's files
    const userFiles = await db.query.files.findMany({
      where: (files, { eq }) => eq(files.userId, session.user.id),
      orderBy: (files, { desc }) => [desc(files.createdAt)],
    });

    return Response.json({
      files: userFiles,
    });
  } catch (error) {
    console.error('Get files error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}

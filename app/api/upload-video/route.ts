import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const video = formData.get('video') as File;
    const sceneNumber = formData.get('sceneNumber') as string;

    if (!video) {
      return NextResponse.json(
        { error: 'Nenhum vídeo enviado' },
        { status: 400 }
      );
    }

    // Validate file size (100MB max)
    const maxSize = 100 * 1024 * 1024;
    if (video.size > maxSize) {
      return NextResponse.json(
        { error: 'Vídeo muito grande (máx 100MB)' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ['video/mp4', 'video/quicktime', 'video/webm'];
    if (!allowedTypes.includes(video.type)) {
      return NextResponse.json(
        { error: 'Formato inválido. Use MP4, MOV ou WEBM' },
        { status: 400 }
      );
    }

    // Generate unique filename
    const videoId = `${randomUUID()}-scene${sceneNumber}`;
    const extension = video.name.split('.').pop() || 'mp4';
    const filename = `${videoId}.${extension}`;

    // Create uploads directory if it doesn't exist
    const uploadsDir = join(process.cwd(), 'public', 'uploads');
    try {
      await mkdir(uploadsDir, { recursive: true });
    } catch (err) {
      // Directory might already exist, ignore error
    }

    // Save file
    const filepath = join(uploadsDir, filename);
    const bytes = await video.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filepath, buffer);

    // TODO: Upload to Google Drive using service account
    // const driveFileId = await uploadToDrive(buffer, filename);
    // For now, we're using local storage

    return NextResponse.json({
      videoId: filename,
      message: 'Vídeo enviado com sucesso',
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Erro ao fazer upload do vídeo' },
      { status: 500 }
    );
  }
}

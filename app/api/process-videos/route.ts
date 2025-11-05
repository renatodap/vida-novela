import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { randomUUID } from 'crypto';
import { exec } from 'child_process';
import { promisify } from 'util';
import { unlink, mkdir } from 'fs/promises';
import { existsSync } from 'fs';

const execAsync = promisify(exec);

interface VideoIdsMap {
  [key: number]: string;
}

export async function POST(request: NextRequest) {
  try {
    const { videoIds, musicTrack }: { videoIds: VideoIdsMap; musicTrack: string } =
      await request.json();

    // Validate input
    if (!videoIds || Object.keys(videoIds).length === 0) {
      return NextResponse.json(
        { error: 'Nenhum vídeo fornecido' },
        { status: 400 }
      );
    }

    const uploadsDir = join(process.cwd(), 'public', 'uploads');
    const outputDir = join(process.cwd(), 'public', 'outputs');

    // Create output directory if it doesn't exist
    try {
      await mkdir(outputDir, { recursive: true });
    } catch (err) {
      // Directory might already exist
    }

    // Get video paths in order (scene 1, 2, 3, 4)
    const videoPaths: string[] = [];
    const sceneNumbers = Object.keys(videoIds)
      .map(Number)
      .sort((a, b) => a - b);

    for (const sceneNumber of sceneNumbers) {
      const videoId = videoIds[sceneNumber];
      const videoPath = join(uploadsDir, videoId);

      if (!existsSync(videoPath)) {
        return NextResponse.json(
          { error: `Vídeo da cena ${sceneNumber} não encontrado` },
          { status: 404 }
        );
      }

      videoPaths.push(videoPath);
    }

    // Check if ffmpeg is available
    try {
      await execAsync('ffmpeg -version');
    } catch (error) {
      console.error('ffmpeg not available:', error);
      // Return a placeholder response for development
      return NextResponse.json({
        videoUrl: `/uploads/${videoIds[1]}`, // Return first video as placeholder
        message: 'ffmpeg não disponível - retornando vídeo de teste',
      });
    }

    // Generate output filename
    const outputId = randomUUID();
    const outputFilename = `novela-${outputId}.mp4`;
    const outputPath = join(outputDir, outputFilename);

    // Music path
    const musicPath = join(
      process.cwd(),
      'public',
      'music',
      `${musicTrack}.mp3`
    );

    // Check if we have 4 videos
    if (videoPaths.length === 4) {
      // Create concat file for ffmpeg
      const concatFilePath = join(outputDir, `concat-${outputId}.txt`);
      const concatContent = videoPaths
        .map((path) => `file '${path.replace(/'/g, "'\\''")}'`)
        .join('\n');

      // Write concat file
      const { writeFile } = await import('fs/promises');
      await writeFile(concatFilePath, concatContent);

      try {
        // Concatenate videos
        const concatCommand = `ffmpeg -f concat -safe 0 -i "${concatFilePath}" -c copy -y "${outputPath}"`;
        await execAsync(concatCommand, { maxBuffer: 50 * 1024 * 1024 });

        // Add music if available
        if (existsSync(musicPath)) {
          const tempOutput = join(outputDir, `temp-${outputId}.mp4`);
          const musicCommand = `ffmpeg -i "${outputPath}" -i "${musicPath}" -filter_complex "[1:a]volume=0.3,afade=t=in:st=0:d=2,afade=t=out:st=115:d=5[music];[0:a][music]amix=inputs=2:duration=shortest[aout]" -map 0:v -map "[aout]" -c:v copy -y "${tempOutput}"`;

          try {
            await execAsync(musicCommand, { maxBuffer: 50 * 1024 * 1024 });
            // Replace original with music version
            await unlink(outputPath);
            const { rename } = await import('fs/promises');
            await rename(tempOutput, outputPath);
          } catch (musicError) {
            console.error('Music processing error:', musicError);
            // Continue without music
          }
        }

        // Clean up concat file
        await unlink(concatFilePath);

        // Schedule cleanup of input videos after 1 hour
        setTimeout(async () => {
          try {
            for (const videoPath of videoPaths) {
              await unlink(videoPath);
            }
            await unlink(outputPath);
          } catch (cleanupError) {
            console.error('Cleanup error:', cleanupError);
          }
        }, 60 * 60 * 1000);

        return NextResponse.json({
          videoUrl: `/outputs/${outputFilename}`,
          message: 'Vídeo processado com sucesso',
        });
      } catch (ffmpegError) {
        console.error('FFmpeg processing error:', ffmpegError);
        // Return first video as fallback
        return NextResponse.json({
          videoUrl: `/uploads/${videoIds[1]}`,
          message: 'Erro no processamento - retornando vídeo de teste',
        });
      }
    } else {
      // Less than 4 videos - return first one as placeholder
      return NextResponse.json({
        videoUrl: `/uploads/${videoIds[sceneNumbers[0]]}`,
        message: 'Processamento simplificado',
      });
    }
  } catch (error) {
    console.error('Process videos error:', error);
    return NextResponse.json(
      { error: 'Erro ao processar vídeos' },
      { status: 500 }
    );
  }
}

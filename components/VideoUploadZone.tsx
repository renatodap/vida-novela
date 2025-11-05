'use client';

import { useState, useRef, ChangeEvent, DragEvent } from 'react';

interface VideoUploadZoneProps {
  sceneNumber: number;
  onUpload: (sceneNumber: number, file: File) => Promise<void>;
  uploadedVideoId?: string;
}

export default function VideoUploadZone({
  sceneNumber,
  onUpload,
  uploadedVideoId,
}: VideoUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateVideo = async (file: File): Promise<boolean> => {
    const maxSize = 100 * 1024 * 1024; // 100MB
    const allowedTypes = ['video/mp4', 'video/quicktime', 'video/webm'];

    if (file.size > maxSize) {
      setError('Vídeo muito grande (máx 100MB)');
      return false;
    }

    if (!allowedTypes.includes(file.type)) {
      setError('Formato inválido. Use MP4, MOV ou WEBM');
      return false;
    }

    // Check duration
    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        if (video.duration > 30) {
          setError('Vídeo muito longo (máx 30 segundos)');
          resolve(false);
        } else {
          resolve(true);
        }
      };
      video.onerror = () => {
        setError('Erro ao carregar vídeo');
        resolve(false);
      };
      video.src = URL.createObjectURL(file);
    });
  };

  const handleFile = async (file: File) => {
    setError(null);
    setIsUploading(true);

    try {
      const isValid = await validateVideo(file);
      if (!isValid) {
        setIsUploading(false);
        return;
      }

      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

      // Upload file
      await onUpload(sceneNumber, file);
    } catch (err) {
      setError('Erro ao fazer upload. Tente novamente.');
      console.error('Upload error:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      await handleFile(files[0]);
    }
  };

  const handleFileInput = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await handleFile(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const isUploaded = uploadedVideoId || preview;

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-white mb-3">Cena {sceneNumber}</h3>

      <div
        onClick={!isUploading ? handleClick : undefined}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-xl p-6 cursor-pointer transition-all duration-200
          ${isDragging ? 'border-accent-gold bg-accent-gold/10 scale-105' : 'border-white/40'}
          ${isUploaded ? 'bg-success/20 border-success' : 'bg-white/10 hover:bg-white/20 hover:border-white/60'}
          ${isUploading ? 'cursor-wait opacity-70' : ''}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/quicktime,video/webm"
          onChange={handleFileInput}
          className="hidden"
        />

        {isUploading ? (
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-4 border-t-accent-gold border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin mb-3" />
            <p className="text-white font-medium">Fazendo upload...</p>
          </div>
        ) : isUploaded ? (
          <div className="text-center">
            <div className="mb-3">
              {preview && (
                <video
                  src={preview}
                  className="max-h-32 mx-auto rounded-lg"
                  controls
                />
              )}
            </div>
            <div className="flex items-center justify-center text-success">
              <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-semibold">Vídeo enviado!</span>
            </div>
            <p className="text-white/70 text-sm mt-2">
              Clique para enviar outro vídeo
            </p>
          </div>
        ) : (
          <div className="text-center">
            <svg
              className="w-12 h-12 mx-auto mb-3 text-white/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="text-white font-medium mb-1">
              Arraste seu vídeo ou clique aqui
            </p>
            <p className="text-white/70 text-sm">
              MP4, MOV ou WEBM • Máx 100MB • Máx 30s
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-3 p-3 bg-error/20 border border-error rounded-lg">
          <p className="text-error text-sm font-medium">{error}</p>
        </div>
      )}
    </div>
  );
}

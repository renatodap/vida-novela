'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import VideoUploadZone from '@/components/VideoUploadZone';
import Link from 'next/link';

export default function UploadPage() {
  const router = useRouter();
  const { script, uploadedVideos, setUploadedVideo, setProcessingStatus } = useAppStore();
  const [isProcessing, setIsProcessing] = useState(false);

  if (!script) {
    // Redirect if no script
    if (typeof window !== 'undefined') {
      router.push('/questionnaire');
    }
    return null;
  }

  const handleUpload = async (sceneNumber: number, file: File) => {
    const formData = new FormData();
    formData.append('video', file);
    formData.append('sceneNumber', sceneNumber.toString());

    const response = await fetch('/api/upload-video', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const data = await response.json();
    setUploadedVideo(sceneNumber, data.videoId);
  };

  const allVideosUploaded = () => {
    return script.scenes.every(
      (scene) => uploadedVideos[scene.sceneNumber]
    );
  };

  const handleProcessVideos = async () => {
    setIsProcessing(true);
    setProcessingStatus('Iniciando processamento...');
    router.push('/processing');
  };

  return (
    <main className="min-h-screen bg-gradient-main p-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Grave Suas Cenas
          </h1>
          <p className="text-white/80">
            Envie um vídeo para cada cena do seu roteiro
          </p>
        </div>

        {/* Progress indicator */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">
              Vídeos Enviados
            </h3>
            <span className="text-2xl font-bold text-accent-gold">
              {Object.keys(uploadedVideos).length} / {script.scenes.length}
            </span>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent-gold to-primary-orange transition-all duration-500"
              style={{
                width: `${(Object.keys(uploadedVideos).length / script.scenes.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Quick reference to script */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">
                📝 Precisa revisar o roteiro?
              </h3>
              <p className="text-white/70 text-sm">
                Relembre o que dizer em cada cena
              </p>
            </div>
            <Link
              href="/script"
              className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 whitespace-nowrap"
            >
              Ver Roteiro
            </Link>
          </div>
        </div>

        {/* Upload zones */}
        <div className="mb-8">
          {script.scenes.map((scene) => (
            <div key={scene.sceneNumber} className="mb-6 last:mb-0">
              <VideoUploadZone
                sceneNumber={scene.sceneNumber}
                onUpload={handleUpload}
                uploadedVideoId={uploadedVideos[scene.sceneNumber]}
              />
              {/* Scene preview */}
              <div className="mt-3 bg-white/5 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-2">
                  {scene.title}
                </h4>
                <p className="text-white/70 text-sm italic">
                  Tom: {scene.tone}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-primary-orange/20 border border-primary-orange/40 rounded-2xl p-6 mb-8">
          <h3 className="text-white font-semibold mb-3 flex items-center">
            <span className="text-2xl mr-2">💡</span>
            Dicas Rápidas
          </h3>
          <ul className="space-y-2 text-white/90 text-sm">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Revise cada cena antes de gravar</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Não se preocupe em decorar - fale naturalmente</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Pode regravar quantas vezes quiser</span>
            </li>
          </ul>
        </div>

        {/* Process button */}
        <div className="text-center">
          <button
            onClick={handleProcessVideos}
            disabled={!allVideosUploaded() || isProcessing}
            className={`
              font-bold text-xl px-12 py-5 rounded-full transition-all duration-300 transform shadow-2xl
              ${
                allVideosUploaded() && !isProcessing
                  ? 'bg-accent-gold hover:bg-yellow-500 text-gray-900 hover:scale-105 cursor-pointer'
                  : 'bg-gray-400 text-gray-600 cursor-not-allowed opacity-50'
              }
            `}
          >
            {isProcessing ? 'Processando...' : 'Processar Minha Novela'}
          </button>

          {!allVideosUploaded() && (
            <p className="text-white/70 text-sm mt-4">
              Envie todos os {script.scenes.length} vídeos para continuar
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

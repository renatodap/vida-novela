'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import LoadingAnimation from '@/components/LoadingAnimation';

const processingSteps = [
  'Analisando seus vídeos...',
  'Juntando as cenas...',
  'Adicionando trilha sonora...',
  'Finalizando sua novela...',
];

export default function ProcessingPage() {
  const router = useRouter();
  const { uploadedVideos, answers, setFinalVideoUrl, setProcessingStatus } = useAppStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if we have all videos
    if (Object.keys(uploadedVideos).length === 0) {
      router.push('/upload');
      return;
    }

    // Animate through steps
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < processingSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 3000);

    // Process videos
    const processVideos = async () => {
      try {
        // Determine music based on genre
        const genre = answers.genero || 'Drama';
        const musicTrack = ['Comédia', 'Aventura'].includes(genre)
          ? 'upbeat'
          : 'emotional';

        const response = await fetch('/api/process-videos', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            videoIds: uploadedVideos,
            musicTrack,
          }),
        });

        if (!response.ok) {
          throw new Error('Processing failed');
        }

        const data = await response.json();
        setFinalVideoUrl(data.videoUrl);
        setProcessingStatus('Concluído!');

        // Wait a bit before redirecting to show last step
        setTimeout(() => {
          router.push('/download');
        }, 2000);
      } catch (err) {
        console.error('Processing error:', err);
        setError('Erro ao processar vídeos. Tente novamente.');
      } finally {
        clearInterval(stepInterval);
      }
    };

    processVideos();

    return () => clearInterval(stepInterval);
  }, [uploadedVideos, answers, router, setFinalVideoUrl, setProcessingStatus]);

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-main flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
            <div className="text-6xl mb-4">😞</div>
            <h1 className="text-2xl font-bold text-white mb-4">{error}</h1>
            <button
              onClick={() => router.push('/upload')}
              className="inline-block bg-accent-gold hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-3 rounded-full transition-all duration-300"
            >
              Voltar
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-main flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Criando Sua Novela
          </h1>
          <p className="text-white/80 text-lg">
            Isso pode levar alguns minutos...
          </p>
        </div>

        <LoadingAnimation status={processingSteps[currentStep]} />

        {/* Progress steps */}
        <div className="mt-12 space-y-4">
          {processingSteps.map((step, index) => (
            <div
              key={index}
              className={`
                flex items-center p-4 rounded-xl transition-all duration-500
                ${
                  index <= currentStep
                    ? 'bg-white/20 backdrop-blur-sm'
                    : 'bg-white/5'
                }
              `}
            >
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center mr-4 transition-all duration-500
                  ${
                    index < currentStep
                      ? 'bg-success'
                      : index === currentStep
                      ? 'bg-accent-gold'
                      : 'bg-white/20'
                  }
                `}
              >
                {index < currentStep ? (
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <span className="text-white font-semibold text-sm">
                    {index + 1}
                  </span>
                )}
              </div>
              <span
                className={`
                  font-medium transition-all duration-500
                  ${
                    index <= currentStep
                      ? 'text-white'
                      : 'text-white/40'
                  }
                `}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Fun fact */}
        <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
          <p className="text-white/80 italic">
            💡 Enquanto espera: Pense em uma legenda criativa para sua novela no Kwai!
          </p>
        </div>
      </div>
    </main>
  );
}

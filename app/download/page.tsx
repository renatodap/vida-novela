'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import Link from 'next/link';

export default function DownloadPage() {
  const router = useRouter();
  const { finalVideoUrl, reset } = useAppStore();

  useEffect(() => {
    // Redirect if no video
    if (!finalVideoUrl) {
      router.push('/upload');
    }
  }, [finalVideoUrl, router]);

  if (!finalVideoUrl) {
    return null;
  }

  const handleCreateAnother = () => {
    if (confirm('Tem certeza? Isso vai apagar seu roteiro e vídeos atuais.')) {
      reset();
      router.push('/');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-main p-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Success header */}
        <div className="text-center mb-8 animate-fadeIn">
          <div className="text-7xl mb-4">🎉</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Sua Novela Está Pronta!
          </h1>
          <p className="text-xl text-white/90">
            Agora é só baixar e compartilhar no Kwai
          </p>
        </div>

        {/* Video preview */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 md:p-8 mb-8 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          <div className="aspect-[9/16] max-w-sm mx-auto bg-black rounded-2xl overflow-hidden shadow-2xl">
            <video
              src={finalVideoUrl}
              controls
              className="w-full h-full object-cover"
              playsInline
            >
              Seu navegador não suporta vídeo.
            </video>
          </div>
        </div>

        {/* Download button */}
        <div className="text-center mb-8 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          <a
            href={finalVideoUrl}
            download="minha-novela.mp4"
            className="inline-block bg-accent-gold hover:bg-yellow-500 text-gray-900 font-bold text-xl px-12 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl mb-4"
          >
            Baixar Minha Novela
          </a>
          <p className="text-white/70 text-sm">
            O vídeo será salvo no seu dispositivo
          </p>
        </div>

        {/* Share instructions */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            📱 Como Compartilhar no Kwai
          </h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-10 h-10 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">
                  Abra o app Kwai
                </h3>
                <p className="text-white/80 text-sm">
                  Se não tiver, baixe gratuitamente na loja de apps
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">
                  Toque no botão +
                </h3>
                <p className="text-white/80 text-sm">
                  Selecione &quot;Upload de Vídeo&quot; e escolha sua novela
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">
                  Adicione legendas
                </h3>
                <p className="text-white/80 text-sm">
                  Use hashtags: #MinhaVidaÉUmaNovela #KwaiNovela
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-10 h-10 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">
                  Publique!
                </h3>
                <p className="text-white/80 text-sm">
                  Compartilhe sua criatividade com o mundo
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hashtags to copy */}
        <div className="bg-primary-purple/20 border border-primary-purple/40 rounded-2xl p-6 mb-8 text-center animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          <h3 className="text-white font-semibold mb-3">
            📋 Copie estas hashtags:
          </h3>
          <div className="bg-white/10 rounded-lg p-4 font-mono text-white select-all">
            #MinhaVidaÉUmaNovela #KwaiNovela #NovelaKwai
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn" style={{ animationDelay: '1s' }}>
          <button
            onClick={handleCreateAnother}
            className="bg-white/20 hover:bg-white/30 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-center"
          >
            Criar Outra Novela
          </button>
          <Link
            href="/"
            className="bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-4 rounded-full transition-all duration-300 text-center"
          >
            Voltar ao Início
          </Link>
        </div>

        {/* Fun celebration */}
        <div className="text-center mt-12 animate-fadeIn" style={{ animationDelay: '1.2s' }}>
          <p className="text-white/60 text-sm mb-2">
            Parabéns por criar sua novela! 🌟
          </p>
          <p className="text-white/40 text-xs">
            Mal podemos esperar para ver no Kwai
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </main>
  );
}

'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-main flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center animate-fadeIn">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            MINHA VIDA É
            <br />
            UMA NOVELA!
          </h1>

          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
            <p className="text-white/90 font-medium">
              Uma campanha Kwai
            </p>
          </div>

          <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-2xl mx-auto leading-relaxed">
            Transforme sua história em uma mini-novela incrível!
          </p>

          <p className="text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Conte sua história, grave 4 cenas rápidas, e nossa IA vai criar sua novela personalizada pronta para compartilhar no Kwai.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Roteiro por IA
            </h3>
            <p className="text-white/80 text-sm">
              Responda 5 perguntas e receba um roteiro profissional
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="text-4xl mb-3">🎬</div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Fácil de Gravar
            </h3>
            <p className="text-white/80 text-sm">
              Grave 4 cenas de 20-30 segundos do seu celular
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <div className="text-4xl mb-3">🎵</div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Vídeo Pronto
            </h3>
            <p className="text-white/80 text-sm">
              Receba sua novela editada com música de fundo
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/questionnaire"
          className="inline-block bg-accent-gold hover:bg-yellow-500 text-gray-900 font-bold text-xl px-12 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-accent-gold/50"
        >
          Começar Agora
        </Link>

        {/* Footer */}
        <div className="mt-16 text-white/60 text-sm">
          <p>Crie sua novela em menos de 10 minutos</p>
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
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </main>
  );
}

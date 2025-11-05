'use client';

import Link from 'next/link';

const filmingTips = [
  {
    icon: '📱',
    title: 'Modo Retrato',
    description: 'Segure o celular na vertical (modo retrato)',
  },
  {
    icon: '👤',
    title: 'Enquadramento',
    description: 'Certifique-se de que seu rosto está visível e centralizado',
  },
  {
    icon: '💡',
    title: 'Iluminação',
    description: 'Boa iluminação - fique de frente para uma janela ou luz',
  },
  {
    icon: '✨',
    title: 'Lente Limpa',
    description: 'Limpe a lente da câmera antes de gravar',
  },
  {
    icon: '🗣️',
    title: 'Fale Claramente',
    description: 'Fale claramente, olhando para a câmera',
  },
  {
    icon: '⏱️',
    title: 'Duração',
    description: 'Cada cena deve ter 20-30 segundos',
  },
  {
    icon: '😊',
    title: 'Seja Natural',
    description: 'Não se preocupe com erros - seja natural!',
  },
  {
    icon: '🎬',
    title: 'Sem Edição',
    description: 'Grave tudo de uma vez - vamos editar para você',
  },
];

export default function FilmingPage() {
  return (
    <main className="min-h-screen bg-gradient-main p-4 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Instruções de Gravação
          </h1>
          <p className="text-xl text-white/90">
            Siga estas dicas para garantir a melhor qualidade
          </p>
        </div>

        {/* Tips grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {filmingTips.map((tip, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-3 text-center">{tip.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">
                {tip.title}
              </h3>
              <p className="text-white/80 text-sm text-center leading-relaxed">
                {tip.description}
              </p>
            </div>
          ))}
        </div>

        {/* Important notes */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            ⚠️ Importante
          </h2>
          <div className="space-y-4 text-white/90">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0 mt-1">
                1
              </div>
              <div>
                <h3 className="font-semibold mb-1">Prepare o ambiente</h3>
                <p className="text-white/80">
                  Escolha um local silencioso com boa iluminação. Evite fundos muito bagunçados.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0 mt-1">
                2
              </div>
              <div>
                <h3 className="font-semibold mb-1">Teste primeiro</h3>
                <p className="text-white/80">
                  Faça um teste rápido gravando 5 segundos para verificar áudio e enquadramento.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0 mt-1">
                3
              </div>
              <div>
                <h3 className="font-semibold mb-1">Siga o roteiro</h3>
                <p className="text-white/80">
                  Use o roteiro como guia, mas fale com suas próprias palavras. Seja autêntico!
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-accent-gold flex items-center justify-center text-gray-900 font-bold mr-4 flex-shrink-0 mt-1">
                4
              </div>
              <div>
                <h3 className="font-semibold mb-1">Pode regravar</h3>
                <p className="text-white/80">
                  Não gostou de alguma cena? Sem problema! Você pode regravar quantas vezes quiser.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Example showcase */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 mb-8 text-center">
          <div className="text-6xl mb-4">🎥</div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Pronto para começar?
          </h3>
          <p className="text-white/80 mb-2">
            Na próxima tela, você vai gravar suas 4 cenas.
          </p>
          <p className="text-white/70 text-sm">
            Lembre-se: você pode revisar seu roteiro a qualquer momento!
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/script"
            className="inline-block bg-white/20 hover:bg-white/30 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-center"
          >
            ← Revisar Roteiro
          </Link>
          <Link
            href="/upload"
            className="inline-block bg-accent-gold hover:bg-yellow-500 text-gray-900 font-bold text-xl px-12 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl text-center"
          >
            Estou Pronto para Gravar
          </Link>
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

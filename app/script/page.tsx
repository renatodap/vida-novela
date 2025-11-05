'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import LoadingAnimation from '@/components/LoadingAnimation';
import ScriptCard from '@/components/ScriptCard';
import Link from 'next/link';

export default function ScriptPage() {
  const router = useRouter();
  const { answers, script, setScript } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if we have answers
    if (!answers.genero) {
      router.push('/questionnaire');
      return;
    }

    // If script already exists, don't regenerate
    if (script) {
      setIsGenerating(false);
      return;
    }

    // Generate script
    const generateScript = async () => {
      try {
        const response = await fetch('/api/generate-script', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ answers }),
        });

        if (!response.ok) {
          throw new Error('Falha ao gerar roteiro');
        }

        const data = await response.json();
        setScript(data);
      } catch (err) {
        console.error('Script generation error:', err);
        setError('Erro ao gerar roteiro. Tente novamente.');
      } finally {
        setIsGenerating(false);
      }
    };

    generateScript();
  }, [answers, script, setScript, router]);

  if (isGenerating) {
    return (
      <main className="min-h-screen bg-gradient-main flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <LoadingAnimation status="Criando seu roteiro..." />
          <p className="text-center text-white/80 mt-4">
            Nossa IA está trabalhando na sua história...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-main flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
            <div className="text-6xl mb-4">😞</div>
            <h1 className="text-2xl font-bold text-white mb-4">{error}</h1>
            <Link
              href="/questionnaire"
              className="inline-block bg-accent-gold hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-3 rounded-full transition-all duration-300"
            >
              Tentar Novamente
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!script) {
    return null;
  }

  return (
    <main className="min-h-screen bg-gradient-main p-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Seu Roteiro Está Pronto!
          </h1>
          <p className="text-white/80">
            Leia com atenção antes de gravar suas cenas
          </p>
        </div>

        {/* Genre badge */}
        <div className="text-center mb-8">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full font-semibold">
            {script.genre}
          </span>
        </div>

        {/* Script cards */}
        <div className="mb-8">
          {script.scenes.map((scene) => (
            <ScriptCard key={scene.sceneNumber} scene={scene} />
          ))}
        </div>

        {/* Tips */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">
            💡 Dicas para gravar:
          </h3>
          <ul className="space-y-2 text-white/90">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Leia cada cena algumas vezes antes de gravar</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Não precisa decorar - fale com suas próprias palavras</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Seja natural e expressivo - mostre emoção!</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Cada cena deve ter 20-30 segundos</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/filming"
            className="inline-block bg-accent-gold hover:bg-yellow-500 text-gray-900 font-bold text-xl px-12 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Continuar para Gravação
          </Link>
        </div>
      </div>
    </main>
  );
}

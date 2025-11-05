'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import ProgressBar from '@/components/ProgressBar';
import { Question, AnswerOptions, TextAnswer } from '@/components/ChatMessage';
import ChatMessage from '@/components/ChatMessage';

interface QuestionConfig {
  id: string;
  question: string;
  type: 'options' | 'text';
  options?: string[];
}

const questions: QuestionConfig[] = [
  {
    id: 'genero',
    question: 'Qual é o gênero da sua história?',
    type: 'options',
    options: ['Comédia', 'Drama', 'Aventura', 'Romance'],
  },
  {
    id: 'protagonista',
    question: 'Quem é o protagonista?',
    type: 'options',
    options: [
      'Você mesmo',
      'Versão idealizada de você',
      'Um amigo',
      'Personagem fictício',
    ],
  },
  {
    id: 'conflito',
    question: 'Qual é o conflito principal da sua história?',
    type: 'text',
  },
  {
    id: 'climax',
    question: 'Qual é o momento que muda tudo?',
    type: 'text',
  },
  {
    id: 'desfecho',
    question: 'Como sua história termina?',
    type: 'options',
    options: ['Final Feliz', 'Final Aberto', 'Reviravolta', 'Lição Aprendida'],
  },
];

export default function QuestionnairePage() {
  const router = useRouter();
  const { answers, setAnswer } = useAppStore();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [textAnswer, setTextAnswer] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom when new question appears
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentQuestion]);

  const handleOptionSelect = (option: string) => {
    const question = questions[currentQuestion];
    setAnswer(question.id as any, option);
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: option });

    // Move to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // All questions answered, go to script generation
        router.push('/script');
      }
    }, 500);
  };

  const handleTextSubmit = () => {
    if (textAnswer.trim().length === 0) return;

    const question = questions[currentQuestion];
    setAnswer(question.id as any, textAnswer);
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: textAnswer });
    setTextAnswer('');

    // Move to next question
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // All questions answered, go to script generation
        router.push('/script');
      }
    }, 500);
  };

  return (
    <main className="min-h-screen bg-gradient-main p-4 py-8">
      <div className="max-w-3xl mx-auto">
        <ProgressBar currentStep={currentQuestion + 1} totalSteps={questions.length} />

        <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl min-h-[500px] flex flex-col">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
            Conte Sua História
          </h1>

          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto mb-6 space-y-4">
            {questions.map((q, index) => (
              <div key={index}>
                {/* Show question if it's current or already answered */}
                {index <= currentQuestion && (
                  <>
                    <Question question={q.question} />

                    {/* Show answer if already answered */}
                    {selectedAnswers[index] && (
                      <ChatMessage type="answer">
                        <p className="text-base md:text-lg">
                          {selectedAnswers[index]}
                        </p>
                      </ChatMessage>
                    )}
                  </>
                )}
              </div>
            ))}

            {/* Current question input */}
            {currentQuestion < questions.length && (
              <div>
                {questions[currentQuestion].type === 'options' ? (
                  <AnswerOptions
                    options={questions[currentQuestion].options!}
                    onSelect={handleOptionSelect}
                    selectedOption={selectedAnswers[currentQuestion]}
                  />
                ) : (
                  <TextAnswer
                    value={textAnswer}
                    onChange={setTextAnswer}
                    placeholder="Digite sua resposta..."
                    maxLength={200}
                    onSubmit={handleTextSubmit}
                  />
                )}
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Helper text */}
        <p className="text-center text-white/70 text-sm mt-4">
          Seja criativo! Quanto mais detalhes, melhor será sua novela.
        </p>
      </div>
    </main>
  );
}

'use client';

import { ReactNode } from 'react';

interface ChatMessageProps {
  type: 'question' | 'answer';
  children: ReactNode;
  isVisible?: boolean;
}

export default function ChatMessage({ type, children, isVisible = true }: ChatMessageProps) {
  if (!isVisible) return null;

  const isQuestion = type === 'question';

  return (
    <div
      className={`flex w-full mb-4 animate-fadeIn ${
        isQuestion ? 'justify-start' : 'justify-end'
      }`}
    >
      <div
        className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl shadow-lg ${
          isQuestion
            ? 'bg-white/95 text-gray-800 rounded-tl-none'
            : 'bg-gradient-to-r from-primary-orange to-primary-purple text-white rounded-tr-none'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

interface QuestionProps {
  question: string;
  isVisible?: boolean;
}

export function Question({ question, isVisible = true }: QuestionProps) {
  return (
    <ChatMessage type="question" isVisible={isVisible}>
      <p className="text-base md:text-lg font-medium">{question}</p>
    </ChatMessage>
  );
}

interface AnswerOptionsProps {
  options: string[];
  onSelect: (option: string) => void;
  selectedOption?: string;
  isVisible?: boolean;
}

export function AnswerOptions({
  options,
  onSelect,
  selectedOption,
  isVisible = true,
}: AnswerOptionsProps) {
  if (!isVisible) return null;

  return (
    <div className="space-y-3 mb-6 animate-fadeIn">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`w-full p-4 rounded-xl text-left font-medium transition-all duration-200 ${
            selectedOption === option
              ? 'bg-gradient-to-r from-primary-orange to-primary-purple text-white transform scale-105 shadow-lg'
              : 'bg-white/90 text-gray-800 hover:bg-white hover:shadow-md hover:transform hover:scale-102'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

interface TextAnswerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  maxLength?: number;
  onSubmit: () => void;
  isVisible?: boolean;
}

export function TextAnswer({
  value,
  onChange,
  placeholder,
  maxLength = 200,
  onSubmit,
  isVisible = true,
}: TextAnswerProps) {
  if (!isVisible) return null;

  return (
    <div className="space-y-3 mb-6 animate-fadeIn">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full p-4 rounded-xl bg-white/90 text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-primary-orange"
        rows={4}
      />
      <div className="flex justify-between items-center">
        <span className="text-sm text-white/70">
          {value.length}/{maxLength} caracteres
        </span>
        <button
          onClick={onSubmit}
          disabled={value.trim().length === 0}
          className="px-6 py-2 bg-accent-gold text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}

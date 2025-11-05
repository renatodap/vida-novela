'use client';

interface LoadingAnimationProps {
  status?: string;
}

export default function LoadingAnimation({ status = 'Carregando...' }: LoadingAnimationProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
      <div className="relative w-24 h-24">
        {/* Outer spinning ring */}
        <div className="absolute inset-0 border-4 border-t-primary-orange border-r-primary-purple border-b-primary-blue border-l-accent-gold rounded-full animate-spin" />

        {/* Inner pulsing circle */}
        <div className="absolute inset-4 bg-gradient-to-br from-primary-orange to-primary-purple rounded-full animate-pulse opacity-50" />
      </div>

      <div className="text-center space-y-2">
        <p className="text-xl font-semibold text-white animate-pulse">
          {status}
        </p>
        <div className="flex space-x-1 justify-center">
          <div className="w-2 h-2 bg-accent-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-accent-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-accent-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}

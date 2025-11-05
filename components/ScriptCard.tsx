'use client';

import { Scene } from '@/lib/store';

interface ScriptCardProps {
  scene: Scene;
}

export default function ScriptCard({ scene }: ScriptCardProps) {
  return (
    <div className="bg-white/95 rounded-2xl p-6 shadow-xl mb-6 animate-fadeIn">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-orange to-primary-purple flex items-center justify-center text-white font-bold text-lg mr-4">
          {scene.sceneNumber}
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-gray-800">
          {scene.title}
        </h3>
      </div>

      <div className="space-y-3 mb-4">
        <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
          O que dizer:
        </h4>
        <ul className="space-y-2">
          {scene.content.map((point, index) => (
            <li key={index} className="flex items-start">
              <span className="inline-block w-2 h-2 rounded-full bg-primary-orange mt-2 mr-3 flex-shrink-0" />
              <span className="text-gray-700 leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center">
          <span className="text-sm font-semibold text-gray-600 mr-2">
            Tom emocional:
          </span>
          <span className="px-3 py-1 bg-gradient-to-r from-primary-purple/20 to-primary-blue/20 text-primary-purple font-medium rounded-full text-sm">
            {scene.tone}
          </span>
        </div>
      </div>
    </div>
  );
}

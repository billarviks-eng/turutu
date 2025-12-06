import React from 'react';
import { GreetingData } from '../types';
import { Volume2, Loader2, Globe } from 'lucide-react';

interface GreetingCardProps {
  data: GreetingData;
  isLoadingAudio: boolean;
  onPlayAudio: () => void;
}

export const GreetingCard: React.FC<GreetingCardProps> = ({ data, isLoadingAudio, onPlayAudio }) => {
  return (
    <div className="relative group w-full max-w-md mx-auto">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
      
      {/* Card Content */}
      <div className="relative px-7 py-10 bg-slate-900 ring-1 ring-gray-900/5 rounded-xl leading-none flex flex-col items-center text-center space-y-6">
        
        {/* Language Badge */}
        <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
          <Globe className="w-3 h-3 text-indigo-400" />
          <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">{data.language}</span>
        </div>

        {/* Main Greeting */}
        <div className="space-y-2">
          <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400 pb-2">
            {data.greeting}
          </h1>
          <p className="text-sm text-slate-500 font-mono">
            /{data.pronunciation}/
          </p>
        </div>

        {/* Divider */}
        <div className="w-16 h-1 bg-slate-800 rounded-full"></div>

        {/* Translation & Note */}
        <div className="space-y-4">
          <p className="text-xl text-slate-200 font-light">
            "{data.englishTranslation}"
          </p>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto">
            {data.culturalNote}
          </p>
        </div>

        {/* Audio Button */}
        <button
          onClick={onPlayAudio}
          disabled={isLoadingAudio}
          className="mt-4 flex items-center justify-center space-x-2 w-full py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg transition-all shadow-lg shadow-indigo-500/20"
        >
          {isLoadingAudio ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
          <span className="font-medium">
            {isLoadingAudio ? 'Synthesizing...' : 'Listen to Pronunciation'}
          </span>
        </button>
      </div>
    </div>
  );
};

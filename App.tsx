import React, { useState, useEffect, useCallback } from 'react';
import { generateGreeting, synthesizeSpeech } from './services/geminiService';
import { GreetingData, VoiceName } from './types';
import { GreetingCard } from './components/GreetingCard';
import { Sparkles, RefreshCw, Loader2, PlayCircle } from 'lucide-react';

const INITIAL_GREETING: GreetingData = {
  greeting: "Hola",
  language: "Spanish",
  pronunciation: "oh-lah",
  englishTranslation: "Hello",
  culturalNote: "The most common greeting in Spanish-speaking countries, suitable for both formal and informal situations.",
};

const App: React.FC = () => {
  const [currentGreeting, setCurrentGreeting] = useState<GreetingData>(INITIAL_GREETING);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isAudioLoading, setIsAudioLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Function to handle fetching a new text greeting
  const handleNewGreeting = useCallback(async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const data = await generateGreeting();
      setCurrentGreeting(data);
    } catch (err) {
      console.error(err);
      setError("Failed to explore the world. Please check your API key.");
    } finally {
      setIsGenerating(false);
    }
  }, []);

  // Function to handle Text-to-Speech
  const handlePlayAudio = useCallback(async () => {
    if (isAudioLoading) return;
    setIsAudioLoading(true);
    try {
      // Use the 'Kore' voice for a warm tone
      const audioBuffer = await synthesizeSpeech(currentGreeting.greeting, VoiceName.Kore);
      
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioContext = new AudioContextClass({ sampleRate: 24000 });
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.start();
    } catch (err) {
      console.error("Audio playback failed", err);
      setError("Could not generate audio. Please try again.");
    } finally {
      setIsAudioLoading(false);
    }
  }, [currentGreeting, isAudioLoading]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      
      <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10">
        <div className="flex items-center space-x-2 text-indigo-400">
          <Sparkles className="w-5 h-5" />
          <span className="font-bold tracking-tight text-white">HolaGenAI</span>
        </div>
      </header>

      <main className="w-full max-w-2xl flex flex-col items-center space-y-10 z-0">
        
        {/* Intro Text */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Say Hello to the World
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Discover how people greet each other across the globe using Gemini AI.
          </p>
        </div>

        {/* Greeting Card Area */}
        <div className="w-full flex justify-center min-h-[400px]">
           <GreetingCard 
             data={currentGreeting} 
             isLoadingAudio={isAudioLoading} 
             onPlayAudio={handlePlayAudio}
           />
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
           <button
             onClick={handleNewGreeting}
             disabled={isGenerating}
             className="flex-1 flex items-center justify-center space-x-2 py-4 px-6 bg-white hover:bg-slate-200 active:scale-95 text-slate-900 font-bold rounded-xl shadow-xl shadow-white/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
           >
             {isGenerating ? (
               <Loader2 className="w-5 h-5 animate-spin" />
             ) : (
               <RefreshCw className="w-5 h-5" />
             )}
             <span>{isGenerating ? 'Exploring...' : 'Discover New Greeting'}</span>
           </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm">
            {error}
          </div>
        )}

      </main>

      <footer className="fixed bottom-6 text-center text-slate-600 text-xs">
        <p>Powered by Google Gemini 2.5 Flash & TTS</p>
      </footer>

    </div>
  );
};

export default App;

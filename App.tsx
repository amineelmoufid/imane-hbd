
import React, { useState, useEffect, useCallback } from 'react';
import { AppState } from './types';
import Lobby from './components/Lobby';
import Greeting from './components/Greeting';
import BirthdayCake from './components/BirthdayCake';
import MagicLetter from './components/MagicLetter';
import FloatingHearts from './components/FloatingHearts';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AppState>(AppState.Lobby);
  const [hasStarted, setHasStarted] = useState(false);

  const nextStep = () => {
    switch (currentPage) {
      case AppState.Lobby: setCurrentPage(AppState.Greeting); break;
      case AppState.Greeting: setCurrentPage(AppState.Cake); break;
      case AppState.Cake: setCurrentPage(AppState.MagicLetter); break;
      case AppState.MagicLetter: setCurrentPage(AppState.Gallery); break;
      default: setCurrentPage(AppState.Lobby);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff5f7] text-[#4a4a4a] selection:bg-rose-200 relative font-body overflow-x-hidden">
      <FloatingHearts />
      
      {/* Use min-h-screen and flex-grow to ensure content can scroll on small screens */}
      <main className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center p-4 py-16 md:py-24">
        {currentPage === AppState.Lobby && (
          <div className="text-center animate-in fade-in duration-1000 w-full max-w-sm px-4">
            <Lobby onStart={() => { setHasStarted(true); setCurrentPage(AppState.Greeting); }} />
            <p className="mt-6 text-rose-300 font-elegant italic opacity-70 text-sm md:text-base">Established 21.01.2000</p>
          </div>
        )}

        {currentPage === AppState.Greeting && (
          <Greeting onNext={nextStep} />
        )}

        {currentPage === AppState.Cake && (
          <BirthdayCake onNext={nextStep} />
        )}

        {currentPage === AppState.MagicLetter && (
          <MagicLetter onNext={nextStep} />
        )}

        {currentPage === AppState.Gallery && (
          <div className="text-center animate-in fade-in duration-1000 px-6 w-full max-w-2xl">
            <h1 className="font-romantic text-5xl md:text-7xl text-rose-500 mb-6 md:mb-8">26 Years of Wisdom</h1>
            <p className="max-w-md mx-auto italic text-base md:text-lg text-rose-400 mb-6">
              "Happy Birthday, Imane. May your life always be as peaceful as a river and as warm as a campfire."
            </p>
            <div className="flex justify-center gap-4 text-rose-300 text-xs md:text-sm font-elegant tracking-widest opacity-60">
              <span>BILLIE</span>
              <span>•</span>
              <span>FAIROUZ</span>
            </div>
            <button 
              onClick={() => setCurrentPage(AppState.Lobby)}
              className="mt-10 md:mt-12 px-8 py-3 bg-rose-400 text-white rounded-full shadow-lg hover:bg-rose-500 transition-all font-elegant tracking-widest text-sm md:text-base"
            >
              RELIVE THE MAGIC
            </button>
          </div>
        )}
      </main>

      {/* Persistent Navigation adjusted for mobile tap targets */}
      {hasStarted && (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-5 bg-white/40 backdrop-blur-lg px-8 py-4 rounded-full border border-rose-100 shadow-xl scale-90 md:scale-100">
          <button onClick={() => setCurrentPage(AppState.Greeting)} className={`w-3.5 h-3.5 rounded-full transition-all ${currentPage === AppState.Greeting ? 'bg-rose-500 scale-125' : 'bg-rose-200'}`} aria-label="Greeting" />
          <button onClick={() => setCurrentPage(AppState.Cake)} className={`w-3.5 h-3.5 rounded-full transition-all ${currentPage === AppState.Cake ? 'bg-rose-500 scale-125' : 'bg-rose-200'}`} aria-label="Cake" />
          <button onClick={() => setCurrentPage(AppState.MagicLetter)} className={`w-3.5 h-3.5 rounded-full transition-all ${currentPage === AppState.MagicLetter ? 'bg-rose-500 scale-125' : 'bg-rose-200'}`} aria-label="Letter" />
          <button onClick={() => setCurrentPage(AppState.Gallery)} className={`w-3.5 h-3.5 rounded-full transition-all ${currentPage === AppState.Gallery ? 'bg-rose-500 scale-125' : 'bg-rose-200'}`} aria-label="Final" />
        </nav>
      )}
    </div>
  );
};

export default App;

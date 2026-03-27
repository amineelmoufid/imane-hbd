
import React from 'react';

interface LobbyProps {
  onStart: () => void;
}

const Lobby: React.FC<LobbyProps> = ({ onStart }) => {
  return (
    <div className="text-center group cursor-pointer w-full flex flex-col items-center" onClick={onStart}>
      <div className="relative inline-block mb-8 md:mb-12 animate-float">
        {/* Envelope UI - Responsive width using max-width and percentage */}
        <div className="w-56 h-40 md:w-64 md:h-48 bg-rose-100 rounded-lg shadow-2xl relative border-2 border-white overflow-hidden transition-transform group-hover:scale-105">
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-rose-50 to-rose-200 opacity-50" />
           {/* Responsive triangles for the envelope flap */}
           <div className="absolute top-0 left-0 w-0 h-0 border-l-[112px] md:border-l-[128px] border-l-transparent border-r-[112px] md:border-r-[128px] border-r-transparent border-t-[84px] md:border-t-[96px] border-t-rose-300" />
           <div className="absolute inset-0 flex items-center justify-center p-4">
             <span className="font-romantic text-2xl md:text-3xl text-rose-500 drop-shadow-sm text-center">To Imane...</span>
           </div>
        </div>
        {/* Glow effect */}
        <div className="absolute -inset-4 bg-rose-400 opacity-20 blur-xl group-hover:opacity-40 transition-opacity rounded-full" />
      </div>

      <h1 className="font-elegant text-4xl md:text-7xl text-rose-600 mb-4 md:mb-6 drop-shadow-md leading-tight">
        A Magical Surprise
      </h1>
      <p className="font-body text-rose-400 text-sm md:text-lg uppercase tracking-widest animate-pulse font-semibold px-4">
        Tap to open the magic
      </p>
    </div>
  );
};

export default Lobby;


import React, { useState } from 'react';

interface MagicLetterProps {
  onNext: () => void;
}

const MagicLetter: React.FC<MagicLetterProps> = ({ onNext }) => {
  const [revealed, setRevealed] = useState(false);

  const message = `To my wisest friend Imane,

Twenty-six years ago, on January 21st, 2000, the world gained a soul as deep and steady as a river. 

I’ve always admired your calm nature. In a world that is often too loud, you are a sanctuary. Our friendship feels like that perfect spot by a river valley—warm, peaceful, and illuminated by a crackling campfire where we can just "be."

Whether we're listening to the soulful vibes of Billie Eilish or the timeless, ethereal voice of Fairouz, your presence is the melody I cherish most. Thank you for your wisdom and for being the anchor I can always count on.

Happy 26th Birthday! May your year be as beautiful and serene as you are.
Happy Sana 7ilwa Ya Jamil`;

  return (
    <div className="w-full max-w-xl text-center px-4 md:px-6">
      {!revealed ? (
        <div className="animate-in fade-in duration-700">
           <div className="mb-6 md:mb-8">
             <div className="w-16 h-16 md:w-20 md:h-20 bg-rose-400 rounded-full mx-auto flex items-center justify-center text-white text-3xl md:text-4xl shadow-lg animate-pulse">
                ✨
             </div>
           </div>
           <h3 className="font-romantic text-3xl md:text-4xl text-rose-500 mb-3 md:mb-4">A Note on Wisdom</h3>
           <p className="text-[#6d6d6d] mb-6 md:mb-8 font-elegant text-sm md:text-base">A special message for a rare soul...</p>
           <button 
             onClick={() => setRevealed(true)}
             className="px-8 md:px-10 py-3 md:py-4 bg-white border-2 border-rose-300 text-rose-500 rounded-full shadow-md hover:bg-rose-50 transition-colors font-elegant tracking-wider text-sm md:text-base w-full md:w-auto"
           >
             READ THE LETTER
           </button>
        </div>
      ) : (
        <div className="bg-white/70 backdrop-blur-md p-6 md:p-12 rounded-2xl border-2 border-rose-100 shadow-2xl animate-in zoom-in duration-1000 relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-4xl md:text-6xl">🖋️</div>
          <p className="font-elegant text-base md:text-xl text-[#4a4a4a] leading-relaxed whitespace-pre-wrap mb-6 md:mb-8">
            {message}
          </p>
          <div className="h-px bg-rose-200 w-16 md:w-24 mx-auto mb-6 md:mb-8" />
          <p className="font-romantic text-xl md:text-2xl text-rose-400 mb-6 text-center">Always your friend.</p>
          <button 
            onClick={onNext}
            className="text-rose-400 font-elegant hover:text-rose-600 transition-colors underline underline-offset-8 decoration-rose-200 block text-center w-full text-sm md:text-base"
          >
            THE FINAL SURPRISE
          </button>
        </div>
      )}
    </div>
  );
};

export default MagicLetter;

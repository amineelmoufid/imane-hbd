
import React from 'react';

interface GreetingProps {
  onNext: () => void;
}

const Greeting: React.FC<GreetingProps> = ({ onNext }) => {
  return (
    <div className="max-w-2xl text-center px-6 md:px-12 animate-in fade-in zoom-in duration-1000">
      <h2 className="font-romantic text-4xl md:text-7xl text-rose-500 mb-6 md:mb-8 leading-tight">Hey Imane,</h2>
      <div className="space-y-4 md:space-y-6 text-base md:text-xl text-[#6d6d6d] font-elegant leading-relaxed italic">
        <p>"Talking to you always feels like sitting by a warm campfire next to a peaceful river valley."</p>
        <p>"You have this rare wisdom and a calm soul that makes the world feel steady and bright."</p>
        <p>"I've put together a few little things to celebrate 26 years of the incredible person you are..."</p>
      </div>
      
      <button 
        onClick={onNext}
        className="mt-10 md:mt-12 px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white rounded-full shadow-lg hover:shadow-rose-200/50 transform transition hover:-translate-y-1 font-elegant text-base md:text-lg tracking-widest w-full md:w-auto"
      >
        START THE JOURNEY
      </button>
    </div>
  );
};

export default Greeting;

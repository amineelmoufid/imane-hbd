
import React, { useState, useEffect, useRef } from 'react';

interface BirthdayCakeProps {
  onNext: () => void;
}

const BirthdayCake: React.FC<BirthdayCakeProps> = ({ onNext }) => {
  const [isBlownOut, setIsBlownOut] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const stopMic = () => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      if (audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
      audioContextRef.current = null;
    }
    analyserRef.current = null;
  };

  useEffect(() => {
    if (isBlownOut) return;

    async function setupMic() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        
        const AudioContextClass = (window.AudioContext || (window as any).webkitAudioContext);
        const audioContext = new AudioContextClass();
        audioContextRef.current = audioContext;
        
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        analyserRef.current = analyser;

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const checkVolume = () => {
          if (!analyserRef.current || isBlownOut) return;
          
          analyserRef.current.getByteFrequencyData(dataArray);
          const volume = dataArray.reduce((a, b) => a + b) / dataArray.length;
          setMicLevel(volume);
          
          if (volume > 65) {
            setIsBlownOut(true);
            return;
          }
          animationFrameRef.current = requestAnimationFrame(checkVolume);
        };
        
        animationFrameRef.current = requestAnimationFrame(checkVolume);
      } catch (err) {
        console.error('Mic access denied or could not be initialized:', err);
      }
    }

    setupMic();
    
    return () => {
      stopMic();
    };
  }, [isBlownOut]);

  return (
    <div className="text-center animate-in slide-in-from-bottom-20 duration-1000 px-4 w-full max-w-sm mx-auto">
      <h3 className="font-romantic text-3xl md:text-4xl text-rose-500 mb-8 md:mb-12">Make a wish, Imane...</h3>
      
      <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-10 md:mb-16">
        {/* Cake Bottom Layer */}
        <div className="absolute bottom-0 left-4 right-4 h-16 md:h-24 bg-rose-200 rounded-t-3xl shadow-md border-b-4 md:border-b-8 border-rose-300" />
        {/* Cake Top Layer */}
        <div className="absolute bottom-12 md:bottom-20 left-8 md:left-10 right-8 md:right-10 h-14 md:h-20 bg-rose-100 rounded-t-2xl shadow-sm border-b-2 md:border-b-4 border-rose-200" />
        
        {/* Candles */}
        <div className="absolute bottom-24 md:bottom-40 left-1/2 -translate-x-1/2 flex gap-3 md:gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="relative">
              <div className="w-1.5 md:w-2 h-10 md:h-12 bg-rose-400 rounded-full" />
              {!isBlownOut && (
                <div 
                  className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 w-3 md:w-4 h-5 md:h-6 bg-orange-400 rounded-full animate-pulse origin-bottom"
                  style={{ transform: `scale(${1 + Math.random() * 0.2}) rotate(${Math.sin(Date.now()/200) * 5}deg)` }}
                >
                  <div className="w-1.5 md:w-2 h-3 md:h-4 bg-yellow-200 rounded-full mx-auto mt-1" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Icing details */}
        <div className="absolute bottom-12 md:bottom-20 left-8 md:left-10 right-8 md:right-10 h-3 md:h-4 flex justify-around">
          {[1,2,3,4,5].map(i => (
             <div key={i} className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full -mt-1 md:-mt-2 shadow-sm" />
          ))}
        </div>
      </div>

      {!isBlownOut ? (
        <div className="space-y-4">
          <p className="text-rose-400 font-elegant italic animate-bounce text-sm md:text-base">
            Blow hard on the candles!
          </p>
          <div className="w-24 md:w-32 h-2 bg-rose-100 mx-auto rounded-full overflow-hidden">
            <div 
              className="h-full bg-rose-400 transition-all duration-75"
              style={{ width: `${Math.min(micLevel * 1.5, 100)}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in zoom-in">
          <p className="text-rose-500 text-xl md:text-2xl font-romantic mb-6">Your wishes will come true...</p>
          <button 
            onClick={onNext}
            className="px-8 py-3 bg-rose-500 text-white rounded-full shadow-lg hover:scale-105 transition-transform font-elegant tracking-widest text-sm md:text-base"
          >
            CONTINUE THE MAGIC
          </button>
        </div>
      )}
    </div>
  );
};

export default BirthdayCake;

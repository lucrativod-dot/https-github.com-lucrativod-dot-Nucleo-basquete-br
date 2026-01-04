
import React, { useEffect, useState } from 'react';
import NBLogo from './NBLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Sequência de animação controlada por tempo
    const timers = [
      setTimeout(() => setStage(1), 500),  // Logo aparece
      setTimeout(() => setStage(2), 1500), // Texto aparece
      setTimeout(() => setStage(3), 3500), // Fade out
      setTimeout(() => onFinish(), 4000)   // Troca de tela
    ];

    return () => timers.forEach(clearTimeout);
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden transition-opacity duration-1000 ${stage === 3 ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-900/20 via-black to-black opacity-80"></div>
      
      {/* Grid Pattern animado */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)] animate-[pulse_4s_ease-in-out_infinite]"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* LOGO ANIMADO */}
        <div className={`transition-all duration-1000 ease-out transform ${stage >= 1 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
          <div className="relative">
            {/* Glow forte atrás do logo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-orange-600/40 rounded-full blur-[50px] animate-pulse"></div>
            <NBLogo size={180} animated={true} />
          </div>
        </div>

        {/* TEXTO CINEMATOGRÁFICO */}
        <div className="mt-12 text-center overflow-hidden">
           <h1 className={`text-4xl md:text-5xl font-black italic uppercase text-white tracking-tighter leading-none transition-all duration-1000 transform ${stage >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
             NÚCLEO<br/>
             <span className="text-orange-500 drop-shadow-[0_0_15px_rgba(234,88,12,0.8)]">BASQUETE</span>
           </h1>
           
           <div className={`mt-4 flex items-center justify-center gap-3 transition-all duration-1000 delay-300 ${stage >= 2 ? 'opacity-100' : 'opacity-0'}`}>
              <div className="h-[1px] w-8 bg-neutral-700"></div>
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-[0.4em]">A Ciência da Alta Performance</p>
              <div className="h-[1px] w-8 bg-neutral-700"></div>
           </div>
        </div>

        {/* Loading Bar */}
        <div className={`mt-16 w-48 h-1 bg-neutral-900 rounded-full overflow-hidden transition-opacity duration-500 ${stage >= 2 ? 'opacity-100' : 'opacity-0'}`}>
           <div className="h-full bg-gradient-to-r from-orange-600 to-yellow-500 animate-[loading_2s_ease-in-out_infinite]"></div>
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;

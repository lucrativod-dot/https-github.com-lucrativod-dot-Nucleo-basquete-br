
import React from 'react';

interface NBLogoProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

const NBLogo: React.FC<NBLogoProps> = ({ size = 64, className = "", animated = true }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* Glow Contextual Forte (Neon Effect) */}
      <div className="absolute inset-0 bg-orange-600/30 blur-2xl rounded-full animate-pulse pointer-events-none"></div>
      
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="relative z-10 w-full h-full drop-shadow-[0_0_15px_rgba(234,88,12,0.8)]"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* NÚCLEO (BOLA DE BASQUETE) */}
        <g transform="translate(50 50)">
          {/* Base da bola */}
          <circle cx="0" cy="0" r="16" fill="#ea580c" className="opacity-90" />
          
          {/* Brilho especular no topo da bola */}
          <circle cx="-5" cy="-5" r="6" fill="white" fillOpacity="0.15" />

          {/* Linhas da Bola (Pretas com leve brilho laranja nas bordas) */}
          <path d="M-16 0 Q 0 -10 16 0" stroke="#1a0500" strokeWidth="2" strokeLinecap="round" />
          <path d="M0 -16 L 0 16" stroke="#1a0500" strokeWidth="2" strokeLinecap="round" />
          <path d="M-10 -12 Q -5 0 -10 12" stroke="#1a0500" strokeWidth="2" strokeLinecap="round" />
          <path d="M10 -12 Q 5 0 10 12" stroke="#1a0500" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* ÓRBITAS (ELÉTRONS) - Estilo Átomo */}
        <g className={animated ? "animate-[spin_10s_linear_infinite]" : ""} style={{ transformOrigin: '50px 50px' }}>
           {/* Órbita 1 */}
           <ellipse 
             cx="50" cy="50" rx="42" ry="14" 
             stroke="#ea580c" strokeWidth="2" 
             transform="rotate(0 50 50)" 
             filter="url(#neon-glow)"
             className="opacity-90"
           />
           {/* Órbita 2 */}
           <ellipse 
             cx="50" cy="50" rx="42" ry="14" 
             stroke="#ea580c" strokeWidth="2" 
             transform="rotate(60 50 50)" 
             filter="url(#neon-glow)"
             className="opacity-90"
           />
           {/* Órbita 3 */}
           <ellipse 
             cx="50" cy="50" rx="42" ry="14" 
             stroke="#ea580c" strokeWidth="2" 
             transform="rotate(120 50 50)" 
             filter="url(#neon-glow)"
             className="opacity-90"
           />
           
           {/* Partículas (Elétrons) viajando nas órbitas */}
           {animated && (
             <>
               <circle r="3" fill="white" filter="url(#neon-glow)">
                 <animateMotion dur="2s" repeatCount="indefinite" path="M8 50 A 42 14 0 1 1 92 50 A 42 14 0 1 1 8 50" />
               </circle>
               <circle r="3" fill="white" filter="url(#neon-glow)">
                 <animateMotion dur="2.5s" repeatCount="indefinite" path="M29 13.6 A 42 14 60 1 1 71 86.4 A 42 14 60 1 1 29 13.6" />
               </circle>
               <circle r="3" fill="white" filter="url(#neon-glow)">
                 <animateMotion dur="3s" repeatCount="indefinite" path="M71 13.6 A 42 14 120 1 1 29 86.4 A 42 14 120 1 1 71 13.6" />
               </circle>
             </>
           )}
        </g>
      </svg>
    </div>
  );
};

export default NBLogo;

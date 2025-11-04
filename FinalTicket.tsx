import React, { useState, useRef } from 'react';

const SRK_SILHOUETTE_SVG = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEwMCAwIEM1MCA1MCA1MCAxNTAgMTAwIDE1MCBDMTUwIDE1MCAxNTAgNTAgMTAwIDAgWiBNNzUgMTYwIEw1MCAyMjAgTDE1MCAyMjAgTDEyNSAxNjAgWiBNNzUgMjMwIEw3NSAzMDAgTDEyNSAzMDAgTDEyNSAyMzAgWiIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9zdmc+`;

const Particle: React.FC<{ id: number }> = ({ id }) => {
    const angle = (id / 20) * 360;
    const distance = 80 + Math.random() * 40;
    const style = {
      '--tx': `${Math.cos(angle * Math.PI / 180) * distance}px`,
      '--ty': `${Math.sin(angle * Math.PI / 180) * distance}px`,
      width: `${2 + Math.random() * 2}px`,
      height: `${2 + Math.random() * 2}px`,
    } as React.CSSProperties;
    return <div className="particle" style={style}></div>;
};


const FinalTicket: React.FC = () => {
    const [isRevealed, setIsRevealed] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [particles, setParticles] = useState<number[]>([]);
    const [isGrainVisible, setIsGrainVisible] = useState(false);
    const ticketRef = useRef<HTMLDivElement>(null);

    const handleReveal = () => {
        if (!isRevealed && !isAnimating) {
            setIsAnimating(true);
            setParticles(Array.from({ length: 20 }, (_, i) => i));

            setTimeout(() => {
                setIsRevealed(true);
                setIsAnimating(false);
                setParticles([]);
            }, 800); // Corresponds to particle animation duration
        }
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ticketRef.current) return;
        const rect = ticketRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const width = rect.width;
        const height = rect.height;

        const rotateX = (y / height - 0.5) * -20;
        const rotateY = (x / width - 0.5) * 20;

        ticketRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
        if (ticketRef.current) {
            ticketRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        }
    };
    
    const toggleGrain = (e: React.MouseEvent) => {
      e.stopPropagation(); // Prevent re-triggering the reveal animation
      setIsGrainVisible(prevState => !prevState);
    };

  return (
    <div 
        className="flex flex-col items-center justify-center w-full p-2 md:p-4 min-h-[450px] cursor-pointer perspective-1000"
        onClick={handleReveal}
        role="button"
        aria-label="Reveal the golden ticket"
        tabIndex={0}
        onKeyPress={(e) => e.key === 'Enter' && handleReveal()}
    >
        {/* Initial State: Shimmering Artifact */}
        {!isRevealed && !isAnimating && (
             <div className="text-center">
                <div className="relative w-24 h-24 bg-gradient-to-br from-[#FFD700] to-[#F0B300] rounded-full flex items-center justify-center animate-[reveal-glow_2s_infinite] shadow-lg">
                    {particles.map(id => <Particle key={id} id={id} />)}
                </div>
                 <p className="text-lg text-white mt-4 animate-flicker">Reveal your fortune</p>
             </div>
        )}

        {/* Animation State */}
        {isAnimating && (
            <div className="relative w-24 h-24 flex items-center justify-center">
                {particles.map(id => <Particle key={id} id={id} />)}
            </div>
        )}

        {/* Revealed State: The Grand Ticket */}
        <div 
            className={`flex flex-col items-center transition-all duration-500 ease-out ${isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
             <div
                ref={ticketRef}
                style={{ transition: 'transform 0.1s' }}
                className={`relative w-[320px] h-[480px] sm:w-[350px] sm:h-[520px] bg-gradient-to-br from-[#FFD700] to-[#F0B300] p-1 rounded-3xl shadow-[0_0_50px_rgba(255,215,0,0.6)] ${isGrainVisible ? 'animated-grain' : ''}`}
            >
                <div className="relative w-full h-full bg-[#191028] rounded-[20px] p-4 text-center flex flex-col justify-between overflow-hidden border-2 border-yellow-500/50">
                    <div className="absolute inset-0 animate-shimmer"></div>
                    <div 
                        className="absolute inset-0 bg-contain bg-no-repeat bg-center opacity-10"
                        style={{ backgroundImage: `url("${SRK_SILHOUETTE_SVG}")` }}
                    ></div>
                    
                    {/* Ornate Borders */}
                    <div className="absolute top-2 left-2 right-2 bottom-2 border-2 border-dashed border-yellow-600/50 rounded-2xl"></div>

                    <div className="relative z-10">
                        <h3 className="font-press-start text-lg sm:text-xl text-white text-glow opacity-0 fade-in-1">
                            For Anoushka
                        </h3>
                    </div>

                    <div className="relative z-10 p-4">
                        <p className="font-silkscreen text-base sm:text-lg text-white leading-relaxed text-glow opacity-0 fade-in-2">
                          "Har kahani ka ek happy ending hota hai, agar nahi hai… toh picture abhi baaki hai."
                        </p>
                    </div>

                    <div className="relative z-10 opacity-0 fade-in-2">
                        <p className="font-silkscreen text-xs text-slate-300">ADMIT ONE</p>
                    </div>
                </div>
            </div>
              {isRevealed && (
                <button 
                    onClick={toggleGrain}
                    className="mt-6 bg-[#2a1a47] text-white font-silkscreen py-2 px-4 rounded-lg text-sm border-2 border-slate-600 hover:bg-[#D8A7B1] hover:text-black transition-colors"
                >
                    {isGrainVisible ? 'Remove Grain' : 'Add Grain Effect'}
                </button>
            )}
        </div>
    </div>
  );
};

export default FinalTicket;
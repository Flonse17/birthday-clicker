import React, { useState, useRef, useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

const ClickArea = ({ playClickSound, playLevelUpSound, onOpenGift, onOpenPrestige, isOpened }) => {
  const {
    capipuntos,
    cps,
    clickPower,
    prestige,
    activeEffects,
    maxScoreReached,
    addCapipuntos,
    getPrestigeMultiplier,
    getGoal
  } = useGameStore();

  const [particles, setParticles] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [isPopping, setIsPopping] = useState(false);
  const [isEvolving, setIsEvolving] = useState(false);
  const GOAL = getGoal();
  const initialEvolution = maxScoreReached >= GOAL ? 2 : (maxScoreReached >= GOAL * 0.5 ? 1 : 0);
  const evolutionRef = useRef(initialEvolution);
  const prestigeMultiplier = getPrestigeMultiplier();

  // Detectar evolución y disparar efectos
  useEffect(() => {
    let newEvolution = 0;
    if (maxScoreReached >= GOAL) newEvolution = 2;
    else if (maxScoreReached >= GOAL * 0.5) newEvolution = 1;

    if (newEvolution > evolutionRef.current) {
      evolutionRef.current = newEvolution;
      playLevelUpSound();
      setIsEvolving(true);
      setTimeout(() => setIsEvolving(false), 1000);
    }
  }, [maxScoreReached, GOAL, playLevelUpSound]);

  const getCapiImage = () => {
    if (maxScoreReached >= GOAL) return '/gude-globo.png';
    if (maxScoreReached >= GOAL * 0.5) return '/gude-feliz.png';
    return '/gude-flor.png';
  };

  const handleMainClick = (e) => {
    playClickSound();
    addCapipuntos(clickPower);
    setIsPopping(true);
    setTimeout(() => setIsPopping(false), 100);

    // Sparkle Icons (Feedback corregido)
    const sparkleId = `${Date.now()}-${Math.random()}-sparkle`;
    const icons = [
      { icon: 'bi-heart-fill', color: '#ff4d4d' },
      { icon: 'bi-star-fill', color: '#ffd700' },
      { icon: 'bi-cake2-fill', color: '#ff99cc' },
      { icon: 'bi-balloon-fill', color: '#4dabff' }
    ];
    const selected = icons[Math.floor(Math.random() * icons.length)];
    
    // Trayectoria omnidireccional (Explosión circular)
    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 50;
    const vx = Math.cos(angle) * distance;
    const vy = Math.sin(angle) * distance;
    const rot = (Math.random() - 0.5) * 180;

    setSparkles(prev => [...prev, { 
      id: sparkleId, 
      x: e.clientX, 
      y: e.clientY, 
      ...selected, 
      vx: `${vx}px`, 
      vy: `${vy}px`, 
      rot: `${rot}deg` 
    }]);
    setTimeout(() => setSparkles(prev => prev.filter(i => i.id !== sparkleId)), 800);

    // Numerical particle
    const partId = `${Date.now()}-${Math.random()}`;
    const effectiveClick = clickPower * prestigeMultiplier * activeEffects.clickMultiplier;
    setParticles(prev => [...prev, { id: partId, x: e.clientX, y: e.clientY, text: `+${effectiveClick.toFixed(0)}` }]);
    setTimeout(() => setParticles(prev => prev.filter(p => p.id !== partId)), 1000);
  };

  return (
    <section className="flex flex-col items-center lg:h-[600px] lg:sticky lg:top-8 lg:justify-between min-h-[400px]">
      <div className="w-full text-center py-4">
        <p className="pixel-text text-[10px] uppercase tracking-wider text-[var(--accent)] mb-2 opacity-80">CAPIPUNTOS</p>
        <div className="flex justify-center items-center gap-1 md:gap-6 mb-2 px-1">
          <i className="bi bi-heart-fill text-xl md:text-4xl text-[var(--progress)] animate-pulse shrink-0"></i>
          <div className="flex flex-col items-center min-w-0 overflow-hidden">
            <div className="flex flex-col items-center gap-1 justify-center max-w-full">
              <h2 className="pixel-text text-[clamp(1rem,_4.5vw,_1.8rem)] md:text-[clamp(1.5rem,_5vw,_3.2rem)] tabular-nums drop-shadow-[4px_4px_0px_white] break-words text-center leading-tight">
                {Math.floor(capipuntos).toLocaleString()}
              </h2>
              {prestige > 0 && (
                <div className="flex items-center gap-1 bg-amber-100/40 px-2 py-1 pixel-box !p-1 !border-2 shrink-0">
                  <i className="bi bi-heart-fill text-[#FFD700] text-[8px] md:text-xs"></i>
                  <span className="pixel-text text-[8px] text-amber-700">x{prestige}</span>
                </div>
              )}
            </div>
          </div>
          <i className="bi bi-heart-fill text-xl md:text-4xl text-[var(--progress)] animate-pulse shrink-0"></i>
        </div>
        
        <div className="min-h-[24px] mb-2">
          {activeEffects.label && (
            <div className="pixel-text text-[8px] text-white bg-[var(--accent)] inline-block px-3 py-1 animate-pulse shadow-lg uppercase">
              Activo: {activeEffects.label}
            </div>
          )}
        </div>

        <div className="flex justify-center gap-6 md:gap-12 py-2 px-4 text-lg md:text-2xl pixel-text text-[var(--text-primary)]/70 uppercase transition-all">
          <span className="flex flex-col transition-transform duration-300 hover:scale-110">
            <span className="text-[12px] font-bold">CPS</span> 
            {(cps * prestigeMultiplier * activeEffects.cpsMultiplier).toFixed(1)}
          </span>
          <span className="flex flex-col transition-transform duration-300 hover:scale-110">
            <span className="text-[12px] font-bold">Click</span> 
            {(clickPower * prestigeMultiplier * activeEffects.clickMultiplier).toFixed(1)}
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 relative pt-4 lg:pt-16 pb-8">
        <div className="relative cursor-pointer group active:translate-y-1 active:translate-x-1 transition-transform" onClick={handleMainClick}>
          <div className="absolute inset-0 bg-white/40 blur-3xl rounded-full scale-150 animate-pulse group-hover:scale-175 transition-transform duration-700"></div>
            <img
              src={getCapiImage()}
              alt="Capi-protagonista"
              className={`w-full h-full max-h-[250px] object-contain transform transition-all duration-75 relative z-10 ${isPopping ? 'animate-pop' : ''} ${isEvolving ? 'animate-evolve-flash' : 'hover:scale-105'}`}
            />
        </div>

        {capipuntos >= GOAL && (
          <button
            onClick={isOpened ? onOpenPrestige : onOpenGift}
            className={`mt-8 pixel-button pixel-text text-sm py-5 px-10 animate-bounce z-20 uppercase ${isOpened ? '!bg-amber-600' : ''}`}
          >
            {isOpened ? 'Subir de nivel permanente' : 'Abrir regalo'}
          </button>
        )}
      </div>

      {/* Capas Independientes de Efectos Visuales (Para no afectar el layout) */}
      <div className="fixed inset-0 pointer-events-none z-[450] overflow-hidden">
        {/* Sparkle Icons (Destellos) */}
        {sparkles.map(i => (
          <div
            key={i.id}
            className="animate-icon-sparkle absolute"
            style={{ 
              left: i.x, 
              top: i.y, 
              color: i.color,
              fontSize: '1.25rem',
              '--vx': i.vx,
              '--vy': i.vy,
              '--rot': i.rot
            }}
          >
            <i className={`bi ${i.icon}`}></i>
          </div>
        ))}

        {/* Partículas Numéricas */}
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute pixel-text text-xl text-[var(--accent)] animate-float-up"
            style={{ left: p.x, top: p.y, textShadow: '2px 2px 0px white' }}
          >
            {p.text}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClickArea;

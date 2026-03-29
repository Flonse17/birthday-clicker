import React from 'react';
import { useGameStore } from '../store/useGameStore';

const Header = ({ onOpenGallery }) => {
  const { capipuntos, getGoal, isMuted, toggleMute } = useGameStore();
  const GOAL = getGoal();
  const progress = Math.min((capipuntos / GOAL) * 100, 100);

  return (
    <header className="max-w-6xl mx-auto mb-12 px-4 relative">
      {/* Top Controls */}
      <div className="fixed top-6 md:top-4 left-4 right-4 flex justify-between z-50 pointer-events-none">
        <button 
          onClick={onOpenGallery}
          className="text-2xl md:text-3xl hover:scale-110 active:scale-95 transition-transform bg-white/20 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-white/30 pointer-events-auto"
          title="Galería de Recuerdos"
        >
          <i className="bi bi-journal-bookmark-fill text-[var(--accent)] drop-shadow-[0_0_8px_white]"></i>
        </button>

        <button 
          onClick={toggleMute}
          className="text-2xl md:text-3xl hover:scale-110 active:scale-95 transition-transform bg-white/20 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-white/30 pointer-events-auto"
          title={isMuted ? "Activar sonido" : "Silenciar"}
        >
          <i className={`bi ${isMuted ? 'bi-volume-mute-fill text-red-700/60' : 'bi-volume-up-fill text-[var(--accent)] drop-shadow-[0_0_8px_white]'}`}></i>
        </button>
      </div>

      <div className="pixel-box bg-[var(--panel-bg)] flex flex-col items-center gap-6 pt-12 pb-4 md:py-4 relative">

        <h1 className="pixel-text text-lg md:text-2xl text-center leading-loose drop-shadow-[0_0_10px_rgba(229,155,46,0.3)] uppercase">
          Birthday Clicker <i className="bi bi-cake2-fill animate-arcade inline-block ml-2 text-[var(--accent)]"></i>
        </h1>
        <div className="w-full max-w-md">
          <p className="pixel-text text-[10px] mb-2 text-center uppercase tracking-tighter">Regalo: {progress.toFixed(1)}%</p>
          <div className="h-6 bg-[var(--text-primary)] p-1 pixel-box !p-0 overflow-hidden">
            <div 
              className="h-full bg-[var(--progress)] relative transition-all duration-700 ease-[var(--ease-in-out-expo)]" 
              style={{ width: `${progress}%` }}
            >
              <div className="absolute top-0 left-0 w-full h-1/2 bg-white/20"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

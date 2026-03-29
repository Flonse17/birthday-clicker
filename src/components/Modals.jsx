import React from 'react';
import { useGameStore } from '../store/useGameStore';

export const GiftModal = ({
  isOpened,
  boxClicks,
  setBoxClicks,
  setIsOpened,
  triggerHearts,
  typedText,
  setShowGift
}) => {
  const { unlockCurrentGift } = useGameStore();
  const [isShattering, setIsShattering] = React.useState(false);
  const [hitKey, setHitKey] = React.useState(0);
  const boxRef = React.useRef(null);

  const handleBoxClick = (e) => {
    if (isShattering) return;

    const newClicks = boxClicks + 1;
    setBoxClicks(newClicks);
    setHitKey(prev => prev + 1);

    if (newClicks >= 3) {
      setIsShattering(true);
      setTimeout(() => {
        setIsOpened(true);
        unlockCurrentGift();
        triggerHearts('heart');
        triggerHearts('confetti');
      }, 500);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10 z-[500] animate-fade-in overflow-y-auto">
      {!isOpened ? (
        <div className="text-center animate-bounce-slow animate-modal-entry">
          <h2 className="pixel-text text-xl mb-12 text-white animate-pulse uppercase">Abre el regalo</h2>
          <div
            onClick={handleBoxClick}
            className={`cursor-pointer transition-all ${isShattering ? 'animate-shatter' : 'hover:scale-110'}`}
          >
            <div
              ref={boxRef}
              key={hitKey}
              className={`pixel-box bg-white !p-6 sm:!p-10 border-[8px] relative group transition-transform duration-200 w-[92%] mx-auto sm:w-full ${hitKey > 0 ? 'animate-box-hit' : ''}`}
            >
              <i className="bi bi-gift-fill text-9xl text-[var(--accent)] group-hover:text-[var(--hover)]"></i>
              {boxClicks > 0 && boxClicks < 3 && (
                <div className="absolute -top-4 -right-4 bg-red-500 text-white pixel-box !p-2 !border-2 text-[8px] animate-pop">
                  {3 - boxClicks} CLICKS...
                </div>
              )}
            </div>
          </div>
          <p className="pixel-text text-[8px] mt-8 text-white/50 italic uppercase">Golpea la caja para ver el interior</p>
        </div>
      ) : (
        <div className="golden-card pixel-box max-w-lg w-[95%] sm:w-full text-center !p-1 border-[10px] shadow-[0_0_50px_rgba(255,215,0,0.4)] animate-modal-entry scale-100 my-auto">
          <div className="bg-amber-50/90 !p-4 sm:!p-8 m-1 border-4 border-dashed border-amber-600/30">
            <p className="pixel-text text-[8px] text-amber-900/40 uppercase mb-2">¡Felicidades! Has conseguido una</p>
            <h2 className="pixel-text text-xl mb-8 text-amber-800 drop-shadow-sm font-black uppercase">
              Insignia de Capi Cumpleañero
            </h2>
            <div className="pixel-box bg-white h-64 sm:h-80 mb-8 flex items-center justify-center overflow-hidden border-4 border-amber-700/50 shadow-xl relative group">
              {/* Sparkles on hover */}
              <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
                <i className="bi bi-stars absolute top-2 left-2 text-amber-400 text-2xl opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300"></i>
                <i className="bi bi-stars absolute bottom-2 right-2 text-amber-400 text-2xl opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300"></i>
                <i className="bi bi-stars absolute top-2 right-2 text-amber-200 text-xl opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300 delay-75"></i>
                <i className="bi bi-stars absolute bottom-2 left-2 text-amber-200 text-xl opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-300 delay-150"></i>
              </div>
              <img
                src="/capi-birthday.png"
                alt="Victoria"
                className="w-full h-full object-contain grayscale-0 scale-125 group-hover:scale-[1.35] transition-transform duration-700 ease-[var(--ease-in-out-expo)]"
                onError={(e) => {
                  e.target.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJndXRhZG02eGZ6Zmt6eGZ6Zmt6eGZ6Zmt6eGZ6Zmt6eGZ6Zmt6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/K7S5S9G5w4pP9fdfu/giphy.gif";
                }}
              />
            </div>
            <div className="min-h-[80px] mb-8">
              <p className="pixel-text text-[10px] leading-relaxed text-amber-900 font-bold">
                {typedText}
                <span className="animate-pulse ml-1 text-amber-600">|</span>
              </p>
            </div>
            <div className="pixel-box bg-[#FFF3E0] border-amber-900/20 !p-6 relative overflow-hidden">
              <div className="border-2 border-dashed border-amber-800/30 p-4">
                <h3 className="pixel-text text-[10px] text-amber-800 mb-4 uppercase tracking-tighter">Cupón cumpleañero</h3>
                <p className="pixel-text text-[8px] text-amber-900/70 mb-2 uppercase">Válido por:</p>
                <div className="bg-white/50 p-3 mb-4 border-2 border-amber-200">
                  <p className="pixel-text text-[10px] text-amber-700 leading-relaxed uppercase">
                    Un gudeñam y una noche de minecraft.
                  </p>
                </div>
                <p className="pixel-text text-[6px] text-amber-800/40 italic uppercase">Canjeable en cualquier momento.</p>
              </div>
              <button
                onClick={() => setShowGift(false)}
                className="pixel-button w-full mt-6 py-5 text-sm sm:text-base uppercase font-bold"
              >
                GUARDAR REGALO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const PrestigeModal = ({ onConfirm, onHardReset, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 z-[600] animate-fade-in">
      <div className="pixel-box bg-[#FFF9C4] max-w-md w-[92%] sm:w-full text-center !p-6 sm:!p-10 border-[6px] shadow-2xl relative animate-modal-entry">
        <h3 className="pixel-text text-lg mb-6 text-amber-700 uppercase">¿Qué deseas hacer?</h3>
        <p className="pixel-text text-[8px] mb-8 leading-relaxed text-amber-900 font-bold uppercase">
          Tienes el poder suficiente para decidir el destino de este mundo:
          <br /><br />
          <span className="text-amber-600 text-[10px]">1. ASCENDER (CORAZONES):</span> Conservas tu rango y ganas +50% de poder permanente.
          <br /><br />
          <span className="text-red-600 text-[10px]">2. REINICIAR TODO:</span> Borras todo tu progreso y corazones para empezar desde cero.
        </p>
        <div className="flex flex-col gap-4">
          <button
            onClick={onConfirm}
            className="pixel-button !bg-[#FFC857] !text-[#6B3E1A] text-sm py-5 uppercase font-black"
          >
            ASCENDER (CONSEGUIR CORAZON)
          </button>
          <button
            onClick={onHardReset}
            className="pixel-button !bg-[#F4A261] !text-[#6B3E1A] text-sm py-5 uppercase font-black"
          >
            REINICIAR TODO (BORRADO TOTAL)
          </button>
          <button
            onClick={onCancel}
            className="pixel-button !bg-[#F5E3B3] !text-[#6B3E1A]/60 text-sm py-4 mt-4 uppercase font-black"
          >
            SEGUIR JUGANDO (NO HACER NADA)
          </button>
        </div>
      </div>
    </div>
  );
};

export const SecretModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 z-[400] animate-fade-in">
      <div className="pixel-box bg-[#FFF9C4] max-w-md w-[92%] sm:w-full text-center !p-6 sm:!p-10 border-[6px] shadow-2xl relative overflow-hidden animate-modal-entry">
        <div className="pixel-box bg-white aspect-square w-56 mx-auto mb-8 flex items-center justify-center overflow-hidden border-4 shadow-inner">
          <img
            src="/capi-amor.png"
            alt="Nosotros"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHJndXRhZG02eGZ6Zmt6eGZ6Zmt6eGZ6Zmt6eGZ6Zmt6eGZ6Zmt6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/K7S5S9G5w4pP9fdfu/giphy.gif";
            }}
          />
        </div>
        <h3 className="pixel-text text-lg mb-4 text-[#6B3E1A] uppercase">Para mi paunchybara</h3>
        <p className="pixel-text text-[10px] mb-8 leading-relaxed text-[#6B3E1A] uppercase">
          Eres mi compañero de aventuras, mi mejor amigo y el amor de mi vida. Gracias por cada momento que hemos pasado juntos.
          Este pequeño juego es solo una parte de todo el amor que te tengo. Feliz cumpleaños mi amorcito. <i className="bi bi-heart-fill ml-1 text-red-500 animate-pulse"></i>
        </p>
        <button
          onClick={onClose}
          className="pixel-button px-10 py-4 text-xs bg-[var(--accent)] text-white hover:scale-105 active:scale-95 transition-transform uppercase"
        >
          Volver al juego
        </button>
      </div>
    </div>
  );
};

export const ConfirmModal = ({ onConfirm, onCancel, message }) => {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 z-[1000] animate-fade-in">
      <div className="pixel-box bg-[#FFEBEE] max-w-sm w-full text-center !p-8 border-[6px] border-red-700 shadow-2xl relative animate-modal-entry">
        <div className="bg-red-100 p-3 inline-block border-4 border-red-700 mb-6">
          <i className="bi bi-exclamation-triangle-fill text-4xl text-red-700 animate-pulse"></i>
        </div>
        <h3 className="pixel-text text-sm mb-6 text-red-900 font-black uppercase tracking-tighter">¿Estás seguro?</h3>
        <p className="pixel-text text-[8px] mb-8 leading-relaxed text-red-800 font-bold uppercase">
          {message}
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onConfirm}
            className="pixel-button !bg-red-600 hover:!bg-red-700 !text-white text-xs py-4 uppercase font-black"
          >
            SÍ, ESTOY SEGURO
          </button>
          <button
            onClick={onCancel}
            className="pixel-button !bg-white !text-red-900 text-xs py-4 uppercase font-black"
          >
            NO, CANCELAR
          </button>
        </div>
      </div>
    </div>
  );
};

export const OfflineModal = ({ stats, onClose }) => {
  if (!stats) return null;
  const timeText = stats.seconds > 3600
    ? `${(stats.seconds / 3600).toFixed(1)} horas`
    : `${(stats.seconds / 60).toFixed(0)} minutos`;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[1500] animate-fade-in">
      <div className="pixel-box bg-white max-w-sm w-full text-center !p-8 border-[6px] border-[var(--accent)] shadow-2xl relative animate-modal-entry">
        <div className="bg-amber-50 p-2 inline-block border-[6px] border-amber-200 mb-6 rounded-2xl shadow-sm">
          <img src="/capi-feliz.png" alt="Capi Feliz" className="w-28 h-28 object-contain animate-bounce-slow" />
        </div>
        <h3 className="pixel-text text-sm mb-4 text-amber-900 font-black uppercase">¡Bienvenido de vuelta!</h3>
        <p className="pixel-text text-[10px] mb-6 leading-relaxed text-amber-800 uppercase">
          Tus capibaras trabajaron sin descanso durante <span className="text-amber-600 font-bold">{timeText}</span> y recolectaron:
        </p>
        <div className="bg-amber-50 p-4 border-2 border-dashed border-amber-200 mb-8">
          <p className="pixel-text text-lg text-amber-600 font-black">{Math.floor(stats.points).toLocaleString()}</p>
          <p className="pixel-text text-[8px] text-amber-800/60 uppercase">Capipuntos acumulados</p>
        </div>
        <button
          onClick={onClose}
          className="pixel-button w-full !bg-[var(--accent)] !text-white text-sm py-4 uppercase font-black"
        >
          ¡GENIAL, GRACIAS!
        </button>
      </div>
    </div>
  );
};

export const GalleryModal = ({ unlockedGifts, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 z-[1200] animate-fade-in overflow-y-auto py-20">
      <div className="max-w-4xl w-full">
        <div className="flex justify-between items-center mb-8 px-4">
          <h3 className="pixel-text text-xl text-white uppercase tracking-tighter">Tu Galería de Recuerdos</h3>
          <button onClick={onClose} className="pixel-box !bg-white !p-2 text-2xl hover:scale-110 active:scale-95 transition-transform">×</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 pb-10">
          {unlockedGifts.length === 0 ? (
            <div className="col-span-full py-20 text-center">
              <p className="pixel-text text-white/40 text-xs italic uppercase">Aún no has guardado ningún recuerdo... ¡Sigue jugando!</p>
            </div>
          ) : (
            unlockedGifts.map((level) => {
              const IsSpecialSeis = level === 6;
              return (
                <div key={level} className={`pixel-box bg-white !p-4 border-4 group hover:-translate-y-1 transition-all duration-300 ${IsSpecialSeis ? '!border-pink-400 shadow-[0_0_20px_rgba(244,114,182,0.3)]' : ''}`}>
                  <div className={`aspect-video mb-4 border-2 border-dashed flex items-center justify-center overflow-hidden relative ${IsSpecialSeis ? 'bg-pink-50 border-pink-200' : 'bg-amber-50 border-amber-200'}`}>
                    <img
                      src={IsSpecialSeis ? "/capi-amor.png" : "/capi-birthday.png"}
                      alt={`Insignia x${level + 1}`}
                      className="w-full h-full object-contain scale-110 group-hover:scale-125 transition-transform duration-500"
                    />
                    <div className={`absolute top-2 right-2 text-white pixel-box !p-1 !text-[8px] ${IsSpecialSeis ? '!bg-pink-500' : '!bg-amber-500'}`}>
                      {IsSpecialSeis ? '♡' : `x${level + 1}`}
                    </div>
                  </div>
                  <p className={`pixel-text text-[10px] font-bold uppercase mb-1 ${IsSpecialSeis ? 'text-pink-600' : 'text-amber-900'}`}>
                    {IsSpecialSeis ? 'Insignia de Amor (07/11)' : `Insignia de Regalo x${level + 1}`}
                  </p>
                  <p className={`pixel-text text-[8px] uppercase italic ${IsSpecialSeis ? 'text-pink-400' : 'text-amber-800/50'}`}>
                    {IsSpecialSeis ? 'El tesoro más grande de todos' : `Tesoro desbloqueado en el mundo ${level}`}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export const LoveModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-pink-100/40 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-10 z-[2000] animate-fade-in overflow-y-auto">
      {/* Decorative Hearts */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <i className="bi bi-heart-fill fixed text-9xl text-pink-500 animate-heart-float -left-20 bottom-10" style={{ animationDelay: '1s' }}></i>
        <i className="bi bi-heart-fill fixed text-7xl text-pink-400 animate-heart-float right-10 bottom-40" style={{ animationDuration: '6s' }}></i>
        <i className="bi bi-heart-fill fixed text-5xl text-pink-300 animate-heart-float left-1/2 bottom-0" style={{ animationDelay: '3s' }}></i>
      </div>

      <div className="pixel-box bg-white max-w-lg w-[95%] sm:w-full text-center !p-8 sm:!p-12 border-[8px] border-pink-400 shadow-[0_0_80px_rgba(244,114,182,0.4)] relative animate-modal-entry my-auto">
        <div className="relative mb-10 w-44 h-44 mx-auto group">
          <div className="absolute inset-0 bg-pink-200 animate-ping rounded-full opacity-50"></div>
          <div className="pixel-box bg-pink-50 !p-2 !border-4 border-pink-400 relative z-30 transition-transform group-hover:scale-110 overflow-hidden flex items-center justify-center">
            <img src="/gude-love.png" alt="Gudema Love" className="w-full h-full object-contain" />
          </div>
        </div>

        <p className="pixel-text text-[8px] text-pink-400 uppercase mb-4 tracking-tighter animate-pulse">Especial x7 Logrado</p>
        <h2 className="pixel-text text-xl mb-12 text-pink-600 drop-shadow-[2px_2px_0px_white] font-black uppercase">
          ¡Nuestra fecha especial!
        </h2>

        <div className="bg-pink-50 !p-6 border-4 border-dashed border-pink-400 mb-12 relative overflow-hidden group">
          <p className="pixel-text text-[10px] leading-loose text-pink-800 font-bold uppercase z-10 relative">
            Has llegado al nivel 7, mi número favorito. Gracias por cada click, por cada segundo y por ser mi capituga. Eres muy especial para mí.
          </p>
          {/* Micro-sparkle icons */}
          <i className="bi bi-stars absolute top-2 left-2 text-pink-300 text-lg opacity-40"></i>
          <i className="bi bi-stars absolute bottom-2 right-2 text-pink-300 text-lg opacity-40"></i>
        </div>

        <button
          onClick={onClose}
          className="pixel-button w-full !bg-pink-500 hover:!bg-pink-600 !text-white text-sm py-6 uppercase font-black transform hover:-translate-y-1 transition-all"
        >
          TE AMO MUCHO
        </button>
      </div>
    </div>
  );
};

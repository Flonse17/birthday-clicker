import React, { useState, useEffect } from 'react';
import { useGameStore } from './store/useGameStore';
import { useSound } from './hooks/useSound';
import { useMusic } from './hooks/useMusic';

// Components
import Header from './components/Header';
import ClickArea from './components/ClickArea';
import UpgradeShop from './components/UpgradeShop';
import EffectLayer from './components/EffectLayer';
import NotificationLayer from './components/NotificationLayer';
import { GiftModal, PrestigeModal, SecretModal, ConfirmModal, LoveModal, OfflineModal, GalleryModal } from './components/Modals';

const App = () => {
  const {
    tick,
    addInstantBonus,
    activateEffect,
    resetPrestige,
    hardReset,
    isOpened,
    setIsOpened,
    boxClicks,
    setBoxClicks,
    capipuntos,
    prestige,
    getGoal,
    offlineStats,
    checkOfflineProgress,
    clearOfflineStats,
    unlockedGifts
  } = useGameStore();

  const { playClickSound, playLevelUpSound, playBuySound } = useSound();
  const { startMusic } = useMusic();

  // Local UI State (Remaining non-persistent UI state)
  const [showGift, setShowGift] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [showPrestigeModal, setShowPrestigeModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showLoveModal, setShowLoveModal] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [hearts, setHearts] = useState([]);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [eventParticles, setEventParticles] = useState([]);

  const GOAL = getGoal();
  const isGoalReached = capipuntos >= GOAL;
  const victoryMessage = "Cada click en este juego ha sido un te amo. Gracias por compartir tu tiempo y tu vida conmigo. ¡Te amo mucho, feliz cumpleaños mi amor!";

  // Lluvia de corazones / Confeti
  const triggerHearts = (count = 15, type = 'heart') => {
    const colors = ['#FFC107', '#E91E63', '#2196F3', '#4CAF50', '#FF5722', '#F5E3B3'];
    const newParticles = Array.from({ length: count }).map(() => ({
      id: Math.random(),
      x: Math.random() * 100,
      size: type === 'confetti' ? Math.random() * 10 + 5 : Math.random() * 20 + 10,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
      type: type,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setHearts(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newParticles.includes(h)));
    }, 5000);
  };

  // Lifecycle
  useEffect(() => {
    // Chequeo de puntos fuera de línea
    checkOfflineProgress();

    const gameTick = setInterval(() => tick(), 100);
    return () => clearInterval(gameTick);
  }, [tick, checkOfflineProgress]);

  // Spawner de eventos aleatorios
  useEffect(() => {
    const spawnEvent = () => {
      if (currentEvent) return;
      const types = [
        { id: 'cake', icon: 'bi-cake2-fill', label: '+500', action: () => addInstantBonus(500) },
        { id: 'confetti', icon: 'bi-stars', label: 'CPS x1.5', action: () => activateEffect('Rafaga de Puntos', 'cps', 15000, 1.5) },
        { id: 'balloon', icon: 'bi-balloon-fill', label: 'Click x2', action: () => activateEffect('Super Clicks', 'click', 10000, 2) }
      ];
      const selected = types[Math.floor(Math.random() * types.length)];
      // Area restringida para evitar bordes en responsive (20% - 80%)
      const eventStartTime = Date.now();
      setCurrentEvent({
        ...selected,
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 50,
        startTime: eventStartTime
      });
      // 10 Segundos de vida
      setTimeout(() => {
        setCurrentEvent(prev => prev?.startTime === eventStartTime ? null : prev);
      }, 10000);
    };

    const interval = setInterval(() => { if (Math.random() > 0.6) spawnEvent(); }, 30000);
    return () => clearInterval(interval);
  }, [currentEvent, addInstantBonus, activateEffect]);

  // Typewriter effect
  useEffect(() => {
    if (showGift && isOpened) {
      let i = 0;
      const timer = setInterval(() => {
        setTypedText(victoryMessage.slice(0, i));
        i++;
        if (i > victoryMessage.length) clearInterval(timer);
      }, 40);
      return () => clearInterval(timer);
    }
  }, [showGift, isOpened]);

  const handlePrestige = () => {
    const nextPrestigeValue = prestige + 1;
    resetPrestige();
    setShowPrestigeModal(false);
    setShowGift(false);
    triggerHearts(25);

    if (nextPrestigeValue === 7) {
      setShowLoveModal(true);
      triggerHearts(50); // Lluvia masiva de amor
    }
  };

  const handleHardReset = () => {
    hardReset();
    setShowConfirmModal(false);
    setShowPrestigeModal(false);
    setShowGift(false);
    triggerHearts(5);
  };

  const handleEventClick = (e) => {
    if (!currentEvent) return;

    // Create floating particle
    const particleId = `${Date.now()}-${Math.random()}`;
    const newParticle = { id: particleId, x: e.clientX, y: e.clientY, text: currentEvent.label };
    setEventParticles(prev => [...prev, newParticle]);
    setTimeout(() => {
      setEventParticles(prev => prev.filter(p => p.id !== particleId));
    }, 1000);

    currentEvent.action();
    setCurrentEvent(null);
    playClickSound();
    startMusic();
  };

  const onCapiClick = () => {
    playClickSound();
    startMusic();
  };

  // Bloqueo de scroll y pausa de fondo cuando hay un modal abierto + Modo Celebración (100%)
  useEffect(() => {
    const isModalOpen = showGift || showPrestigeModal || showSecretModal || showConfirmModal || showLoveModal || showGallery || offlineStats;
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('pause-bg');
    } else {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('pause-bg');
    }

    if (isGoalReached) {
      document.body.classList.add('is-goal-reached');
    } else {
      document.body.classList.remove('is-goal-reached');
    }
  }, [showGift, showPrestigeModal, showSecretModal, showConfirmModal, showLoveModal, showGallery, offlineStats, isGoalReached]);

  return (
    <div className="min-h-screen bg-[var(--main-bg)] text-[var(--text-primary)] selection:bg-[var(--hover)] overflow-x-hidden py-4 px-2" onClick={() => startMusic()}>
      <Header onOpenGallery={() => setShowGallery(true)} />

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,_1fr)_400px] gap-10 items-start relative px-4 mb-20">
        <ClickArea
          playClickSound={onCapiClick}
          playLevelUpSound={playLevelUpSound}
          onOpenGift={() => setShowGift(true)}
          onOpenPrestige={() => setShowPrestigeModal(true)}
          isOpened={isOpened}
        />
        <UpgradeShop playBuySound={playBuySound} />
      </main>

      {/* Evento Aleatorio Interactuable */}
      {currentEvent && (
        <div
          onClick={handleEventClick}
          className="fixed z-[400] cursor-pointer animate-event-float"
          style={{ left: `${currentEvent.x}%`, top: `${currentEvent.y}%` }}
        >
          <div className="pixel-box !bg-white !p-4 shadow-2xl border-4 border-[var(--accent)] hover:scale-110 active:scale-90 transition-transform duration-300 relative overflow-hidden">
            <i className={`bi ${currentEvent.icon} text-4xl text-[var(--accent)]`}></i>
            {/* Barra de tiempo (Timer) */}
            <div className="absolute bottom-0 left-0 h-1 bg-[var(--accent)] animate-timer-shrink"></div>
          </div>
        </div>
      )}

      {/* Partículas de Eventos (Global) */}
      {eventParticles.map(p => (
        <div
          key={p.id}
          className="fixed pointer-events-none pixel-text text-xl text-[var(--accent)] animate-float-up z-[450]"
          style={{ left: p.x, top: p.y, textShadow: '2px 2px 0px white' }}
        >
          {p.text}
        </div>
      ))}

      {/* Modals & Banners */}
      {showGift && (
        <GiftModal
          isOpened={isOpened}
          boxClicks={boxClicks}
          setBoxClicks={setBoxClicks}
          setIsOpened={setIsOpened}
          triggerHearts={(type) => triggerHearts(20, type)}
          typedText={typedText}
          setShowGift={setShowGift}
        />
      )}
      {showPrestigeModal && (
        <PrestigeModal
          onConfirm={handlePrestige}
          onHardReset={() => setShowConfirmModal(true)}
          onCancel={() => setShowPrestigeModal(false)}
        />
      )}
      {showSecretModal && (
        <SecretModal onClose={() => setShowSecretModal(false)} />
      )}
      {showConfirmModal && (
        <ConfirmModal
          message="Esto borrará todos tus puntos y corazones dorados permanentemente."
          onConfirm={handleHardReset}
          onCancel={() => setShowConfirmModal(false)}
        />
      )}
      {showLoveModal && (
        <LoveModal onClose={() => setShowLoveModal(false)} />
      )}
      {offlineStats && (
        <OfflineModal stats={offlineStats} onClose={clearOfflineStats} />
      )}
      {showGallery && (
        <GalleryModal unlockedGifts={unlockedGifts} onClose={() => setShowGallery(false)} />
      )}

      <NotificationLayer />
      <EffectLayer hearts={hearts} />

      <footer className="mt-12 text-center text-[8px] pixel-text opacity-50 pb-8 cursor-default">
        <span onClick={() => setShowSecretModal(true)} className="cursor-pointer hover:underline uppercase">[ Hecho con amor ]</span>
      </footer>

      {/* Inline Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        @keyframes float-up { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-80px); opacity: 0; } }
        @keyframes heart-float { 
          0% { transform: translateY(0) rotate(0deg); opacity: 0; } 
          10% { opacity: 1; } 90% { opacity: 1; } 
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; } 
        }
        @keyframes event-float { 
          0%, 100% { transform: translate(0, 0); } 
          25% { transform: translate(10px, -15px); } 
          50% { transform: translate(-10px, 10px); } 
          75% { transform: translate(15px, 5px); } 
        }
        @keyframes timer-shrink { 
          0% { width: 100%; } 
          100% { width: 0%; } 
        }
        .animate-float-up { animation: float-up 0.8s steps(8) forwards; }
        .animate-heart-float { animation: heart-float 4s linear forwards; }
        .animate-event-float { animation: event-float 4s ease-in-out infinite; }
        .animate-timer-shrink { animation: timer-shrink 5s linear forwards; }
      `}} />
    </div>
  );
};

export default App;
import React, { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

const NotificationLayer = () => {
  const { activeNotification, clearNotification } = useGameStore();

  // Temporizador de borrado sincronizado con el store
  useEffect(() => {
    if (activeNotification) {
      const timer = setTimeout(() => {
        clearNotification();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [activeNotification, clearNotification]);

  if (!activeNotification) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none w-full max-w-xs px-4">
      <div className="pixel-box bg-[#FFEB3B] border-amber-600 !p-4 flex items-center gap-4 shadow-2xl animate-modal-entry pointer-events-auto overflow-hidden relative">
        <div className="bg-amber-100 p-2 border-2 border-amber-600 shrink-0">
          <i className={`bi ${activeNotification.icon} text-2xl text-amber-600 animate-pulse`}></i>
        </div>
        <div className="flex-1">
          <p className="pixel-text text-[8px] text-amber-900/50 uppercase mb-1 tracking-tighter">{activeNotification.label}</p>
          <p className="pixel-text text-[10px] text-amber-900 font-bold uppercase">{activeNotification.dynamicLabel}</p>
        </div>
        {/* Barra de progreso de cierre */}
        <div className="absolute bottom-0 left-0 h-1 bg-amber-600/30 w-full">
           <div className="h-full bg-amber-600 animate-timer-shrink"></div>
        </div>
      </div>
    </div>
  );
};

export default NotificationLayer;

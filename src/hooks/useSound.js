import { useRef, useCallback } from 'react';

export const useSound = () => {
  const audioContext = useRef(null);

  const playClickSound = useCallback(() => {
    try {
      if (!audioContext.current) {
        audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const context = audioContext.current;
      if (context.state === 'suspended') context.resume();

      const o = context.createOscillator();
      const g = context.createGain();
      o.connect(g);
      g.connect(context.destination);
      o.type = "sine";
      o.frequency.setValueAtTime(600, context.currentTime);
      o.frequency.exponentialRampToValueAtTime(10, context.currentTime + 0.1);
      g.gain.setValueAtTime(0.1, context.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.1);
      o.start();
      o.stop(context.currentTime + 0.1);
    } catch (e) { }
  }, []);

  const playLevelUpSound = useCallback(() => {
    try {
      if (!audioContext.current) {
        audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const context = audioContext.current;
      if (context.state === 'suspended') context.resume();

      const playTone = (freq, time, duration) => {
        const o = context.createOscillator();
        const g = context.createGain();
        o.connect(g);
        g.connect(context.destination);
        o.type = "square"; // Estilo retro
        o.frequency.setValueAtTime(freq, time);
        g.gain.setValueAtTime(0.1, time);
        g.gain.exponentialRampToValueAtTime(0.01, time + duration);
        o.start(time);
        o.stop(time + duration);
      };

      const now = context.currentTime;
      playTone(523.25, now, 0.15); // C5
      playTone(659.25, now + 0.15, 0.15); // E5
      playTone(783.99, now + 0.3, 0.3); // G5
    } catch (e) { }
  }, []);

  const playBuySound = useCallback(() => {
    try {
      if (!audioContext.current) {
        audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const context = audioContext.current;
      if (context.state === 'suspended') context.resume();

      const playTone = (freq, time, duration) => {
        const o = context.createOscillator();
        const g = context.createGain();
        o.connect(g);
        g.connect(context.destination);
        o.type = "square";
        o.frequency.setValueAtTime(freq, time);
        g.gain.setValueAtTime(0.05, time);
        g.gain.exponentialRampToValueAtTime(0.01, time + duration);
        o.start(time);
        o.stop(time + duration);
      };

      const now = context.currentTime;
      playTone(659.25, now, 0.1); // E5
      playTone(880.00, now + 0.1, 0.2); // A5
    } catch (e) { }
  }, []);

  return { playClickSound, playLevelUpSound, playBuySound };
};

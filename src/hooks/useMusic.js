import { useRef, useEffect, useCallback } from 'react';
import { useGameStore } from '../store/useGameStore';

const TRACKS = {
  MAIN: 'https://cdn.pixabay.com/audio/2024/11/18/audio_75f1d800c5.mp3',
  VICTORY: 'https://cdn.pixabay.com/audio/2026/01/22/audio_25e64d5b94.mp3'
};

export const useMusic = () => {
  const { isMuted, isOpened } = useGameStore();
  const mainAudioRef = useRef(null);
  const victoryAudioRef = useRef(null);
  const isStartedRef = useRef(false);

  useEffect(() => {
    // Initialize audio elements
    mainAudioRef.current = new Audio(TRACKS.MAIN);
    victoryAudioRef.current = new Audio(TRACKS.VICTORY);
    
    mainAudioRef.current.loop = true;
    victoryAudioRef.current.loop = true;
    
    mainAudioRef.current.volume = 0.4;
    victoryAudioRef.current.volume = 0.5;

    return () => {
      mainAudioRef.current?.pause();
      victoryAudioRef.current?.pause();
    };
  }, []);

  // Sync mute state
  useEffect(() => {
    if (mainAudioRef.current) mainAudioRef.current.muted = isMuted;
    if (victoryAudioRef.current) victoryAudioRef.current.muted = isMuted;
  }, [isMuted]);

  // Sync track switching
  useEffect(() => {
    if (!isStartedRef.current) return;

    if (isOpened) {
      // Transition to Victory
      mainAudioRef.current.pause();
      victoryAudioRef.current.currentTime = 0;
      victoryAudioRef.current.play().catch(() => {});
    } else {
      // Transition to Main (or back to Main on prestige)
      victoryAudioRef.current.pause();
      mainAudioRef.current.play().catch(() => {});
    }
  }, [isOpened]);

  const startMusic = useCallback(() => {
    if (isStartedRef.current) return;
    isStartedRef.current = true;
    
    if (isOpened) {
      victoryAudioRef.current.play().catch(() => {});
    } else {
      mainAudioRef.current.play().catch(() => {});
    }
  }, [isOpened]);

  return { startMusic };
};

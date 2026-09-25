import { useState, useEffect } from 'react';
import { soundManager } from '../utils/audio';

export function useSoundEffects() {
  const [isMuted, setIsMuted] = useState<boolean>(true);

  useEffect(() => {
    setIsMuted(soundManager.getMuted());
  }, []);

  const toggleSound = () => {
    const nextState = !isMuted;
    soundManager.setMuted(nextState);
    setIsMuted(nextState);
  };

  const playClick = () => soundManager.playClick();
  const playPageTurn = () => soundManager.playPageTurn();
  const playStamp = () => soundManager.playStamp();

  return {
    isMuted,
    toggleSound,
    playClick,
    playPageTurn,
    playStamp,
  };
}


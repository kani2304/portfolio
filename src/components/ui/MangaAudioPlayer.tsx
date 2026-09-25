import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Sliders } from 'lucide-react';
import { ninjaMusicEngine } from '../../utils/ninjaAudioEngine';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export const MangaAudioPlayer: React.FC = () => {
  const [audioState, setAudioState] = useState(ninjaMusicEngine.getState());
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const { playClick } = useSoundEffects();

  useEffect(() => {
    const unsubscribe = ninjaMusicEngine.subscribe((state) => {
      setAudioState(state);
    });
    return () => unsubscribe();
  }, []);

  const handleToggle = () => {
    playClick();
    if (!audioState.isPlaying) {
      ninjaMusicEngine.start();
    } else if (audioState.isPaused) {
      ninjaMusicEngine.resume();
    } else {
      ninjaMusicEngine.stop();
    }
  };

  const handlePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    if (audioState.isPaused) {
      ninjaMusicEngine.resume();
    } else {
      ninjaMusicEngine.pause();
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    ninjaMusicEngine.setVolume(val);
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClick();
    if (audioState.volume > 0) {
      ninjaMusicEngine.setVolume(0);
    } else {
      ninjaMusicEngine.setVolume(0.5);
    }
  };

  return (
    <div
      className="fixed bottom-5 left-4 sm:left-6 z-40 flex items-center gap-1.5 font-mono select-none"
      role="region"
      aria-label="Manga Background Music Controller"
    >
      {/* Primary Pill Button */}
      <div className="flex items-center bg-paper-card border-2 border-ink-900 shadow-ink-sm overflow-hidden">
        <button
          onClick={handleToggle}
          className={`flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
            audioState.isPlaying && !audioState.isPaused
              ? 'bg-ink-900 text-paper hover:bg-vermilion'
              : 'bg-paper text-ink-900 hover:bg-paper-dark'
          }`}
          title={
            audioState.isPlaying
              ? audioState.isPaused
                ? "Resume Naruto — Itachi's Theme (Senya)"
                : "Stop Naruto — Itachi's Theme (Senya)"
              : "Play Naruto — Itachi's Theme (Senya)"
          }
          aria-label={
            audioState.isPlaying
              ? audioState.isPaused
                ? 'Music paused'
                : 'Sound on'
              : 'Sound off'
          }
        >
          {/* Animated Waveform Bars when active */}
          {audioState.isPlaying && !audioState.isPaused ? (
            <span className="flex items-center gap-0.5 h-3" aria-hidden="true">
              <span className="w-0.5 h-3 bg-vermilion animate-pulse" />
              <span className="w-0.5 h-2 bg-paper animate-ping" />
              <span className="w-0.5 h-3.5 bg-vermilion animate-pulse delay-75" />
            </span>
          ) : (
            <span className="text-vermilion font-bold">♪</span>
          )}

          {/* Music State Text */}
          <span className="text-[11px] whitespace-nowrap">
            {!audioState.isPlaying
              ? '♪ SOUND OFF'
              : audioState.isPaused
              ? 'Ⅱ SENYA PAUSED'
              : '♪ SENYA (ON)'}
          </span>
        </button>

        {/* Secondary controls when playing */}
        {audioState.isPlaying && (
          <div className="flex items-center border-l border-ink-900/30 bg-paper">
            {/* Play/Pause Button */}
            <button
              onClick={handlePlayPause}
              className="p-1.5 hover:bg-paper-dark text-ink-900 transition-colors"
              title={audioState.isPaused ? 'Resume Track' : 'Pause Track'}
              aria-label={audioState.isPaused ? 'Resume' : 'Pause'}
            >
              {audioState.isPaused ? (
                <Play className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Mute Toggle */}
            <button
              onClick={handleToggleMute}
              className="p-1.5 hover:bg-paper-dark text-ink-900 transition-colors"
              title={audioState.volume === 0 ? 'Unmute' : 'Mute'}
              aria-label={audioState.volume === 0 ? 'Unmute' : 'Mute'}
            >
              {audioState.volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-vermilion" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Volume Slider Drawer Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                playClick();
                setShowVolumeSlider(!showVolumeSlider);
              }}
              className={`p-1.5 transition-colors ${
                showVolumeSlider ? 'bg-ink-900 text-paper' : 'hover:bg-paper-dark text-ink-900'
              }`}
              title="Adjust Volume"
              aria-label="Volume Slider Toggle"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Floating Volume Slider Popover */}
      {audioState.isPlaying && showVolumeSlider && (
        <div className="absolute bottom-11 left-0 p-2.5 bg-paper-card border-2 border-ink-900 shadow-ink-md flex flex-col gap-1.5 z-50 min-w-[140px]">
          <div className="flex items-center justify-between text-[10px] text-muted font-bold uppercase">
            <span>VOLUME</span>
            <span className="text-ink-900">{Math.round(audioState.volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={audioState.volume}
            onChange={handleVolumeChange}
            className="w-full accent-ink-900 cursor-pointer h-1.5 bg-ink-200"
            aria-label="Master Music Volume"
          />
          <span className="text-[9px] text-ink-600 font-sans italic leading-tight">
            Naruto: Shippūden — Itachi's Theme (Senya)
          </span>
        </div>
      )}
    </div>
  );
};


// Naruto - Itachi Theme (Senya) Background Music Engine
// Plays the uploaded Naruto_-_Itachi_Theme_Song_-_Senya_(mp3.pm).mp3 with smooth looping, fade-in/fade-out, and volume controls.

export interface AudioEngineState {
  isPlaying: boolean;
  isPaused: boolean;
  volume: number;
  trackTitle: string;
}

class NinjaMusicEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying: boolean = false;
  private isPaused: boolean = false;
  private volume: number = 0.5; // Default 50%
  private fadeInterval: number | null = null;
  private trackTitle: string = "Naruto — Itachi's Theme (Senya)";
  private subscribers: Array<(state: AudioEngineState) => void> = [];

  // Audio source candidates (primary user file + fallback URL-safe alias)
  private audioSources = [
    '/assets/Naruto_-_Itachi_Theme_Song_-_Senya_(mp3.pm).mp3',
    '/assets/naruto-senya.mp3',
  ];
  private currentSourceIndex = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      const savedVolume = sessionStorage.getItem('ninja_music_vol');
      if (savedVolume) {
        this.volume = parseFloat(savedVolume);
      }
    }
  }

  private initAudio() {
    if (!this.audio && typeof window !== 'undefined') {
      this.audio = new Audio(this.audioSources[this.currentSourceIndex]);
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = this.volume;

      // Handle loading error by trying alternate path
      this.audio.addEventListener('error', () => {
        if (this.currentSourceIndex < this.audioSources.length - 1) {
          this.currentSourceIndex++;
          if (this.audio) {
            this.audio.src = this.audioSources[this.currentSourceIndex];
            if (this.isPlaying && !this.isPaused) {
              this.audio.play().catch(() => {});
            }
          }
        }
      });

      this.audio.addEventListener('ended', () => {
        if (this.audio) {
          this.audio.currentTime = 0;
          this.audio.play().catch(() => {});
        }
      });
    }
  }

  public subscribe(cb: (state: AudioEngineState) => void) {
    this.subscribers.push(cb);
    cb(this.getState());
    return () => {
      this.subscribers = this.subscribers.filter((s) => s !== cb);
    };
  }

  private notify() {
    const state = this.getState();
    this.subscribers.forEach((cb) => cb(state));
  }

  private clearFade() {
    if (this.fadeInterval !== null) {
      clearInterval(this.fadeInterval);
      this.fadeInterval = null;
    }
  }

  public start() {
    this.initAudio();
    if (!this.audio) return;

    this.clearFade();
    this.isPlaying = true;
    this.isPaused = false;
    this.audio.currentTime = 0;
    this.audio.volume = 0;

    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.fadeIn(this.volume, 800);
          this.notify();
        })
        .catch((err) => {
          console.warn('Audio playback prevented by browser autoplay policy:', err);
          this.isPlaying = false;
          this.notify();
        });
    }
    this.notify();
  }

  public pause() {
    if (!this.isPlaying || this.isPaused || !this.audio) return;

    this.clearFade();
    this.fadeOut(350, () => {
      if (this.audio) {
        this.audio.pause();
      }
      this.isPaused = true;
      this.notify();
    });
  }

  public resume() {
    if (!this.isPlaying || !this.isPaused) {
      this.start();
      return;
    }
    this.initAudio();
    if (!this.audio) return;

    this.clearFade();
    this.isPaused = false;
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.fadeIn(this.volume, 500);
          this.notify();
        })
        .catch((err) => {
          console.warn('Audio resume error:', err);
          this.notify();
        });
    }
    this.notify();
  }

  public stop() {
    if (!this.isPlaying || !this.audio) return;

    this.clearFade();
    this.fadeOut(400, () => {
      if (this.audio) {
        this.audio.pause();
        this.audio.currentTime = 0;
      }
      this.isPlaying = false;
      this.isPaused = false;
      this.notify();
    });
  }

  public toggle() {
    if (!this.isPlaying) {
      this.start();
    } else if (this.isPaused) {
      this.resume();
    } else {
      this.stop();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('ninja_music_vol', this.volume.toString());
    }
    if (this.audio && this.isPlaying && !this.isPaused) {
      this.audio.volume = this.volume;
    }
    this.notify();
  }

  private fadeIn(targetVolume: number, durationMs: number) {
    if (!this.audio) return;
    const steps = 20;
    const stepTime = Math.max(16, durationMs / steps);
    const volStep = targetVolume / steps;
    let currentStep = 0;

    this.fadeInterval = window.setInterval(() => {
      currentStep++;
      if (this.audio) {
        this.audio.volume = Math.min(targetVolume, currentStep * volStep);
      }
      if (currentStep >= steps) {
        this.clearFade();
        if (this.audio) this.audio.volume = targetVolume;
      }
    }, stepTime);
  }

  private fadeOut(durationMs: number, onComplete: () => void) {
    if (!this.audio) {
      onComplete();
      return;
    }
    const startVolume = this.audio.volume;
    const steps = 15;
    const stepTime = Math.max(16, durationMs / steps);
    let currentStep = 0;

    this.fadeInterval = window.setInterval(() => {
      currentStep++;
      if (this.audio) {
        this.audio.volume = Math.max(0, startVolume * (1 - currentStep / steps));
      }
      if (currentStep >= steps) {
        this.clearFade();
        onComplete();
      }
    }, stepTime);
  }

  public getState(): AudioEngineState {
    return {
      isPlaying: this.isPlaying,
      isPaused: this.isPaused,
      volume: this.volume,
      trackTitle: this.trackTitle,
    };
  }
}

export const ninjaMusicEngine = new NinjaMusicEngine();

import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TimerService {
  public isActive = signal<boolean>(false);
  public isPaused = signal<boolean>(false);
  public remainingSeconds = signal<number>(0);
  public totalSeconds = signal<number>(60);
  public currentExerciseName = signal<string>('');

  private intervalRef: any = null;
  private wakeLockSentinel: any = null;
  private audioCtx: any = null;

  public progressPercent = computed(() => {
    const total = this.totalSeconds();
    const remaining = this.remainingSeconds();
    if (total <= 0) return 0;
    return Math.max(0, Math.min(100, Math.round(((total - remaining) / total) * 100)));
  });

  public formattedTime = computed(() => {
    const rem = this.remainingSeconds();
    const mins = Math.floor(rem / 60);
    const secs = rem % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  });

  constructor() {
    this.setupVisibilityChange();
  }

  public startTimer(seconds: number, exerciseName: string = ''): void {
    this.stopTimer();
    this.totalSeconds.set(seconds);
    this.remainingSeconds.set(seconds);
    this.currentExerciseName.set(exerciseName);
    this.isActive.set(true);
    this.isPaused.set(false);

    this.requestWakeLock();

    this.intervalRef = setInterval(() => {
      if (!this.isPaused()) {
        const current = this.remainingSeconds();
        if (current <= 1) {
          this.remainingSeconds.set(0);
          this.handleTimerComplete();
        } else {
          this.remainingSeconds.set(current - 1);
        }
      }
    }, 1000);
  }

  public pauseTimer(): void {
    if (this.isActive()) {
      this.isPaused.set(true);
    }
  }

  public resumeTimer(): void {
    if (this.isActive()) {
      this.isPaused.set(false);
    }
  }

  public addSeconds(extra: number = 30): void {
    if (this.isActive()) {
      this.remainingSeconds.update(s => s + extra);
      this.totalSeconds.update(t => t + extra);
    }
  }

  public stopTimer(): void {
    if (this.intervalRef) {
      clearInterval(this.intervalRef);
      this.intervalRef = null;
    }
    this.isActive.set(false);
    this.isPaused.set(false);
    this.releaseWakeLock();
  }

  private handleTimerComplete(): void {
    this.playBeepSound();
    this.triggerVibration();
    setTimeout(() => {
      this.stopTimer();
    }, 2500);
  }

  /**
   * Generates clean audio beep using Web Audio API synthesis.
   * Completely offline, zero audio file download dependencies!
   */
  private playBeepSound(): void {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!this.audioCtx) {
        this.audioCtx = new AudioContextClass();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      // Play 3 melodic alert beeps
      const now = this.audioCtx.currentTime;
      [0, 0.25, 0.5].forEach((offset, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 2 ? 880 : 587.33, now + offset); // D5 -> A5
        gain.gain.setValueAtTime(0.3, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.2);
      });
    } catch (e) {
      console.warn('Web Audio beep not permitted or failed', e);
    }
  }

  private triggerVibration(): void {
    try {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([200, 100, 200, 100, 400]);
      }
    } catch (e) {
      // Ignore vibration error on unsupported hardware
    }
  }

  public async requestWakeLock(): Promise<void> {
    try {
      if (typeof navigator !== 'undefined' && 'wakeLock' in navigator && !this.wakeLockSentinel) {
        this.wakeLockSentinel = await (navigator as any).wakeLock.request('screen');
        this.wakeLockSentinel.addEventListener('release', () => {
          this.wakeLockSentinel = null;
        });
      }
    } catch (err) {
      console.log('Wake Lock request refused or unsupported', err);
    }
  }

  public releaseWakeLock(): void {
    try {
      if (this.wakeLockSentinel) {
        this.wakeLockSentinel.release();
        this.wakeLockSentinel = null;
      }
    } catch (err) {
      // Ignore
    }
  }

  private setupVisibilityChange(): void {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', async () => {
        if (document.visibilityState === 'visible' && this.isActive()) {
          await this.requestWakeLock();
        }
      });
    }
  }
}

import { Injectable, NgZone, inject } from '@angular/core';
import Lenis from 'lenis';

export interface ScrollState {
  scroll: number;
  limit: number;
  progress: number;
}

@Injectable({
  providedIn: 'root'
})
export class SmoothScrollService {
  private readonly ngZone = inject(NgZone);
  private lenis: Lenis | null = null;
  private readonly listeners = new Set<(state: ScrollState) => void>();
  private scrollAnimRafId: number | null = null;
  private isInitialized = false;

  init(): void {
    if (this.isInitialized || typeof window === 'undefined') return;
    this.isInitialized = true;

    this.ngZone.runOutsideAngular(() => {
      this.lenis = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        lerp: 0.1,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        allowNestedScroll: true,
        anchors: {
          offset: -84,
          duration: 1.0
        }
      });

      this.lenis.on('scroll', (instance: Lenis) => {
        const state: ScrollState = {
          scroll: instance.scroll,
          limit: instance.limit,
          progress: instance.limit > 0 ? Math.min(1, Math.max(0, instance.scroll / instance.limit)) : 0
        };
        this.listeners.forEach(cb => cb(state));
      });

      this.emitCurrentState();
    });
  }

  destroy(): void {
    this.cancelManualAnimation();
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
    this.listeners.clear();
    this.isInitialized = false;
  }

  onScroll(callback: (state: ScrollState) => void): () => void {
    this.listeners.add(callback);
    callback(this.getCurrentState());
    return () => {
      this.listeners.delete(callback);
    };
  }

  scrollTo(target: string | number | HTMLElement, offset: number = -84, durationSec: number = 1.0): void {
    this.cancelManualAnimation();

    // Garante que o Lenis esteja ativo e recalculado antes de animar
    if (this.lenis) {
      this.lenis.resize();
      this.lenis.scrollTo(target, {
        offset: typeof target === 'number' ? 0 : offset,
        duration: durationSec,
        easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
        force: true
      });
      return;
    }

    // Fallback com animação fluida garantida via requestAnimationFrame
    let targetY = 0;
    if (typeof target === 'number') {
      targetY = target;
    } else {
      const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
      if (!el) return;
      targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    const durationMs = durationSec * 1000;
    const startTime = performance.now();

    const step = (now: number): void => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, startY + distance * eased);
      this.emitCurrentState();

      if (progress < 1) {
        this.scrollAnimRafId = window.requestAnimationFrame(step);
      } else {
        this.scrollAnimRafId = null;
      }
    };

    this.ngZone.runOutsideAngular(() => {
      this.scrollAnimRafId = window.requestAnimationFrame(step);
    });
  }

  stop(): void {
    this.cancelManualAnimation();
    this.lenis?.stop();
  }

  start(): void {
    this.lenis?.start();
    this.lenis?.resize();
  }

  resize(): void {
    this.lenis?.resize();
  }

  private cancelManualAnimation(): void {
    if (this.scrollAnimRafId !== null) {
      window.cancelAnimationFrame(this.scrollAnimRafId);
      this.scrollAnimRafId = null;
    }
  }

  private getCurrentState(): ScrollState {
    if (this.lenis) {
      return {
        scroll: this.lenis.scroll,
        limit: this.lenis.limit,
        progress: this.lenis.limit > 0 ? Math.min(1, Math.max(0, this.lenis.scroll / this.lenis.limit)) : 0
      };
    }
    const scroll = window.scrollY;
    const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    return {
      scroll,
      limit,
      progress: limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0
    };
  }

  private emitCurrentState(): void {
    const state = this.getCurrentState();
    this.listeners.forEach(cb => cb(state));
  }
}

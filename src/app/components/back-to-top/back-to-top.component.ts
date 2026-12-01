import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject, signal } from '@angular/core';
import { ScrollState, SmoothScrollService } from '../../services/smooth-scroll.service';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  template: `
    <button type="button" 
            class="back-to-top-btn" 
            [class.visible]="isVisible()" 
            (click)="scrollToTop()" 
            aria-label="Voltar ao início da página"
            title="Voltar ao topo">
      <svg class="progress-ring" width="48" height="48" viewBox="0 0 48 48">
        <circle class="progress-ring-bg" stroke="#e2e8f0" stroke-width="3" fill="transparent" r="21" cx="24" cy="24"/>
        <circle #progressCircle class="progress-ring-fill" stroke="#28a745" stroke-width="3" fill="transparent" r="21" cx="24" cy="24"
                [attr.stroke-dasharray]="circumference"
                [attr.stroke-dashoffset]="circumference"/>
      </svg>
      <i class="bi bi-chevron-up back-to-top-icon"></i>
    </button>
  `
})
export class BackToTopComponent implements OnInit, OnDestroy {
  private readonly smoothScroll = inject(SmoothScrollService);

  @ViewChild('progressCircle', { static: true })
  private progressCircleRef?: ElementRef<SVGCircleElement>;

  readonly isVisible = signal<boolean>(false);
  readonly circumference = 2 * Math.PI * 21; // ~131.95
  private unsubscribeScroll: (() => void) | null = null;

  ngOnInit(): void {
    this.unsubscribeScroll = this.smoothScroll.onScroll((state) => this.updateProgress(state));
  }

  ngOnDestroy(): void {
    this.unsubscribeScroll?.();
  }

  private updateProgress(state: ScrollState): void {
    const visible = state.scroll > 300;
    if (this.isVisible() !== visible) {
      this.isVisible.set(visible);
    }

    if (this.progressCircleRef?.nativeElement) {
      const offset = this.circumference * (1 - state.progress);
      this.progressCircleRef.nativeElement.style.strokeDashoffset = `${offset}`;
    }
  }

  scrollToTop(): void {
    this.smoothScroll.scrollTo(0);
  }
}

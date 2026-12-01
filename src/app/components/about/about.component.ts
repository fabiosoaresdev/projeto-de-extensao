import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SmoothScrollService } from '../../services/smooth-scroll.service';

export type UnifiedTab = 'apresentacao' | 'projeto';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html'
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  private readonly smoothScroll = inject(SmoothScrollService);

  @ViewChild('unifiedSection', { static: true })
  private unifiedSectionRef?: ElementRef<HTMLElement>;

  readonly activeTab = signal<UnifiedTab>('apresentacao');
  readonly transitionDirection = signal<'forward' | 'backward'>('forward');
  readonly isRevealed = signal<boolean>(false);

  private observer: IntersectionObserver | null = null;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined' || !this.unifiedSectionRef?.nativeElement) {
      this.isRevealed.set(true);
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          this.isRevealed.set(true);
          this.observer?.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    this.observer.observe(this.unifiedSectionRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  selectTab(tab: UnifiedTab): void {
    if (this.activeTab() === tab) return;
    this.transitionDirection.set(tab === 'projeto' ? 'forward' : 'backward');
    this.activeTab.set(tab);

    // Recalcula a altura do documento no Lenis após a transição
    window.setTimeout(() => this.smoothScroll.resize(), 60);
  }
}

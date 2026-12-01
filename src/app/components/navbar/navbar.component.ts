import { Component, ElementRef, NgZone, OnDestroy, OnInit, ViewChild, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { ScrollState, SmoothScrollService } from '../../services/smooth-scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly ngZone = inject(NgZone);
  private readonly router = inject(Router);
  private readonly smoothScroll = inject(SmoothScrollService);

  @ViewChild('progressBar', { static: true })
  private progressBarRef?: ElementRef<HTMLDivElement>;

  readonly isScrolled = signal<boolean>(false);
  readonly isMobileMenuOpen = signal<boolean>(false);
  readonly activeSection = signal<string>('inicio');

  private readonly sectionIds = ['inicio', 'oficinas', 'feirantes', 'galeria'];
  private unsubscribeScroll: (() => void) | null = null;
  private routerSub: Subscription | null = null;

  private readonly handleResize = (): void => {
    if (window.innerWidth >= 1200 && this.isMobileMenuOpen()) {
      this.ngZone.run(() => this.isMobileMenuOpen.set(false));
    }
  };

  ngOnInit(): void {
    this.unsubscribeScroll = this.smoothScroll.onScroll((state) => this.onScrollUpdate(state));
    this.routerSub = this.router.events
      .pipe(filter((evt): evt is NavigationEnd => evt instanceof NavigationEnd))
      .subscribe((evt) => {
        if (evt.urlAfterRedirects.startsWith('/catalogo')) {
          this.activeSection.set('catalogo');
        }
      });

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('resize', this.handleResize, { passive: true });
    });
  }

  ngOnDestroy(): void {
    this.unsubscribeScroll?.();
    this.routerSub?.unsubscribe();
    window.removeEventListener('resize', this.handleResize);
  }

  private onScrollUpdate(state: ScrollState): void {
    if (this.progressBarRef?.nativeElement) {
      this.progressBarRef.nativeElement.style.transform = `scaleX(${state.progress})`;
    }

    const scrolled = state.scroll > 30;
    if (this.isScrolled() !== scrolled) {
      this.isScrolled.set(scrolled);
    }

    if (this.router.url.startsWith('/catalogo')) {
      if (this.activeSection() !== 'catalogo') {
        this.activeSection.set('catalogo');
      }
      return;
    }

    const scrollPos = state.scroll + 150;
    let current = 'inicio';
    for (let i = this.sectionIds.length - 1; i >= 0; i--) {
      const id = this.sectionIds[i];
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        current = id;
        break;
      }
    }
    if (this.activeSection() !== current) {
      this.activeSection.set(current);
    }
  }

  scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    event.stopPropagation();
    this.closeMobileMenu();

    if (this.router.url.startsWith('/catalogo')) {
      this.router.navigateByUrl('/').then(() => {
        setTimeout(() => {
          if (sectionId === 'inicio') {
            this.smoothScroll.scrollTo(0);
          } else {
            this.smoothScroll.scrollTo(`#${sectionId}`, -84);
          }
        }, 80);
      });
      return;
    }

    if (sectionId === 'inicio') {
      this.smoothScroll.scrollTo(0);
      return;
    }
    this.smoothScroll.scrollTo(`#${sectionId}`, -84);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(val => !val);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}

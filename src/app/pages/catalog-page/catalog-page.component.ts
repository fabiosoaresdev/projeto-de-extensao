import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { ProjectService } from '../../services/project.service';
import { LightboxService } from '../../services/lightbox.service';
import { SmoothScrollService } from '../../services/smooth-scroll.service';

export interface CatalogChapter {
  label: string;
  startPage: number;
  endPage: number;
}

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './catalog-page.component.html'
})
export class CatalogPageComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly projectService = inject(ProjectService);
  private readonly lightbox = inject(LightboxService);
  private readonly smoothScroll = inject(SmoothScrollService);

  @ViewChild('catalogStrip')
  private catalogStripRef?: ElementRef<HTMLDivElement>;

  readonly catalogPages = this.projectService.catalogPages;
  readonly organizations = this.projectService.organizations;
  readonly entrepreneurs = this.projectService.entrepreneurs;

  readonly pdfUrl = 'docs/catalogo-feira-agroecologica-uneb.pdf';

  readonly chapters: CatalogChapter[] = [
    { label: 'Capa & Ficha', startPage: 1, endPage: 3 },
    { label: 'Apresentação', startPage: 4, endPage: 5 },
    { label: 'Coletivos', startPage: 6, endPage: 9 },
    { label: 'Empreendedores', startPage: 10, endPage: 29 },
    { label: 'Oficinas', startPage: 30, endPage: 32 },
    { label: 'Conclusão', startPage: 33, endPage: 35 }
  ];

  readonly orgPageMap: Record<string, number> = {
    COOAMA: 6,
    'Amigos da Arte': 7,
    AHORGSAJ: 8,
    AACS: 9
  };

  readonly entrepreneurPageMap: Record<string, number> = {
    'José Roberto': 11,
    'Rita de Cássia': 14,
    'Eva e Nathália': 17,
    'Neia Guedes': 20,
    'Joanice Santos': 22,
    'Lídia Ramos': 24,
    'Joana Silva': 26,
    Rosangela: 28
  };

  readonly activeIndex = signal<number>(0);
  readonly activeTab = signal<'viewer' | 'details'>('viewer');
  readonly isAutoPlaying = signal<boolean>(false);
  readonly slideDirection = signal<'next' | 'prev' | null>(null);

  // Estado de swipe touch para folhear no mobile
  readonly dragOffsetX = signal<number>(0);
  readonly isDragging = signal<boolean>(false);

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;
  private touchStartX = 0;
  private touchStartY = 0;
  private swipeLockedAxis: 'x' | 'y' | null = null;
  private didSwipe = false;

  readonly currentPage = computed(() => {
    const pages = this.catalogPages();
    return pages[this.activeIndex()] || pages[0];
  });

  readonly progressPercent = computed(() => {
    const total = this.catalogPages().length;
    return total > 0 ? Math.round(((this.activeIndex() + 1) / total) * 100) : 0;
  });

  ngOnInit(): void {
    this.title.setTitle('Catálogo Oficial (35 páginas) | Feira Agroecológica UNEB Campus V');
    this.meta.updateTag({
      name: 'description',
      content: 'Folheie todas as 35 páginas do Catálogo Oficial da Feira Agroecológica da UNEB Campus V com associações, cooperativa, empreendedores, oficinas e ficha técnica completa.'
    });

    this.smoothScroll.stop();
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    this.smoothScroll.start();
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (this.lightbox.isOpen()) return;

    if (event.key === 'Escape') {
      this.closeModal();
    } else if (event.key === 'ArrowRight' && this.activeTab() === 'viewer') {
      this.nextPage();
    } else if (event.key === 'ArrowLeft' && this.activeTab() === 'viewer') {
      this.prevPage();
    }
  }

  setTab(tab: 'viewer' | 'details'): void {
    this.activeTab.set(tab);
    if (tab !== 'viewer') {
      this.stopAutoPlay();
    }
  }

  selectPage(index: number): void {
    const current = this.activeIndex();
    if (index >= 0 && index < this.catalogPages().length && index !== current) {
      this.triggerSlide(index > current ? 'next' : 'prev');
      this.activeIndex.set(index);
      this.scrollActiveThumbIntoView(index);
    }
  }

  goToPageNumber(pageNumber: number): void {
    const idx = this.catalogPages().findIndex(p => p.pageNumber === pageNumber);
    if (idx !== -1) {
      this.activeTab.set('viewer');
      this.selectPage(idx);
    }
  }

  isChapterActive(chapter: CatalogChapter): boolean {
    const pageNum = this.currentPage().pageNumber;
    return pageNum >= chapter.startPage && pageNum <= chapter.endPage;
  }

  nextPage(): void {
    this.triggerSlide('next');
    const next = (this.activeIndex() + 1) % this.catalogPages().length;
    this.activeIndex.set(next);
    this.scrollActiveThumbIntoView(next);
  }

  prevPage(): void {
    this.triggerSlide('prev');
    const total = this.catalogPages().length;
    const prev = (this.activeIndex() - 1 + total) % total;
    this.activeIndex.set(prev);
    this.scrollActiveThumbIntoView(prev);
  }

  // Gestos de Swipe (Mobile & Touch)
  onTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
    this.swipeLockedAxis = null;
    this.didSwipe = false;
    this.isDragging.set(true);
  }

  onTouchMove(event: TouchEvent): void {
    if (!this.isDragging() || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = touch.clientX - this.touchStartX;
    const dy = touch.clientY - this.touchStartY;

    if (this.swipeLockedAxis === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      this.swipeLockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (this.swipeLockedAxis === 'x') {
      event.preventDefault();
      const clamped = Math.max(-140, Math.min(140, dx));
      this.dragOffsetX.set(clamped);
      if (Math.abs(dx) > 12) {
        this.didSwipe = true;
      }
    }
  }

  onTouchEnd(): void {
    if (!this.isDragging()) return;
    const dx = this.dragOffsetX();
    this.isDragging.set(false);
    this.dragOffsetX.set(0);

    if (this.swipeLockedAxis === 'x' && Math.abs(dx) >= 42) {
      this.stopAutoPlay();
      if (dx < 0) {
        this.nextPage();
      } else {
        this.prevPage();
      }
    }

    this.swipeLockedAxis = null;
  }

  onStageImageClick(): void {
    if (this.didSwipe) {
      this.didSwipe = false;
      return;
    }
    this.openFullscreen();
  }

  toggleAutoPlay(): void {
    if (this.isAutoPlaying()) {
      this.stopAutoPlay();
    } else {
      this.isAutoPlaying.set(true);
      this.autoPlayTimer = setInterval(() => this.nextPage(), 3500);
    }
  }

  private stopAutoPlay(): void {
    this.isAutoPlaying.set(false);
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  private triggerSlide(dir: 'next' | 'prev'): void {
    this.slideDirection.set(null);
    window.requestAnimationFrame(() => {
      this.slideDirection.set(dir);
    });
  }

  private scrollActiveThumbIntoView(index: number): void {
    window.setTimeout(() => {
      const strip = this.catalogStripRef?.nativeElement;
      if (!strip) return;
      const item = strip.children[index] as HTMLElement | undefined;
      if (item) {
        item.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }, 40);
  }

  openFullscreen(): void {
    const items = this.catalogPages().map(p => ({
      src: p.src,
      alt: p.title,
      caption: `${p.label} — ${p.title}`
    }));
    this.lightbox.open(items, this.activeIndex());
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('catalog-route-modal')) {
      this.closeModal();
    }
  }

  closeModal(): void {
    this.router.navigateByUrl('/');
  }
}

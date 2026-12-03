import { Component, inject, signal } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { LightboxService } from '../../services/lightbox.service';
import { SmoothScrollService } from '../../services/smooth-scroll.service';
import { GalleryItem } from '../../models/project.models';

export type GalleryTab = 'fotos' | 'video' | 'depoimentos';

const GALLERY_TAB_ORDER: readonly GalleryTab[] = ['fotos', 'video', 'depoimentos'];

@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.component.html'
})
export class GalleryComponent {
  private readonly projectService = inject(ProjectService);
  private readonly lightbox = inject(LightboxService);
  private readonly smoothScroll = inject(SmoothScrollService);

  readonly allItems = this.projectService.galleryItems;
  readonly testimonials = this.projectService.testimonials;
  readonly activeTab = signal<GalleryTab>('fotos');
  readonly transitionDirection = signal<'forward' | 'backward'>('forward');
  readonly fempaVideoSrc = 'images/stand na fempa/WhatsApp Video 2026-11-30 at 21.25.47.mp4';

  setTab(tab: GalleryTab): void {
    const currentTab = this.activeTab();
    if (currentTab === tab) return;
    const currentIndex = GALLERY_TAB_ORDER.indexOf(currentTab);
    const nextIndex = GALLERY_TAB_ORDER.indexOf(tab);
    this.transitionDirection.set(nextIndex >= currentIndex ? 'forward' : 'backward');
    this.activeTab.set(tab);
    window.setTimeout(() => this.smoothScroll.resize(), 60);
  }

  openLightbox(item: GalleryItem): void {
    const list = this.allItems();
    const index = list.findIndex(i => i.id === item.id);
    this.lightbox.open(
      list.map(i => ({ src: i.src, alt: i.alt })),
      Math.max(0, index)
    );
  }
}

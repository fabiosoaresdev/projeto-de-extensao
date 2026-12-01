import { Component, inject, signal } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { LightboxService } from '../../services/lightbox.service';
import { SmoothScrollService } from '../../services/smooth-scroll.service';
import { GalleryItem } from '../../models/project.models';

export type GalleryTab = 'fotos' | 'video';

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
  readonly activeTab = signal<GalleryTab>('fotos');
  readonly fempaVideoSrc = 'images/stand na fempa/WhatsApp Video 2026-11-30 at 21.25.47.mp4';

  setTab(tab: GalleryTab): void {
    if (this.activeTab() === tab) return;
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

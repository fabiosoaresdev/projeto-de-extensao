import { Component, HostListener, inject } from '@angular/core';
import { LightboxService } from '../../services/lightbox.service';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  templateUrl: './lightbox.component.html'
})
export class LightboxComponent {
  readonly lightbox = inject(LightboxService);

  private touchStartX = 0;
  private touchStartY = 0;

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (!this.lightbox.isOpen()) return;

    if (event.key === 'Escape') {
      this.lightbox.close();
    } else if (event.key === 'ArrowRight') {
      this.lightbox.next();
    } else if (event.key === 'ArrowLeft') {
      this.lightbox.prev();
    }
  }

  onTouchStart(event: TouchEvent): void {
    if (event.touches.length !== 1) return;
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    if (event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - this.touchStartX;
    const dy = event.changedTouches[0].clientY - this.touchStartY;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        this.lightbox.next();
      } else {
        this.lightbox.prev();
      }
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('lightbox-backdrop')) {
      this.lightbox.close();
    }
  }
}

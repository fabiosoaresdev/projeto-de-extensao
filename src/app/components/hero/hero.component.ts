import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LightboxService } from '../../services/lightbox.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  constructor(private readonly lightbox: LightboxService) {}

  openPreview(): void {
    this.lightbox.open([
      {
        src: 'images/capa-do-site.jpeg',
        alt: 'Feira Agroecológica na UNEB Campus V',
        caption: 'Feira Agroecológica na UNEB Campus V - Santo Antônio de Jesus'
      }
    ], 0);
  }
}

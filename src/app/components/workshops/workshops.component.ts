import { Component, inject } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { LightboxService } from '../../services/lightbox.service';
import { Workshop } from '../../models/project.models';

@Component({
  selector: 'app-workshops',
  standalone: true,
  templateUrl: './workshops.component.html'
})
export class WorkshopsComponent {
  private readonly projectService = inject(ProjectService);
  private readonly lightbox = inject(LightboxService);

  readonly workshops = this.projectService.workshops;

  openWorkshopGallery(workshop: Workshop, startIndex: number): void {
    const items = [
      { src: workshop.mainPhoto.src, alt: workshop.mainPhoto.alt },
      ...workshop.subPhotos.map(sub => ({ src: sub.src, alt: sub.alt }))
    ];
    this.lightbox.open(items, startIndex);
  }
}

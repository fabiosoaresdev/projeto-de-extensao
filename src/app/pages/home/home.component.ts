import { Component, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutComponent } from '../../components/about/about.component';
import { WorkshopsComponent } from '../../components/workshops/workshops.component';
import { CatalogComponent } from '../../components/catalog/catalog.component';
import { FeirantesComponent } from '../../components/feirantes/feirantes.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';
import { CreditsComponent } from '../../components/credits/credits.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    WorkshopsComponent,
    CatalogComponent,
    FeirantesComponent,
    GalleryComponent,
    CreditsComponent
  ],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  ngOnInit(): void {
    this.title.setTitle('Feira Agroecológica UNEB Campus V | DCH V – Santo Antônio de Jesus');
    this.meta.updateTag({
      name: 'description',
      content: 'A Feira Agroecológica da UNEB Campus V valoriza a agricultura familiar, a produção artesanal e a economia solidária em Santo Antônio de Jesus – BA.'
    });
  }
}

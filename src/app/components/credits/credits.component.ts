import { Component, HostListener, OnDestroy, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SmoothScrollService } from '../../services/smooth-scroll.service';

export interface DocenteItem {
  name: string;
  role: string;
  year: string;
}

export interface DiscenteItem {
  name: string;
  group: 'Equipe Editorial' | 'Levantamento e Conteúdo';
  year: string;
}

@Component({
  selector: 'app-credits',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './credits.component.html'
})
export class CreditsComponent implements OnDestroy {
  private readonly smoothScroll = inject(SmoothScrollService);

  readonly activeModal = signal<'docentes' | 'discentes' | null>(null);
  readonly discenteSearch = signal<string>('');

  readonly docentes: DocenteItem[] = [
    {
      name: 'Prof.ª Elenita Barbosa de Souza',
      role: 'Gestão Ambiental e Sustentabilidade · Organização e Coordenação do Catálogo',
      year: '2026'
    },
    {
      name: 'Prof.ª Mayara Maria de Jesus Almeida',
      role: 'Gestão da Inovação Tecnológica · Metodologia e Facilitação das Oficinas',
      year: '2026'
    }
  ];

  readonly discentes: DiscenteItem[] = [
    // Equipe Editorial
    { name: 'André Silva de Andrade', group: 'Equipe Editorial', year: '2026' },
    { name: 'Bruna Oliveira dos Santos Costa', group: 'Equipe Editorial', year: '2026' },
    { name: 'Emanuelly Silva dos Santos', group: 'Equipe Editorial', year: '2026' },
    { name: 'Fabiane Oliveira de França', group: 'Equipe Editorial', year: '2026' },
    { name: 'Gabriel da Paz Oliveira', group: 'Equipe Editorial', year: '2026' },
    { name: 'Raíssa Nascimento da Conceição', group: 'Equipe Editorial', year: '2026' },
    { name: 'Ricardo Magalhães Andrade', group: 'Equipe Editorial', year: '2026' },
    { name: 'Vanessa Santos Pereira', group: 'Equipe Editorial', year: '2026' },
    // Levantamento de Informações e Produção dos Conteúdos
    { name: 'Alessandra de Jesus Barbosa', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Brenno Costa Moreira', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Cecília Correia Moreira', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Damião Vinícius de Oliveira dos Santos', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'David Cristyan Andrade dos Santos', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Éverton Barbosa Santos', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Flávia Couceiros de Matos', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Gabriel Souza de Oliveira', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Gabriella Santos Bispo', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Isabella Ferreira Lessa', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Jailane Silva Santos', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Juliana Nogueira da Silva', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Kauan Souza de Jesus', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Luiz Gustavo Rodrigues Couto', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Mariana Bastos Lirio de Jesus', group: 'Levantamento e Conteúdo', year: '2026' },
    { name: 'Uilton de Almeida Souza', group: 'Levantamento e Conteúdo', year: '2026' }
  ];

  readonly filteredDiscentes = computed(() => {
    const q = this.discenteSearch().trim().toLowerCase();
    if (!q) return this.discentes;
    return this.discentes.filter(
      d => d.name.toLowerCase().includes(q) || d.group.toLowerCase().includes(q) || d.year.includes(q)
    );
  });

  openModal(type: 'docentes' | 'discentes'): void {
    this.discenteSearch.set('');
    this.activeModal.set(type);
    this.smoothScroll.stop();
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    if (!this.activeModal()) return;
    this.activeModal.set(null);
    document.body.style.overflow = '';
    this.smoothScroll.start();
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('credits-modal-overlay')) {
      this.closeModal();
    }
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.activeModal()) {
      this.closeModal();
    }
  }

  ngOnDestroy(): void {
    if (this.activeModal()) {
      document.body.style.overflow = '';
      this.smoothScroll.start();
    }
  }
}

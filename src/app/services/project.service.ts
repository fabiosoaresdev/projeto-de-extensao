import { Injectable, signal } from '@angular/core';
import { GalleryItem, TestimonialVideo, CatalogPage, Organization, Entrepreneur, Workshop } from '../models/project.models';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  readonly organizations = signal<Organization[]>([
    {
      name: 'COOAMA',
      origin: 'Amargosa',
      since: 'Desde 2009',
      description: 'Cooperativa de agricultura familiar e economia solidária do Vale do Jiquiriçá, referência em produção agroecológica.'
    },
    {
      name: 'Amigos da Arte',
      origin: 'Sto. Antônio de Jesus',
      since: 'Desde 2015',
      description: 'Coletivo de economia criativa reunindo artesãos, produtores de cosméticos naturais e culinaristas da nossa região.'
    },
    {
      name: 'AHORGSAJ',
      origin: 'Faz. Bom Jardim',
      since: 'Desde 2022',
      description: 'Associação de agricultores agroecológicos e orgânicos com comercialização sem intermediários direto ao consumidor.'
    },
    {
      name: 'AACS',
      origin: 'Sapucaia',
      since: 'Desde 1989',
      description: '118 associados e a renomada marca Sabor do Recôncavo, com moderna agroindústria comunitária de processamento.'
    }
  ]);

  readonly entrepreneurs = signal<Entrepreneur[]>([
    { name: 'José Roberto', specialty: 'Hortaliças frescas e frutas da estação' },
    { name: 'Rita de Cássia', specialty: 'Bordados artísticos e panos decorados' },
    { name: 'Eva e Nathália', specialty: 'Produtos naturais e sabonetes artesanais' },
    { name: 'Neia Guedes', specialty: 'Hortaliças, temperos e ervas aromáticas' },
    { name: 'Joanice Santos', specialty: 'Geleias artesanais com frutas nativas' },
    { name: 'Lídia Ramos', specialty: 'Empadas caseiras, doces e licores típicos' },
    { name: 'Joana Silva', specialty: 'Crochê sustentável, bolsas e bijuterias' },
    { name: 'Rosangela', specialty: 'Terços, peças religiosas e biojoias' }
  ]);

  readonly workshops = signal<Workshop[]>([
    {
      id: 1,
      title: 'Oficina 1',
      subtitle: 'Marketing Digital e Gestão de Estoques',
      date: '30 de Setembro',
      description: [
        'Os feirantes aprenderam o caminho "do produto à publicação": como transformar um item da banca em uma postagem clara e atrativa, com nome, descrição, preço, local de venda e contato para encomendas.',
        'Em grupos e com apoio individual dos discentes, organizaram as informações dos próprios produtos e refletiram sobre o controle consciente de estoque e aproveitamento da produção.'
      ],
      mainPhoto: {
        src: 'images/Oficina1/WhatsApp Image 2026-11-30 at 21.09.01.jpeg',
        alt: 'Registro fotográfico da Oficina 1',
        caption: ''
      },
      subPhotos: [
        {
          src: 'images/Oficina1/WhatsApp Image 2026-11-30 at 21.09.02.jpeg',
          alt: 'Registro fotográfico da Oficina 1',
          caption: ''
        },
        {
          src: 'images/Oficina1/WhatsApp Image 2026-11-30 at 21.09.02 (1).jpeg',
          alt: 'Registro fotográfico da Oficina 1',
          caption: ''
        },
        {
          src: 'images/Oficina1/WhatsApp Image 2026-11-30 at 21.09.02 (2).jpeg',
          alt: 'Registro fotográfico da Oficina 1',
          caption: ''
        }
      ]
    },
    {
      id: 2,
      title: 'Oficina 2',
      subtitle: 'Pré-venda por WhatsApp e Formação de Preço Justo',
      date: '07 de Outubro',
      description: [
        'O aplicativo WhatsApp foi estruturado como a vitrine viva do empreendedor rural, sem custo e sem burocracia: primeiro o cliente faz o pedido antecipado, depois o produto fresco é colhido, preparado e entregue na feira.',
        'Também foram abordados os princípios da formação do preço justo e lançado oficialmente o perfil da feira no Instagram: @feira_agroecologica_uneb.'
      ],
      steps: ['Mostrar', 'Receber', 'Anotar', 'Confirmar', 'Preparar', 'Entregar'],
      mainPhoto: {
        src: 'images/Oficina2/WhatsApp Image 2026-11-30 at 21.09.34.jpeg',
        alt: 'Registro fotográfico da Oficina 2',
        caption: ''
      },
      subPhotos: [
        {
          src: 'images/Oficina2/WhatsApp Image 2026-11-30 at 21.09.34 (1).jpeg',
          alt: 'Registro fotográfico da Oficina 2',
          caption: ''
        },
        {
          src: 'images/Oficina2/WhatsApp Image 2026-11-30 at 21.09.34 (2).jpeg',
          alt: 'Registro fotográfico da Oficina 2',
          caption: ''
        }
      ]
    }
  ]);

  readonly catalogPages = signal<CatalogPage[]>([
    {
      pageNumber: 1,
      title: 'Capa — Catálogo da Feira Agroecológica UNEB SAJ',
      label: 'Pág. 1 · Capa',
      src: 'images/catalogo/pag-01.jpg',
      section: 'Abertura',
      description: 'Capa oficial do Catálogo da Feira Agroecológica da UNEB Campus V: produção sustentável, agricultura familiar, saúde e bem-estar.'
    },
    {
      pageNumber: 2,
      title: 'Ficha Técnica e Créditos Institucionais',
      label: 'Pág. 2 · Expediente',
      src: 'images/catalogo/pag-02.jpg',
      section: 'Abertura',
      description: 'Expediente completo com direção do DCH Campus V, coordenação de Administração, docentes articuladores, equipe de levantamento de dados e equipe editorial.'
    },
    {
      pageNumber: 3,
      title: 'Sumário Oficial da Edição',
      label: 'Pág. 3 · Sumário',
      src: 'images/catalogo/pag-03.jpg',
      section: 'Abertura',
      description: 'Índice geral das 35 páginas: Apresentação, Associações e Cooperativa, Empreendedores (p. 10–29), Oficinas (p. 30–32), Conclusão e Convite.'
    },
    {
      pageNumber: 4,
      title: 'Por que Comprar na Feira?',
      label: 'Pág. 4',
      src: 'images/catalogo/pag-04.jpg',
      section: 'Apresentação',
      description: 'Cinco pilares da Feira Agroecológica: direto do produtor, alimentação saudável sem agrotóxicos, preço justo, economia local e sustentabilidade.'
    },
    {
      pageNumber: 5,
      title: 'Apresentação da Feira Agroecológica',
      label: 'Pág. 5',
      src: 'images/catalogo/pag-05.jpg',
      section: 'Apresentação',
      description: 'Texto de apresentação da Feira Agroecológica da UNEB Campus V e registros visuais do encontro entre agricultura familiar, artesanato e comunidade.'
    },
    {
      pageNumber: 6,
      title: 'COOAMA — Vale do Jiquiriçá',
      label: 'Pág. 6 · Coletivos',
      src: 'images/catalogo/pag-06.jpg',
      section: 'Associações & Coop.',
      description: 'Fundada em 2009 em Amargosa, a Cooperativa da Agricultura Familiar e Economia Solidária atua com mandiocultura, horticultura orgânica, mel, PNAE e PAA.'
    },
    {
      pageNumber: 7,
      title: 'Amigos da Arte — SAJ',
      label: 'Pág. 7 · Coletivos',
      src: 'images/catalogo/pag-07.jpg',
      section: 'Associações & Coop.',
      description: 'Coletivo de economia criativa fundado em 2015 em Santo Antônio de Jesus, reunindo artesãos e culinaristas no Centro Cultural e na Praça Renato Machado.'
    },
    {
      pageNumber: 8,
      title: 'AHORGSAJ — Fazenda Bom Jardim',
      label: 'Pág. 8 · Coletivos',
      src: 'images/catalogo/pag-08.jpg',
      section: 'Associações & Coop.',
      description: 'Associação de agricultores familiares, agroecológicos e orgânicos fundada em 2022, promovendo cultivo livre de químicos e venda direta sem intermediários.'
    },
    {
      pageNumber: 9,
      title: 'AACS — Comunidade da Sapucaia',
      label: 'Pág. 9 · Coletivos',
      src: 'images/catalogo/pag-09.jpg',
      section: 'Associações & Coop.',
      description: 'Fundada em 1989 com 118 associados e agroindústria comunitária da marca Sabor do Recôncavo, produzindo pães, sequilhos e broas de tapioca.'
    },
    {
      pageNumber: 10,
      title: 'Empreendedores da Feira Agroecológica',
      label: 'Pág. 10',
      src: 'images/catalogo/pag-10.jpg',
      section: 'Empreendedores',
      description: 'Página de abertura da seção dedicada às histórias, trajetórias e portfólio dos empreendedores participantes da Feira Agroecológica.'
    },
    {
      pageNumber: 11,
      title: 'José Roberto — Trajetória e História',
      label: 'Pág. 11',
      src: 'images/catalogo/pag-11.jpg',
      section: 'Empreendedores',
      description: 'Agricultor familiar do Sítio Cambaúba (Amargosa), atua na agricultura desde a infância e participa da Feira Agroecológica da UNEB há cerca de três anos.'
    },
    {
      pageNumber: 12,
      title: 'José Roberto — Produção e Produtos',
      label: 'Pág. 12',
      src: 'images/catalogo/pag-12.jpg',
      section: 'Empreendedores',
      description: 'Vitrine de alimentos cultivados o ano todo: cebola roxa e branca, cenoura, pimentão, coentro, alface, banana da terra e prata, maracujá e aipim.'
    },
    {
      pageNumber: 13,
      title: 'José Roberto — Relatos e Perspectivas',
      label: 'Pág. 13',
      src: 'images/catalogo/pag-13.jpg',
      section: 'Empreendedores',
      description: 'Depoimento sobre economia solidária, participação na COOAMA, PNAE e PAA, desafios climáticos e o compromisso com a produção sustentável.'
    },
    {
      pageNumber: 14,
      title: 'Rita de Cássia — Trajetória e História',
      label: 'Pág. 14',
      src: 'images/catalogo/pag-14.jpg',
      section: 'Empreendedores',
      description: 'Artesã integrante do coletivo Amigos da Arte há mais de 20 anos e expositora na Feira Agroecológica da UNEB há cerca de sete anos.'
    },
    {
      pageNumber: 15,
      title: 'Rita de Cássia — Produção e Produtos',
      label: 'Pág. 15',
      src: 'images/catalogo/pag-15.jpg',
      section: 'Empreendedores',
      description: 'Peças artesanais que valorizam a cultura local: tapetes, panos de prato bordados, sousplats em crochê, bonecas artesanais e roupas bordadas.'
    },
    {
      pageNumber: 16,
      title: 'Rita de Cássia — Relatos e Perspectivas',
      label: 'Pág. 16',
      src: 'images/catalogo/pag-16.jpg',
      section: 'Empreendedores',
      description: 'Relato sobre o papel das feiras na visibilidade do artesanato, troca de saberes entre expositores e o apoio institucional da UNEB.'
    },
    {
      pageNumber: 17,
      title: 'Eva & Nathália — Trajetória e História',
      label: 'Pág. 17',
      src: 'images/catalogo/pag-17.jpg',
      section: 'Empreendedores',
      description: 'Da comunidade do Casco (Capelinha de São João, SAJ), mãe e filha somam mais de 30 anos de dedicação à agricultura familiar e produtos naturais.'
    },
    {
      pageNumber: 18,
      title: 'Eva & Nathália — Produção e Produtos',
      label: 'Pág. 18',
      src: 'images/catalogo/pag-18.jpg',
      section: 'Empreendedores',
      description: 'Hortaliças, frutas sazonais, farinhas de arroz e aipim e alimentos artesanais cultivados com compostagem, adubação orgânica e água de cisterna.'
    },
    {
      pageNumber: 19,
      title: 'Eva & Nathália — Relatos e Perspectivas',
      label: 'Pág. 19',
      src: 'images/catalogo/pag-19.jpg',
      section: 'Empreendedores',
      description: 'Atuação junto à AHORGSAJ, fiscalização da qualidade na feira, conscientização sobre alimentos livres de químicos e planos de expansão.'
    },
    {
      pageNumber: 20,
      title: 'Neia Guedes — Trajetória e História',
      label: 'Pág. 20',
      src: 'images/catalogo/pag-20.jpg',
      section: 'Empreendedores',
      description: 'Agricultora da Comunidade da Sapucaia com 15 anos de produção agroecológica coletiva, preservando solo e água sem uso de químicos.'
    },
    {
      pageNumber: 21,
      title: 'Neia Guedes — Produção e Produtos',
      label: 'Pág. 21',
      src: 'images/catalogo/pag-21.jpg',
      section: 'Empreendedores',
      description: 'Hortaliças frescas (alface, coentro, cebolinha, couve), tempero natural artesanal da comunidade da Sapucaia, broas e biscoitos.'
    },
    {
      pageNumber: 22,
      title: 'Joanice Santos — Trajetória e História',
      label: 'Pág. 22',
      src: 'images/catalogo/pag-22.jpg',
      section: 'Empreendedores',
      description: 'Moradora de Santo Antônio de Jesus, iniciou a produção artesanal de geleias há 5 anos e participa da Feira Agroecológica da UNEB há 2 anos.'
    },
    {
      pageNumber: 23,
      title: 'Joanice Santos — Produção e Produtos',
      label: 'Pág. 23',
      src: 'images/catalogo/pag-23.jpg',
      section: 'Empreendedores',
      description: 'Geleias artesanais de diversos sabores e biscoitos elaborados com aproveitamento integral das frutas, uso consciente da água e ingredientes naturais.'
    },
    {
      pageNumber: 24,
      title: 'Lídia Ramos — Trajetória e História',
      label: 'Pág. 24',
      src: 'images/catalogo/pag-24.jpg',
      section: 'Empreendedores',
      description: 'Com cerca de 16 anos de experiência na comercialização de alimentos artesanais em família, atua entre Santo Antônio de Jesus e Dom Macedo Costa.'
    },
    {
      pageNumber: 25,
      title: 'Lídia Ramos — Produção e Produtos',
      label: 'Pág. 25',
      src: 'images/catalogo/pag-25.jpg',
      section: 'Empreendedores',
      description: 'Empadas doces e salgadas, brownies, biscoitos e licor artesanal de jenipapo, com atenção à redução de desperdício e embalagens mais sustentáveis.'
    },
    {
      pageNumber: 26,
      title: 'Joana Silva — Trajetória e História',
      label: 'Pág. 26',
      src: 'images/catalogo/pag-26.jpg',
      section: 'Empreendedores',
      description: 'Artesã de Santo Antônio de Jesus que aprendeu crochê aos sete anos de forma autodidata e participa da Feira Agroecológica da UNEB desde 2023.'
    },
    {
      pageNumber: 27,
      title: 'Joana Silva — Produção e Produtos',
      label: 'Pág. 27',
      src: 'images/catalogo/pag-27.jpg',
      section: 'Empreendedores',
      description: 'Roupas de crochê, toucas, saídas, tapetes, tiaras e bijuterias artesanais produzidas durante todo o ano com acolhimento e troca de experiências.'
    },
    {
      pageNumber: 28,
      title: 'Rosangela — Trajetória e História',
      label: 'Pág. 28',
      src: 'images/catalogo/pag-28.jpg',
      section: 'Empreendedores',
      description: 'Com formação em Artes Plásticas e ateliê na Urbis II, participa há dois anos da Feira Agroecológica vinculada ao coletivo Amigos da Arte.'
    },
    {
      pageNumber: 29,
      title: 'Rosangela — Produção e Produtos',
      label: 'Pág. 29',
      src: 'images/catalogo/pag-29.jpg',
      section: 'Empreendedores',
      description: 'Terços, colares e pulseiras artesanais confeccionados ao longo de todo o ano e expostos na UNEB, ExpoSAJ e Centro de Cultura.'
    },
    {
      pageNumber: 30,
      title: 'Oficinas de Capacitação — Visão Geral',
      label: 'Pág. 30 · Oficinas',
      src: 'images/catalogo/pag-30.jpg',
      section: 'Oficinas',
      description: '"Aprender juntos para vender melhor": síntese das oficinas conduzidas por estudantes do 8º semestre de Administração sob orientação das Profas. Mayara e Elenita.'
    },
    {
      pageNumber: 31,
      title: 'Oficina 1 — Marketing Digital e Estoques',
      label: 'Pág. 31 · Oficinas',
      src: 'images/catalogo/pag-31.jpg',
      section: 'Oficinas',
      description: 'Realizada em 30/09/2026: o caminho "do produto à publicação", atividades em grupo, orientação individual e controle consciente de estoques.'
    },
    {
      pageNumber: 32,
      title: 'Oficina 2 — Pré-venda por WhatsApp e Preço',
      label: 'Pág. 32 · Oficinas',
      src: 'images/catalogo/pag-32.jpg',
      section: 'Oficinas',
      description: 'Realizada em 07/10/2026: WhatsApp como vitrine do empreendedor em 6 passos, princípios do preço justo e apresentação do Instagram oficial.'
    },
    {
      pageNumber: 33,
      title: 'Conclusão — Apoie a Agricultura Familiar',
      label: 'Pág. 33 · Conclusão',
      src: 'images/catalogo/pag-33.jpg',
      section: 'Conclusão',
      description: 'Reflexão final reafirmando a Feira Agroecológica como convite à consciência, valorização do trabalho familiar e desenvolvimento justo e solidário.'
    },
    {
      pageNumber: 34,
      title: 'Um Movimento de Transformação',
      label: 'Pág. 34 · Parceiros',
      src: 'images/catalogo/pag-34.jpg',
      section: 'Conclusão',
      description: 'Quatro impactos da feira — valoriza quem planta, promove saúde, conecta pessoas e cuida do planeta — com selos da UNEB, Cooama, Amigos da Arte, AHORGSAJ e AACS.'
    },
    {
      pageNumber: 35,
      title: 'Convite — Consuma Local. Esperamos Você!',
      label: 'Pág. 35 · Convite',
      src: 'images/catalogo/pag-35.jpg',
      section: 'Convite',
      description: 'Contracapa oficial: "Valorize quem planta. Consuma local. Fortaleça a agricultura familiar. Da terra, com cuidado. Da comunidade, para você."'
    }
  ]);

  readonly galleryItems = signal<GalleryItem[]>([
    {
      id: 1,
      src: 'images/foto-01.jpeg',
      alt: 'Estande da Feira Agroecológica na 12ª FEMPA',
      caption: 'Estande da Feira Agroecológica na 12ª FEMPA',
      category: 'feira'
    },
    {
      id: 2,
      src: 'images/foto-02.jpeg',
      alt: 'Painel com fotos dos feirantes e QR codes interativos',
      caption: 'Painel com fotos dos feirantes e QR codes interativos',
      category: 'feira'
    },
    {
      id: 3,
      src: 'images/oficina1-auditorio-1.jpeg',
      alt: 'Oficina 1: Alunos e pessoas no auditório com poltronas vermelhas',
      caption: 'Oficina 1: Alunos e pessoas no auditório com poltronas vermelhas',
      category: 'oficinas'
    },
    {
      id: 4,
      src: 'images/oficina1-auditorio-2.jpeg',
      alt: 'Auditório do Campus V: Orientação individual e troca de saberes',
      caption: 'Auditório do Campus V: Orientação aos feirantes',
      category: 'oficinas'
    },
    {
      id: 5,
      src: 'images/oficina1-auditorio-3.jpeg',
      alt: 'Participantes reunidos no auditório com poltronas vermelhas',
      caption: 'Participantes reunidos nas poltronas do auditório',
      category: 'oficinas'
    },
    {
      id: 6,
      src: 'images/oficina2-sala-1.jpeg',
      alt: 'Oficina 2: Alunos na sala de aula, com menino de camisa amarela, cadeiras azuis e parede branca',
      caption: 'Oficina 2: Alunos na sala de aula, com menino de camisa amarela, cadeiras azuis e parede branca',
      category: 'oficinas'
    },
    {
      id: 7,
      src: 'images/oficina2-sala-2.jpeg',
      alt: 'Alunos na sala de aula com cadeiras azuis, parede branca e menino de camisa amarela',
      caption: 'Apresentação de slides e dinâmica em sala de aula',
      category: 'oficinas'
    },
    {
      id: 8,
      src: 'images/oficina2-sala-3.jpeg',
      alt: 'Menino de camisa amarela e alunos durante dinamização na sala de aula com cadeiras azuis',
      caption: 'Interação dos alunos com feirantes em sala de aula',
      category: 'oficinas'
    },
    {
      id: 9,
      src: 'images/foto-08.jpeg',
      alt: 'Apresentação de produtos e identidade visual',
      caption: 'Apresentação de produtos e identidade visual',
      category: 'produtos'
    },
    {
      id: 10,
      src: 'images/foto-09.jpeg',
      alt: 'Divulgação digital e integração nas redes sociais',
      caption: 'Divulgação digital e integração nas redes sociais',
      category: 'produtos'
    },
    {
      id: 11,
      src: 'images/foto-10.jpeg',
      alt: 'Interação com a comunidade acadêmica no Campus V',
      caption: 'Interação com a comunidade acadêmica no Campus V',
      category: 'feira'
    },
    {
      id: 12,
      src: 'images/foto-11.jpeg',
      alt: 'Geleias artesanais, compotas e temperos naturais',
      caption: 'Geleias artesanais, compotas e temperos naturais',
      category: 'produtos'
    },
    {
      id: 13,
      src: 'images/foto-12.jpeg',
      alt: 'Artesanatos em crochê, bordados e utilitários',
      caption: 'Artesanatos em crochê, bordados e utilitários',
      category: 'produtos'
    },
    {
      id: 14,
      src: 'images/foto-13.jpeg',
      alt: 'Visão ampla da Feira Agroecológica e estande temático',
      caption: 'Visão ampla da Feira Agroecológica e estande temático',
      category: 'feira'
    },
    {
      id: 15,
      src: 'images/foto-14.jpeg',
      alt: 'Exposição de produtos agroecológicos e peças exclusivas',
      caption: 'Exposição de produtos agroecológicos e peças exclusivas',
      category: 'produtos'
    }
  ]);

  readonly testimonials = signal<TestimonialVideo[]>([
    {
      id: 1,
      name: 'Rita Barbosa',
      src: 'images/depoimentos/rita-barbosa.mp4'
    }
  ]);
}

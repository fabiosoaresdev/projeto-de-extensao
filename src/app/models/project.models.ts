export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  caption: string;
  category: 'feira' | 'oficinas' | 'produtos';
  badge?: string;
}

export interface TestimonialVideo {
  id: number;
  name: string;
  src: string;
  role?: string;
}

export interface CatalogPage {
  pageNumber: number;
  title: string;
  label: string;
  src: string;
  section: string;
  description: string;
}

export interface Organization {
  name: string;
  origin: string;
  since: string;
  description: string;
}

export interface Entrepreneur {
  name: string;
  specialty: string;
}

export interface Workshop {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  description: string[];
  mainPhoto: {
    src: string;
    alt: string;
    caption: string;
  };
  subPhotos: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  steps?: string[];
}

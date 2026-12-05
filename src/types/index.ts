export type ArtworkStatus = 'available' | 'sold' | 'exhibition' | 'reserved';

export interface Dimensions {
  height?: number;
  width?: number;
  depth?: number;
}

export interface Series {
  _id: string;
  slug: string;
  title: string;
  description?: string;
  imageUrl?: string;
  coverImage?: any;
  featured?: boolean;
  order?: number;
}

export interface Artwork {
  _id: string;
  id: string;
  slug: string;
  title: string;
  mainImage?: any;
  imageUrl?: string;
  detailImages?: {
    url?: string;
    caption?: string;
    kind?: 'detail' | 'interior';
    asset?: any;
  }[];
  year?: number;
  series?: Series | null;
  seriesSlug?: string;
  medium?: string;
  dimensions?: Dimensions;
  description?: string;
  status?: ArtworkStatus;
  price?: number;
  exhibitions?: string[];
  featured?: boolean;
}

export interface Thought {
  _id: string;
  title?: string;
  publishedAt: string;
  body?: any[];
  pinned?: boolean;
  relatedArtwork?: {
    _id: string;
    slug: string;
    title: string;
    imageUrl?: string;
  } | null;
}

export interface CvItem {
  year: string;
  event: string;
}

export interface ArtistInfo {
  name?: string;
  heroQuote?: string;
  portrait?: any;
  portraitUrl?: string;
  statement?: any[];
  cv?: CvItem[];
  cvPdfUrl?: string;
  contactEmail?: string;
  socialLinks?: {
    telegram?: string;
    vk?: string;
    instagram?: string;
  };
}

export interface ContentBlock {
  _type: 'textBlock' | 'imageBlock' | 'videoBlock' | 'galleryBlock' | 'quoteBlock' | 'processBlock';
  text?: any;
  imageUrl?: string;
  caption?: string;
  videoUrl?: string;
  images?: { url: string; caption?: string }[];
  columns?: number;
  quote?: string;
  author?: string;
  title?: string;
  steps?: {
    title?: string;
    description?: string;
    imageUrl?: string;
  }[];
}

export interface Workshop {
  _id: string;
  slug: string;
  title: string;
  imageUrl?: string;
  heroImage?: any;
  content?: ContentBlock[];
}

export const STATUS_LABELS: Record<ArtworkStatus, string> = {
  available: 'Доступна',
  sold: 'В частной коллекции',
  exhibition: 'На выставке',
  reserved: 'Зарезервирована',
};

export function formatDimensions(d?: Dimensions | null): string | null {
  if (!d?.height && !d?.width) return null;
  const parts = [d.height, d.width, d.depth].filter((v) => v != null);
  return parts.length ? `${parts.join(' × ')} см` : null;
}

export function formatPrice(price?: number | null): string | null {
  if (price == null) return null;
  return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}

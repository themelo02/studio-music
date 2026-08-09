export type Genre = 
  | 'Kuduro'
  | 'Kizomba'
  | 'Semba'
  | 'Tarrachinha'
  | 'Afro House'
  | 'Afrobeats'
  | 'Amapiano'
  | 'Trap'
  | 'Hip-Hop / Rap'
  | 'R&B'
  | 'Boom Bap' 
  | 'Drill' 
  | 'Funk Consciente' 
  | 'Funk Mandelão' 
  | 'Gospel Urban';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  genre: Genre | string;
  coverUrl: string;
  audioUrl: string;
  duration: string;
  releaseDate: string;
  downloadsCount: number;
  playsCount: number;
  lyrics?: string;
  freeDownload: boolean;
  spotifyUrl?: string;
  youtubeUrl?: string;
  description?: string;
}

export type LicenseTier = 'mp3' | 'wav' | 'stems' | 'exclusive';

export interface LicenseOption {
  id: LicenseTier;
  name: string;
  price: number;
  format: string;
  features: string[];
  description: string;
}

export interface Beat {
  id: string;
  title: string;
  producer: string;
  genre: Genre | string;
  bpm: number;
  musicalKey: string;
  coverUrl: string;
  audioUrl: string;
  mp3Price: number;
  wavPrice: number;
  stemsPrice: number;
  exclusivePrice: number;
  tags: string[];
  duration: string;
  isSoldExclusive?: boolean;
  playsCount: number;
}

export interface CartItem {
  beat: Beat;
  licenseTier: LicenseTier;
  price: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Lançamentos' | 'Entrevistas' | 'Produção Musical' | 'Cultura do Gueto' | 'Eventos';
  excerpt: string;
  content: string;
  coverUrl: string;
  author: string;
  publishedAt: string;
  readTime: string;
  isFeatured?: boolean;
}

export interface OtherArtistTrack {
  id: string;
  artistName: string;
  songTitle: string;
  genre: string;
  coverUrl: string;
  audioUrl: string;
  artistBio: string;
  cityState: string;
  downloadsCount: number;
  instagramUrl?: string;
  youtubeUrl?: string;
  addedAt: string;
}

export interface SiteSettings {
  adminPassword?: string;
  studioName?: string;
  studioSlogan?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  spotifyUrl?: string;
  bio?: string;
}

export interface AdminStats {
  totalTracks: number;
  totalBeats: number;
  totalNews: number;
  totalOtherArtists: number;
  totalDownloads: number;
  totalSalesBrl: number;
}

export type PageView = 
  | 'home' 
  | 'musics' 
  | 'instrumentals'
  | 'beat-store' 
  | 'artists'
  | 'producer'
  | 'other-artists' 
  | 'news' 
  | 'login' 
  | 'admin' 
  | 'guide';

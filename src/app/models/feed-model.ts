import type { EntityQuote } from './entity-quote.model';

export interface FeedItemRemarks {
  ratingComment?: string;
  quotes?: EntityQuote[];
}

export interface FeedItemMovie extends FeedItemRemarks {
  title: string;
  director: string;
  date: string;
  rating?: number;
}

export interface FeedItemBook extends FeedItemRemarks {
  title: string;
  author: string;
  date: string;
  rating?: number;
}

export interface FeedItemSerie extends FeedItemRemarks {
  title: string;
  director: string;
  date: string;
  rating?: number;
  /** Saison associée à la dernière date de visionnage affichée. */
  seasonNumber?: number;
}

export interface FeedItemAlbum extends FeedItemRemarks {
  title: string;
  artist: string;
  date: string;
  rating?: number;
}

export interface FeedItemGame extends FeedItemRemarks {
  title: string;
  editor: string;
  date: string;
  rating?: number;
}

export interface FeedItemManga extends FeedItemRemarks {
  title: string;
  author: string;
  date: string;
  rating?: number;
}

export interface FeedItemManwha extends FeedItemRemarks {
  title: string;
  author: string;
  date: string;
  rating?: number;
}

export type FeedQuoteEntityType =
  | 'movie'
  | 'book'
  | 'serie'
  | 'anime'
  | 'music';

/** Citation récente d'un compte suivi, toutes entités confondues. */
export interface FeedItemQuote {
  quoteText: string;
  lastUpdated: string;
  title: string;
  subtitle: string;
  entityType: FeedQuoteEntityType;
}

export interface FeedUserEntry {
  userId: string;
  movies: FeedItemMovie[];
  books: FeedItemBook[];
  series: FeedItemSerie[];
  games: FeedItemGame[];
  albums: FeedItemAlbum[];
  mangas: FeedItemManga[];
  manwhas: FeedItemManwha[];
  quotes: FeedItemQuote[];
}

export interface FeedResponse {
  feed: FeedUserEntry[];
}

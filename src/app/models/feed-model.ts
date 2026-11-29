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

export interface FeedUserEntry {
  userId: string;
  movies: FeedItemMovie[];
  books: FeedItemBook[];
  series: FeedItemSerie[];
  games: FeedItemGame[];
  albums: FeedItemAlbum[];
}

export interface FeedResponse {
  feed: FeedUserEntry[];
}

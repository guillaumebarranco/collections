import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import type {
  FeedItemQuote,
  FeedQuoteEntityType,
  FeedResponse,
} from '../../../models/feed-model';
import {
  displayQuoteText,
  formatQuoteUpdatedLabel,
} from '../../../models/entity-quote.model';
import { getRatingStars } from '../../../utils/constants';
import { WorkReviewComponent } from '../../shared/work-review/work-review.component';

const QUOTE_ENTITY_LABELS: Record<FeedQuoteEntityType, string> = {
  movie: 'Film',
  book: 'Livre',
  serie: 'Série',
  anime: 'Animé',
  music: 'Musique',
};

@Component({
  selector: 'app-dashboard-feed',
  standalone: true,
  imports: [CommonModule, RouterLink, WorkReviewComponent],
  templateUrl: './dashboard-feed.component.html',
  styleUrls: ['./dashboard-feed.component.scss'],
})
export class DashboardFeedComponent {
  /** Données du feed (activité des utilisateurs suivis sur le dernier mois). */
  feedData = input.required<FeedResponse>();

  getRatingStars = getRatingStars;

  getUserName(userId: string): string {
    return this.capitalizeFirstLetter(userId);
  }

  capitalizeFirstLetter(val: string) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
  }

  quoteEntityLabel(entityType: FeedQuoteEntityType): string {
    return QUOTE_ENTITY_LABELS[entityType] ?? entityType;
  }

  formatQuote(quote: FeedItemQuote): string {
    return displayQuoteText(quote);
  }

  formatQuoteDate(lastUpdated: string): string {
    return formatQuoteUpdatedLabel(lastUpdated);
  }

  entryQuotes(quotes: FeedItemQuote[] | undefined): FeedItemQuote[] {
    return quotes ?? [];
  }

  entryHasActivity(entry: {
    movies: unknown[];
    books: unknown[];
    series: unknown[];
    games: unknown[];
    albums: unknown[];
    mangas: unknown[];
    manwhas: unknown[];
    quotes?: FeedItemQuote[];
  }): boolean {
    return (
      entry.movies.length +
        entry.books.length +
        entry.series.length +
        entry.games.length +
        entry.albums.length +
        entry.mangas.length +
        entry.manwhas.length +
        this.entryQuotes(entry.quotes).length >
      0
    );
  }
}

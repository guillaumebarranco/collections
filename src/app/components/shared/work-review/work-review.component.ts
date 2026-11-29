import { Component, computed, inject, input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import type { EntityQuote } from '../../../models/entity-quote.model';
import { RatingStarsComponent } from '../rating-stars/rating-stars.component';
import { WorkRemarksModalComponent } from '../../modals/work-remarks-modal/work-remarks-modal.component';

@Component({
  selector: 'app-work-review',
  standalone: true,
  imports: [RatingStarsComponent],
  templateUrl: './work-review.component.html',
  styleUrl: './work-review.component.scss',
})
export class WorkReviewComponent {
  private readonly dialog = inject(MatDialog);

  readonly title = input('');
  readonly rating = input(0);
  readonly ratingComment = input('');
  readonly quotes = input<EntityQuote[]>([]);
  /** Les étoiles sont déjà affichées ailleurs, par exemple dans le feed. */
  readonly showRating = input(true);

  readonly visibleQuotes = computed(() =>
    (this.quotes() ?? []).filter((quote) => (quote?.quoteText ?? '').trim())
  );

  readonly hasComment = computed(() => this.ratingComment().trim().length > 0);

  readonly hasRemarks = computed(
    () => this.hasComment() || this.visibleQuotes().length > 0
  );

  readonly remarksLabel = computed(() => {
    const hasComment = this.hasComment();
    const quoteCount = this.visibleQuotes().length;
    if (hasComment && quoteCount > 0) {
      return 'Commentaires et citations';
    }
    if (quoteCount > 1) {
      return 'Citations';
    }
    if (quoteCount === 1) {
      return 'Citation';
    }
    return 'Commentaire';
  });

  openRemarks(): void {
    this.dialog.open(WorkRemarksModalComponent, {
      data: {
        title: this.title(),
        ratingComment: this.ratingComment(),
        quotes: this.visibleQuotes(),
      },
      width: 'min(560px, 95vw)',
    });
  }
}

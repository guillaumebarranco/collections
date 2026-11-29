import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { EntityQuotesComponent } from '../../shared/entity-quotes/entity-quotes.component';
import type { EntityQuote } from '../../../models/entity-quote.model';

export interface WorkRemarksModalData {
  title: string;
  ratingComment: string;
  quotes: EntityQuote[];
}

@Component({
  selector: 'app-work-remarks-modal',
  standalone: true,
  imports: [MatDialogModule, EntityQuotesComponent],
  templateUrl: './work-remarks-modal.component.html',
  styleUrl: './work-remarks-modal.component.scss',
})
export class WorkRemarksModalComponent {
  private readonly dialogRef = inject(
    MatDialogRef<WorkRemarksModalComponent>
  );
  readonly data = inject<WorkRemarksModalData>(MAT_DIALOG_DATA);

  close(): void {
    this.dialogRef.close();
  }
}

import { Component, inject, signal } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';

export interface EntityCommentModalData {
  title: string;
  subtitle?: string;
  comment: string;
}

export interface EntityCommentModalResult {
  comment: string;
}

@Component({
  selector: 'app-entity-comment-modal',
  standalone: true,
  imports: [MatDialogModule],
  templateUrl: './entity-comment-modal.component.html',
  styleUrl: './entity-comment-modal.component.scss',
})
export class EntityCommentModalComponent {
  private readonly dialogRef = inject(
    MatDialogRef<EntityCommentModalComponent, EntityCommentModalResult | undefined>
  );
  readonly data = inject<EntityCommentModalData>(MAT_DIALOG_DATA);
  readonly comment = signal(this.data.comment ?? '');

  onInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.comment.set(textarea.value ?? '');
  }

  close(): void {
    this.dialogRef.close();
  }

  save(): void {
    this.dialogRef.close({ comment: this.comment().trim() });
  }
}

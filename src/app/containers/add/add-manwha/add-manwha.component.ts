import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CoverUploadComponent } from '../../../components/shared/cover-upload/cover-upload.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { getApiBaseUrl } from '../../../core/config';
import { DEFAULT_USER_ID } from '../../../utils/constants';
import { trimStringFields } from '../../../utils/trim-string-fields';

type AddManwhaEntityForm = {
  title: string;
  author: string;
  coverUrl: string;
  genre: string;
  nbChapters: number;
  startDate: string;
  endDate: string;
  description: string;
};

type AddManwhaUserForm = {
  rating: number;
  readTimes: number;
  readDate: string;
  allLastReadDate: string;
  owned: boolean;
  borrowed: string;
  loaned: string;
  ratingComment: string;
};

type AddManwhaDialogData = {
  userId: string;
  listMode?: 'watchlist' | 'readlist' | 'gamelist' | null;
};

@Component({
  selector: 'app-add-manwha',
  standalone: true,
  imports: [CommonModule, FormsModule, CoverUploadComponent],
  templateUrl: './add-manwha.component.html',
  styleUrls: ['./add-manwha.component.scss'],
})
export class AddManwhaComponent {
  private readonly dialogRef = inject(MatDialogRef<AddManwhaComponent>);
  private readonly dialogData = inject<AddManwhaDialogData | null>(
    MAT_DIALOG_DATA,
    { optional: true }
  );

  readonly isSaving = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  entityForm = signal<AddManwhaEntityForm>({
    title: '',
    author: '',
    coverUrl: '',
    genre: '',
    nbChapters: 0,
    startDate: '',
    endDate: '',
    description: '',
  });

  userForm = signal<AddManwhaUserForm>({
    rating: 0,
    readTimes: 1,
    readDate: '',
    allLastReadDate: '',
    owned: false,
    borrowed: '',
    loaned: '',
    ratingComment: '',
  });

  close() {
    this.dialogRef.close();
  }

  updateEntityField<K extends keyof AddManwhaEntityForm>(
    field: K,
    value: string | number | boolean
  ) {
    const current = this.entityForm();
    let nextValue: AddManwhaEntityForm[K] = value as AddManwhaEntityForm[K];
    if (field === 'nbChapters') {
      const asNumber = Number(value);
      nextValue = (
        Number.isNaN(asNumber) ? 0 : asNumber
      ) as AddManwhaEntityForm[K];
    }
    this.entityForm.set({
      ...current,
      [field]: nextValue,
    });
  }

  updateUserField<K extends keyof AddManwhaUserForm>(
    field: K,
    value: string | number
  ) {
    const current = this.userForm();
    let nextValue: AddManwhaUserForm[K] = value as AddManwhaUserForm[K];
    if (field === 'rating' || field === 'readTimes') {
      const asNumber = Number(value);
      nextValue = (
        Number.isNaN(asNumber) ? 0 : asNumber
      ) as AddManwhaUserForm[K];
    }
    this.userForm.set({
      ...current,
      [field]: nextValue,
    });
  }

  updateUserCheckbox(field: 'owned', checked: boolean) {
    const current = this.userForm();
    this.userForm.set({
      ...current,
      [field]: checked,
    });
  }

  setRatingFromClick(star: number, event: MouseEvent) {
    const target = event.currentTarget as HTMLElement | null;
    if (!target) return;

    const width = target.clientWidth;
    const x = event.offsetX;
    const ratio = x / width;
    const offset = ratio < 0.25 ? 0.75 : ratio < 0.5 ? 0.5 : ratio < 0.75 ? 0.25 : 0;
    const nextValue = Math.round((star - offset) * 4) / 4;
    this.updateUserField('rating', Math.max(0, Math.min(5, nextValue)));
  }

  getStarType(rating: number, star: number): 'full' | 'threeQuarter' | 'half' | 'quarter' | 'empty' {
    if (rating >= star) return 'full';
    if (rating >= star - 0.25) return 'threeQuarter';
    if (rating >= star - 0.5) return 'half';
    if (rating >= star - 0.75) return 'quarter';
    return 'empty';
  }

  private getUserId(): string {
    return this.dialogData?.userId || DEFAULT_USER_ID;
  }

  get headerTitle(): string {
    return this.dialogData?.listMode === 'readlist'
      ? 'Ajouter un manwha à lire'
      : 'Ajouter un manwha';
  }

  async onSubmit() {
    const entity = trimStringFields(this.entityForm(), ['title', 'author']);
    const user = this.userForm();

    if (!entity.title || !entity.author) {
      this.errorMessage.set('Titre et auteur sont obligatoires.');
      return;
    }

    this.isSaving.set(true);
    this.errorMessage.set('');

    try {
      const response = await fetch(`${getApiBaseUrl()}/manwhas/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: this.getUserId(),
          readlist: this.dialogData?.listMode === 'readlist',
          entity,
          user,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        this.errorMessage.set(payload?.error || "Erreur lors de l'ajout.");
        return;
      }

      this.dialogRef.close({ created: true, payload });
    } catch (error) {
      this.errorMessage.set("Erreur réseau lors de l'ajout.");
    } finally {
      this.isSaving.set(false);
    }
  }
}

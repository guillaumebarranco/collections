import { Music } from '../../../models/music-model';

export const TIMES_LISTENED_FOR_POPULAR = 9;
/** Au-delà de ce nombre de morceaux, le filtre « plus de 10 écoutes » peut être le défaut. */
export const POPULAR_FILTER_MIN_MUSICS = 1000;
/** Nombre minimum de morceaux dont le nombre d'écoutes est renseigné pour ce défaut. */
export const POPULAR_FILTER_MIN_WITH_LISTENS = 100;

/** Filtre d'ouverture : « plus de 10 écoutes » seulement si la collection est grande et assez renseignée. */
export function defaultMusicFilter(musics: Music[]): 'popular' | 'all' {
  const withListens = musics.filter((music) => music.timesListened > 0).length;
  if (
    musics.length > POPULAR_FILTER_MIN_MUSICS &&
    withListens >= POPULAR_FILTER_MIN_WITH_LISTENS
  ) {
    return 'popular';
  }
  return 'all';
}

/** En dessous de ce nombre de morceaux affichés, le groupe reste dans les musiques. */
export const MIN_SONGS_PER_ALBUM = 4;

export function musicIdentity(title: string, artist: string): string {
  return `${title}|${artist}`;
}

/**
 * Une même chanson (même titre, même artiste) présente sur plusieurs albums
 * ne compte qu'une fois. Le nombre d'écoutes conservé est le plus élevé.
 */
export function dedupeMusicsByTitleAndArtist<
  T extends {
    title: string;
    artist: string;
    timesListened?: number;
    byHeart?: boolean;
    favorite?: boolean;
    rating?: number;
    ratingComment?: string;
    quotes?: Music['quotes'];
  },
>(musics: T[]): T[] {
  const byIdentity = new Map<string, T>();
  for (const music of musics) {
    const key = musicIdentity(music.title, music.artist);
    const current = byIdentity.get(key);
    if (!current) {
      byIdentity.set(key, music);
      continue;
    }
    const currentListens = current.timesListened ?? 0;
    const nextListens = music.timesListened ?? 0;
    const primary = nextListens > currentListens ? music : current;
    const secondary = primary === music ? current : music;
    byIdentity.set(key, {
      ...primary,
      timesListened: Math.max(currentListens, nextListens),
      byHeart: current.byHeart === true || music.byHeart === true,
      favorite: current.favorite === true || music.favorite === true,
      rating: Math.max(current.rating ?? 0, music.rating ?? 0),
      ratingComment: primary.ratingComment || secondary.ratingComment || '',
      quotes: primary.quotes?.length ? primary.quotes : (secondary.quotes ?? []),
    });
  }
  return [...byIdentity.values()];
}

/**
 * Un album est regroupé s'il couvre plus de la moitié du catalogue
 * et au moins 4 morceaux possédés. Un single ou un album de 2 ou 3 titres
 * reste dans la liste des musiques. À 50 % ou moins aussi.
 */
export function ownsAlbumMajority(
  ownedCount: number,
  catalogCount: number
): boolean {
  return (
    catalogCount > 0 &&
    ownedCount >= MIN_SONGS_PER_ALBUM &&
    ownedCount / catalogCount > 0.5
  );
}

/** Année de sortie d'un album : la plus ancienne date valide de ses titres. */
export function albumReleaseYear(
  releaseDates: Array<string | null | undefined>
): number | null {
  let year: number | null = null;
  for (const date of releaseDates) {
    const match = /^(\d{4})/.exec(date ?? '');
    if (!match) continue;
    const parsed = Number(match[1]);
    if (!Number.isInteger(parsed) || parsed < 1000) continue;
    if (year === null || parsed < year) year = parsed;
  }
  return year;
}

/** Ordre des morceaux dans une modale d'album : piste si elle est renseignée, sinon titre. */
export function sortAlbumTracks<T extends { title: string; albumTrackId?: number }>(
  musics: T[]
): T[] {
  const hasTrackOrder = musics.some((music) => (music.albumTrackId ?? 0) > 0);
  return [...musics].sort((a, b) => {
    if (!hasTrackOrder) {
      return a.title.localeCompare(b.title);
    }
    const aId = a.albumTrackId ?? 0;
    const bId = b.albumTrackId ?? 0;
    if (aId !== bId) {
      if (aId === 0) return 1;
      if (bId === 0) return -1;
      return aId - bId;
    }
    return a.title.localeCompare(b.title);
  });
}

export const musicFilterOptions: { value: string; label: string }[] = [
  { value: 'all', label: 'Tout' },
  {
    value: 'more_than_once',
    label: "Plus d'une écoute",
  },
  {
    value: 'popular',
    label: 'Plus de 10 écoutes',
  },
];

export const musicSortOptions: { value: string; label: string }[] = [
  { value: 'title', label: 'Titre (A-Z)' },
  { value: 'title-desc', label: 'Titre (Z-A)' },
  { value: 'artist', label: 'Artiste (A-Z)' },
  { value: 'artist-desc', label: 'Artiste (Z-A)' },
  { value: 'releaseDate', label: 'Date de sortie (récent)' },
  { value: 'releaseDate-asc', label: 'Date de sortie (ancien)' },
  { value: 'rating', label: 'Note (élevée)' },
  { value: 'rating-asc', label: 'Note (faible)' },
  { value: 'timesListened', label: 'Écoutes (élevé)' },
  { value: 'timesListened-asc', label: 'Écoutes (faible)' },
  { value: 'duration', label: 'Durée (long)' },
  { value: 'duration-asc', label: 'Durée (court)' },
];

export const musicViewOptions: { value: string; label: string }[] = [
  { value: 'albums', label: 'Grouper par album' },
  { value: 'all', label: 'Afficher toutes les musiques' },
  { value: 'toListen', label: 'Albums à écouter' },
];

export const getSortedMusics = (
  musics: Music[],
  selectedSort: string
): Music[] => {
  switch (selectedSort) {
    case 'title':
      return musics.sort((a, b) => a.title.localeCompare(b.title));
    case 'title-desc':
      return musics.sort((a, b) => b.title.localeCompare(a.title));
    case 'artist':
      return musics.sort((a, b) => a.artist.localeCompare(b.artist));
    case 'artist-desc':
      return musics.sort((a, b) => b.artist.localeCompare(a.artist));
    case 'releaseDate':
      return musics.sort(
        (a, b) =>
          new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      );
    case 'releaseDate-asc':
      return musics.sort(
        (a, b) =>
          new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime()
      );
    case 'rating':
      return musics.sort((a, b) => {
        if (b.rating !== a.rating) {
          return b.rating - a.rating;
        }
        return b.timesListened - a.timesListened;
      });
    case 'rating-asc':
      return musics.sort((a, b) => {
        if (a.rating !== b.rating) {
          return a.rating - b.rating;
        }
        return b.timesListened - a.timesListened;
      });
    case 'timesListened':
      return musics.sort((a, b) => b.timesListened - a.timesListened);
    case 'timesListened-asc':
      return musics.sort((a, b) => a.timesListened - b.timesListened);
    case 'duration':
      return musics.sort((a, b) => b.duration - a.duration);
    case 'duration-asc':
      return musics.sort((a, b) => a.duration - b.duration);
    default:
      return musics.sort((a, b) => a.title.localeCompare(b.title));
  }
};

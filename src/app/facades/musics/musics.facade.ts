import { Music, BaseMusic, UserMusic } from '../../models/music-model';
import { dedupeMusicsByTitleAndArtist } from '../../containers/collections/musics/musics.utils';
import {
  fetchBaseMusicsFromApi,
  fetchMergedUserMusicsFromApi,
  fetchUserMusicsFromApi,
} from './api-musics.facade';
import {
  canServeOfflineUser,
  getActiveOfflineCache,
} from '../../core/offline/offline-entity-access';

async function getAllMusicsData(musics: UserMusic[]): Promise<Music[]> {
  const baseMusics = await getAllBaseMusics();

  const merged = musics.map((music: UserMusic) => {
    const sameSong = baseMusics.filter(
      (baseMusic: BaseMusic) =>
        baseMusic.title === music.title && baseMusic.artist === music.artist
    );
    const definitiveMatchingMusic = earliestMusic(sameSong);

    return {
      title: music.title,
      artist: music.artist,
      rating: music.rating,
      timesListened: music.timesListened,
      byHeart: music.byHeart,
      favorite: music.favorite === true,
      album: definitiveMatchingMusic?.album || 'Unknown',
      albumTrackId: definitiveMatchingMusic?.albumTrackId ?? 0,
      coverUrl: definitiveMatchingMusic?.coverUrl || '',
      releaseDate: definitiveMatchingMusic?.releaseDate || '',
      duration: definitiveMatchingMusic?.duration || 0,
      genre: definitiveMatchingMusic?.genre || '',
      quotes: music.quotes ?? [],
      ratingComment: music.ratingComment ?? '',
    };
  });

  return dedupeMusicsByTitleAndArtist(merged);
}

function earliestMusic(musics: BaseMusic[]): BaseMusic | undefined {
  return musics.reduce<BaseMusic | undefined>((earliest, music) => {
    if (!earliest) return music;
    const current = music.releaseDate || '9999';
    const previous = earliest.releaseDate || '9999';
    return current < previous ? music : earliest;
  }, undefined);
}

async function getMergedUserMusics(userId: string): Promise<Music[]> {
  try {
    return dedupeMusicsByTitleAndArtist(
      await fetchMergedUserMusicsFromApi(userId)
    );
  } catch {
    const userMusics = await fetchUserMusicsFromApi(userId);
    return getAllMusicsData(userMusics);
  }
}

export async function getAllMusics(
  currentUserId = 'guillaume'
): Promise<{ [key: string]: Music[] }> {
  const offline = getActiveOfflineCache();
  if (offline) {
    if (!canServeOfflineUser(currentUserId)) {
      return { [currentUserId]: [] };
    }
    return {
      [currentUserId]: await getAllMusicsData(offline.musics.user),
    };
  }

  try {
    return {
      [currentUserId]: await getMergedUserMusics(currentUserId),
    };
  } catch {
    return {
      [currentUserId]: [],
    };
  }
}

export async function getAllBaseMusics(): Promise<BaseMusic[]> {
  const offline = getActiveOfflineCache();
  if (offline) return offline.musics.base;

  try {
    return await fetchBaseMusicsFromApi();
  } catch {
    return [];
  }
}

export async function getAllMusicsMerged(
  currentUserId = 'guillaume'
): Promise<Music[]> {
  const allMusics = await getAllMusics(currentUserId);
  return Object.values(allMusics)
    .flat()
    .reduce((acc: Music[], item: Music) => {
      if (
        acc.find(
          (music) =>
            music.title === item.title && music.artist === item.artist
        )
      ) {
        return acc;
      }
      return [...acc, item];
    }, []);
}

export async function getMusicsByUser(userId: string): Promise<Music[]> {
  const offline = getActiveOfflineCache();
  if (offline) {
    if (!canServeOfflineUser(userId)) return [];
    return getAllMusicsData(offline.musics.user);
  }

  try {
    return await getMergedUserMusics(userId);
  } catch {
    return [];
  }
}

/** User musics bruts (clés d'exclusion select, sans join catalogue). */
export async function getUserMusicsRaw(userId: string): Promise<UserMusic[]> {
  const offline = getActiveOfflineCache();
  if (offline) {
    if (!canServeOfflineUser(userId)) return [];
    return offline.musics.user;
  }
  try {
    return await fetchUserMusicsFromApi(userId);
  } catch {
    return [];
  }
}

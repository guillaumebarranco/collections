const express = require('express');
const fs = require('fs');
const {
  getFollowedUserIds,
  normalizeUsername,
} = require('../../utils/users/follows-utils');
const {
  getUserMoviesFiles,
  parseMoviesFromFile,
} = require('../../utils/movies/movies-utils');
const {
  getUserBooksFiles,
  parseBooksFromFile,
} = require('../../utils/books/books-utils');
const {
  getUserSeriesFiles,
  parseSeriesFromFile,
} = require('../../utils/series/series-utils');
const {
  readAlbumsIfPresent,
  getUserMusicsFiles,
  parseUserMusicsFromFile,
} = require('../../utils/musics/musics-utils');
const {
  getUserGamesFiles,
  parseGamesFromFile,
} = require('../../utils/games/games-utils');
const {
  getUserAnimesFiles,
  parseAnimesFromFile,
} = require('../../utils/animes/animes-utils');
const {
  getUserMangasFiles,
  parseMangasFromFile,
} = require('../../utils/mangas/mangas-utils');
const {
  getUserManwhasFiles,
  parseManwhasFromFile,
} = require('../../utils/manwhas/manwhas-utils');

import type { UserAnimeFileRow } from '../../../src/app/models/anime-model';
import type { UserBook } from '../../../src/app/models/book-model';
import type { EntityQuote } from '../../../src/app/models/entity-quote.model';
import type { UserGame, UserGameSession } from '../../../src/app/models/game-model';
import type {
  FeedItemAlbum,
  FeedItemBook,
  FeedItemGame,
  FeedItemManga,
  FeedItemManwha,
  FeedItemMovie,
  FeedItemQuote,
  FeedItemSerie,
  FeedQuoteEntityType,
  FeedUserEntry,
} from '../../../src/app/models/feed-model';
import type { UserAlbum, UserMusic } from '../../../src/app/models/music-model';
import type { UserManga } from '../../../src/app/models/manga-model';
import type { UserManwha } from '../../../src/app/models/manwha-model';
import type { UserMovie } from '../../../src/app/models/movie-model';
import type { UserSerieFileRow, UserSerieSeason } from '../../../src/app/models/serie-model';

const router = express.Router();

const FEED_MAX_ITEMS = 5;
const FEED_DAYS_LOOKBACK = 30;
const FEED_GAME_SESSION_MAX_MONTHS = 3;
/** Cas particulier : Guillaume voit aussi sa propre activité dans le feed. */
const FEED_INCLUDE_SELF_USER_ID = 'guillaume';

function getFeedUserIds(userId: string): string[] {
  const followedIds = getFollowedUserIds(userId);
  if (
    userId === FEED_INCLUDE_SELF_USER_ID &&
    !followedIds.includes(FEED_INCLUDE_SELF_USER_ID)
  ) {
    return [FEED_INCLUDE_SELF_USER_ID, ...followedIds];
  }
  return followedIds;
}

function getOneMonthAgoDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - FEED_DAYS_LOOKBACK);
  return d.toISOString().slice(0, 10);
}

function isDateWithinLastMonth(dateStr: string, oneMonthAgo: string): boolean {
  const day = feedDateDayKey(dateStr);
  if (!day || day.length < 10) return false;
  return day >= oneMonthAgo;
}

/** Jour calendaire YYYY-MM-DD pour comparer des `lastViewedDate` hétérogènes (ISO, date seule, etc.). */
function feedDateDayKey(dateStr: string): string {
  const t = (dateStr || '').trim();
  if (!t) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(t)) {
    return t.slice(0, 10);
  }
  const ms = Date.parse(t);
  if (!Number.isNaN(ms)) {
    return new Date(ms).toISOString().slice(0, 10);
  }
  return t;
}

function maxFeedSeasonDayKey(seasons: UserSerieSeason[]): string {
  let best = '';
  for (const se of seasons || []) {
    const k = feedDateDayKey(se.lastViewedDate);
    if (!k) continue;
    if (!best || k > best) {
      best = k;
    }
  }
  return best;
}

function loadUserMovies(userId: string): UserMovie[] {
  try {
    const movieFiles = getUserMoviesFiles(userId);
    return movieFiles.flatMap((movieFile: string) => {
      const fileContent = fs.readFileSync(movieFile, 'utf8');
      return parseMoviesFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

function loadUserBooks(userId: string): UserBook[] {
  try {
    const bookFiles = getUserBooksFiles(userId);
    return bookFiles.flatMap((bookFile: string) => {
      const fileContent = fs.readFileSync(bookFile, 'utf8');
      return parseBooksFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

function loadUserGames(userId: string): UserGame[] {
  try {
    const gameFiles = getUserGamesFiles(userId);
    return gameFiles.flatMap((gameFile: string) => {
      const fileContent = fs.readFileSync(gameFile, 'utf8');
      return parseGamesFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

/** Jour local YYYY-MM-DD. Les sessions sans date de fin courent jusqu'à aujourd'hui, comme dans Mon activité. */
function feedTodayKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function sessionFeedBounds(
  session: UserGameSession,
  today: string
): { start: string; end: string } | null {
  const legacy = session as UserGameSession & { finishedSessionDate?: string };
  const end =
    feedDateDayKey(session.sessionEndDate) ||
    feedDateDayKey(legacy.finishedSessionDate || '');
  const start = feedDateDayKey(session.sessionStartDate);
  if (end) {
    const startDay = start || end;
    return startDay <= end ? { start: startDay, end } : { start: end, end: startDay };
  }
  if (start || session.currentlyPlaying) {
    const startDay = start || today;
    if (startDay > today) return null;
    return { start: startDay, end: today };
  }
  return null;
}

function parseFeedDay(dayKey: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dayKey);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

/** Une session trop longue (gacha, jeu repris depuis des années) n'est pas une activité récente utile. */
function sessionSpansMoreThanMaxMonths(start: string, end: string): boolean {
  const startDate = parseFeedDay(start);
  const endDate = parseFeedDay(end);
  if (!startDate || !endDate) return false;
  const maxEnd = new Date(startDate);
  maxEnd.setMonth(maxEnd.getMonth() + FEED_GAME_SESSION_MAX_MONTHS);
  return endDate.getTime() > maxEnd.getTime();
}

function gameFeedDate(game: UserGame, oneMonthAgo: string, today: string): string {
  let best = '';
  for (const session of game.sessions || []) {
    const bounds = sessionFeedBounds(session, today);
    if (!bounds) continue;
    if (bounds.start > today || bounds.end < oneMonthAgo) continue;
    if (sessionSpansMoreThanMaxMonths(bounds.start, bounds.end)) continue;
    const day = bounds.end <= today ? bounds.end : today;
    if (!best || day > best) best = day;
  }
  return best;
}

function loadUserAlbums(userId: string): UserAlbum[] {
  try {
    return readAlbumsIfPresent(userId);
  } catch {
    return [];
  }
}

function loadUserSeries(userId: string): UserSerieFileRow[] {
  try {
    const serieFiles = getUserSeriesFiles(userId);
    return serieFiles.flatMap((serieFile: string) => {
      const fileContent = fs.readFileSync(serieFile, 'utf8');
      return parseSeriesFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

function loadUserMangas(userId: string): UserManga[] {
  try {
    const mangaFiles = getUserMangasFiles(userId);
    return mangaFiles.flatMap((mangaFile: string) => {
      const fileContent = fs.readFileSync(mangaFile, 'utf8');
      return parseMangasFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

function loadUserManwhas(userId: string): UserManwha[] {
  try {
    const manwhaFiles = getUserManwhasFiles(userId);
    return manwhaFiles.flatMap((manwhaFile: string) => {
      const fileContent = fs.readFileSync(manwhaFile, 'utf8');
      return parseManwhasFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

/** Date de dernière lecture complète (première lecture ou relecture de tous les tomes / chapitres). */
function completeVolumeReadFeedDate(item: {
  allLastReadDate?: string;
  readDate?: string;
}): string {
  return (item.allLastReadDate || item.readDate || '').trim();
}

function latestCompleteVolumeReads<T extends {
  title: string;
  author: string;
  rating?: number;
  ratingComment?: string;
  allLastReadDate?: string;
  readDate?: string;
}>(
  items: T[],
  oneMonthAgo: string
): Array<T & { _completeReadDate: string }> {
  return items
    .map((item) => ({
      ...item,
      _completeReadDate: completeVolumeReadFeedDate(item),
    }))
    .filter((item) => isDateWithinLastMonth(item._completeReadDate, oneMonthAgo))
    .sort((a, b) => b._completeReadDate.localeCompare(a._completeReadDate))
    .slice(0, FEED_MAX_ITEMS);
}

function loadUserAnimes(userId: string): UserAnimeFileRow[] {
  try {
    const animeFiles = getUserAnimesFiles(userId);
    return animeFiles.flatMap((animeFile: string) => {
      const fileContent = fs.readFileSync(animeFile, 'utf8');
      return parseAnimesFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

function loadUserMusics(userId: string): UserMusic[] {
  try {
    const musicFiles = getUserMusicsFiles(userId);
    return musicFiles.flatMap((musicFile: string) => {
      const fileContent = fs.readFileSync(musicFile, 'utf8');
      return parseUserMusicsFromFile(fileContent);
    });
  } catch {
    return [];
  }
}

function collectQuotesFromWorks<T extends { title: string; quotes?: EntityQuote[] }>(
  works: T[],
  subtitleOf: (work: T) => string,
  entityType: FeedQuoteEntityType
): FeedItemQuote[] {
  const items: FeedItemQuote[] = [];
  for (const work of works) {
    const title = (work.title || '').trim();
    if (!title) continue;
    const subtitle = subtitleOf(work).trim();
    for (const quote of work.quotes || []) {
      const quoteText = (quote?.quoteText || '').trim();
      if (!quoteText) continue;
      items.push({
        quoteText,
        lastUpdated: (quote.lastUpdated || '').trim(),
        title,
        subtitle,
        entityType,
      });
    }
  }
  return items;
}

function latestFeedQuotes(
  movies: UserMovie[],
  books: UserBook[],
  series: UserSerieFileRow[],
  animes: UserAnimeFileRow[],
  musics: UserMusic[]
): FeedItemQuote[] {
  return [
    ...collectQuotesFromWorks(movies, (movie) => movie.director || '', 'movie'),
    ...collectQuotesFromWorks(books, (book) => book.author || '', 'book'),
    ...collectQuotesFromWorks(series, (serie) => serie.director || '', 'serie'),
    ...collectQuotesFromWorks(animes, (anime) => anime.director || '', 'anime'),
    ...collectQuotesFromWorks(musics, (music) => music.artist || '', 'music'),
  ]
    .sort((a, b) => (b.lastUpdated || '').localeCompare(a.lastUpdated || ''))
    .slice(0, FEED_MAX_ITEMS);
}

function feedEntryHasActivity(entry: FeedUserEntry): boolean {
  return (
    entry.movies.length +
      entry.books.length +
      entry.series.length +
      entry.games.length +
      entry.albums.length +
      entry.mangas.length +
      entry.manwhas.length +
      entry.quotes.length >
    0
  );
}

/**
 * Dernière saison vue pour le jour `_maxViewedDate` (clé YYYY-MM-DD), départage par numéro de saison.
 */
function pickFeedSerieSeasonForMaxDate(
  row: UserSerieFileRow & { _maxViewedDate: string }
): UserSerieSeason | undefined {
  const maxDay = row._maxViewedDate;
  const seasons: UserSerieSeason[] = row.seasons || [];
  if (!maxDay) return undefined;
  const matching = seasons.filter((se) => feedDateDayKey(se.lastViewedDate) === maxDay);
  let pick: UserSerieSeason | undefined;
  for (const se of matching) {
    if (!pick || se.seasonNumber > pick.seasonNumber) {
      pick = se;
    }
  }
  return pick;
}

/**
 * Note : `seasonRating` de la saison ci-dessus, sinon note globale legacy `rating`.
 */
function resolveFeedSerieDisplay(row: UserSerieFileRow & { _maxViewedDate: string }): {
  rating?: number;
  seasonNumber?: number;
} {
  const pick = pickFeedSerieSeasonForMaxDate(row);
  let rating: number | undefined;
  if (pick) {
    const sr = pick.seasonRating;
    if (sr != null && sr > 0) {
      rating = sr;
    }
  }
  if (rating === undefined) {
    const legacy = row.rating;
    if (legacy != null && legacy > 0) {
      rating = legacy;
    }
  }
  const rawSn = pick?.seasonNumber;
  const seasonNumber =
    rawSn != null && !Number.isNaN(Number(rawSn)) && Number(rawSn) >= 1
      ? Number(rawSn)
      : undefined;

  return {
    rating,
    seasonNumber,
  };
}

router.get('/:userId/feed', (req: any, res: any) => {
  try {
    const userId = normalizeUsername(req.params.userId);
    if (!userId) {
      res.status(400).json({ error: 'Missing userId' });
      return;
    }

    const followedIds = getFeedUserIds(userId);
    const oneMonthAgo = getOneMonthAgoDateString();
    const today = feedTodayKey();

    const feed: FeedUserEntry[] = followedIds.map((followedUserId: string) => {
      const allMovies = loadUserMovies(followedUserId);
      const allBooks = loadUserBooks(followedUserId);
      const allSeries = loadUserSeries(followedUserId);
      const allAnimes = loadUserAnimes(followedUserId);
      const allMusics = loadUserMusics(followedUserId);

      const movies: FeedItemMovie[] = allMovies
        .filter((m) => isDateWithinLastMonth(m.lastViewedDate ?? '', oneMonthAgo))
        .sort((a, b) => (b.lastViewedDate || '').localeCompare(a.lastViewedDate || ''))
        .slice(0, FEED_MAX_ITEMS)
        .map((m) => ({
          title: m.title,
          director: m.director,
          date: m.lastViewedDate,
          rating: m.rating,
          ratingComment: m.ratingComment || '',
          quotes: m.quotes || [],
        }));

      const books: FeedItemBook[] = allBooks
        .filter((b) => isDateWithinLastMonth(b.lastReadDate || b.firstReadDate || '', oneMonthAgo))
        .sort((a, b) =>
          ((b.lastReadDate || b.firstReadDate) || '').localeCompare(
            (a.lastReadDate || a.firstReadDate) || ''
          )
        )
        .slice(0, FEED_MAX_ITEMS)
        .map((b) => ({
          title: b.title,
          author: b.author,
          date: b.lastReadDate || b.firstReadDate,
          rating: b.rating,
          ratingComment: b.ratingComment || '',
          quotes: b.quotes || [],
        }));

      const seriesWithMaxDate = allSeries.map((s) => {
        const maxDayKey = maxFeedSeasonDayKey(s.seasons || []);
        return { ...s, _maxViewedDate: maxDayKey };
      });
      type SerieWithFeedMeta = UserSerieFileRow & {
        _maxViewedDate: string;
      };
      const series: FeedItemSerie[] = seriesWithMaxDate
        .filter((s) => isDateWithinLastMonth(s._maxViewedDate || '', oneMonthAgo))
        .sort((a, b) => (b._maxViewedDate || '').localeCompare(a._maxViewedDate || ''))
        .slice(0, FEED_MAX_ITEMS)
        .map((s) => {
          const row = s as SerieWithFeedMeta;
          const { rating, seasonNumber } = resolveFeedSerieDisplay(row);
          return {
            title: row.title,
            director: row.director,
            date: row._maxViewedDate,
            rating,
            seasonNumber,
            ratingComment: row.ratingComment || '',
            quotes: row.quotes || [],
          };
        });

      const games: FeedItemGame[] = loadUserGames(followedUserId)
        .map((game) => ({
          game,
          date: gameFeedDate(game, oneMonthAgo, today),
        }))
        .filter((item) => item.date && isDateWithinLastMonth(item.date, oneMonthAgo))
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, FEED_MAX_ITEMS)
        .map((item) => ({
          title: item.game.title,
          editor: item.game.editor,
          date: item.date,
          rating: item.game.rating,
          ratingComment: item.game.ratingComment || '',
          quotes: [],
        }));

      const albums: FeedItemAlbum[] = loadUserAlbums(followedUserId)
        .filter((album) =>
          isDateWithinLastMonth(album.lastListenedDate || '', oneMonthAgo)
        )
        .sort((a, b) =>
          (b.lastListenedDate || '').localeCompare(a.lastListenedDate || '')
        )
        .slice(0, FEED_MAX_ITEMS)
        .map((album) => ({
          title: album.album,
          artist: album.artist,
          date: album.lastListenedDate || '',
          rating: album.rating,
          ratingComment: album.ratingComment || '',
          quotes: [],
        }));

      const mangas: FeedItemManga[] = latestCompleteVolumeReads(
        loadUserMangas(followedUserId),
        oneMonthAgo
      ).map((manga) => ({
        title: manga.title,
        author: manga.author,
        date: manga._completeReadDate,
        rating: manga.rating,
        ratingComment: manga.ratingComment || '',
        quotes: [],
      }));

      const manwhas: FeedItemManwha[] = latestCompleteVolumeReads(
        loadUserManwhas(followedUserId),
        oneMonthAgo
      ).map((manwha) => ({
        title: manwha.title,
        author: manwha.author,
        date: manwha._completeReadDate,
        rating: manwha.rating,
        ratingComment: manwha.ratingComment || '',
        quotes: [],
      }));

      const quotes = latestFeedQuotes(
        allMovies,
        allBooks,
        allSeries,
        allAnimes,
        allMusics
      );

      return {
        userId: followedUserId,
        movies,
        books,
        series,
        games,
        albums,
        mangas,
        manwhas,
        quotes,
      };
    });

    feed.sort((a, b) => {
      const aHas = feedEntryHasActivity(a);
      const bHas = feedEntryHasActivity(b);
      if (aHas && !bHas) return -1;
      if (!aHas && bHas) return 1;
      return 0;
    });

    res.json({ feed });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Unknown error' });
  }
});

module.exports = router;
export {};

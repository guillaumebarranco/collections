import {
  Component,
  computed,
  effect,
  inject,
  signal,
  OnInit,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { MenuComponent } from '../../components/menu/menu.component';
import {
  ViewToggleComponent,
  ViewToggleOption,
} from '../../components/shared/view-toggle/view-toggle.component';
import {
  StatsDisplayComponent,
  StatItem,
  StatItemColor,
} from '../../components/shared/stats-display/stats-display.component';
import { DashboardEntitiesStatsComponent } from '../../components/dashboard/dashboard-entities-stats/dashboard-entities-stats.component';
import { DashboardQuotesComponent } from '../../components/dashboard/dashboard-quotes/dashboard-quotes.component';
import { DashboardUserTodosComponent } from '../../components/dashboard/dashboard-user-todos/dashboard-user-todos.component';
import { DashboardFeedComponent } from '../../components/dashboard/dashboard-feed/dashboard-feed.component';
import { DashboardMonthlyActivityComponent } from '../../components/dashboard/dashboard-monthly-activity/dashboard-monthly-activity.component';
import { LoginComponent } from '../../components/login/login.component';

import { ActivatedRoute, Params, Router, RouterModule } from '@angular/router';
import { DEFAULT_USER_ID } from '../../utils/constants';
import { getEntityAddRequests } from '../../facades/entity-add-requests/entity-add-requests.facade';
import { Book } from '../../models/book-model';
import { Movie } from '../../models/movie-model';
import { Music, UserAlbum } from '../../models/music-model';
import { Game } from '../../models/game-model';
import { Serie } from '../../models/serie-model';
import { Anime } from '../../models/anime-model';
import { Comic } from '../../models/comic-model';
import { Bd } from '../../models/bd-model';
import {
  getTotalManwhasChaptersRead,
  getTotalPagesRead,
  MINUTES_PER_MANGA_TOME,
  MINUTES_PER_MANWHA_CHAPTER,
  MINUTES_PER_PAGE,
  getEstimatedBdReadingTime,
  getEstimatedComicsReadingTime,
} from '../../utils/stats.utils';
import {
  getSerieTotalTimesWatched,
  getSerieWatchedLengthMinutes,
} from '../../utils/series.utils';
import { getAnimeWatchedLengthMinutes } from '../../utils/animes.utils';
import { buildBadgeThresholdStatsFromCollections } from '../../utils/badge-threshold-stats.collections';
import {
  getAllMovies,
  getAllWatchlistMovies,
} from '../../facades/movies/movies.facade';
import { getAllBaseMovies } from '../../facades/movies/movies.facade';
import type { BaseMovie } from '../../models/movie-model';
import {
  getAllSeries,
  getAllWatchlistSeries,
} from '../../facades/series/series.facade';
import {
  getAllAnimes,
  getAllWatchlistAnimes,
} from '../../facades/animes/animes.facade';
import {
  getAllBooks,
  getAllReadlistBooks,
} from '../../facades/books/books.facade';
import {
  getAllChildrenBooks,
  getAllReadlistChildrenBooks,
} from '../../facades/children-books/children-books.facade';
import { ChildrenBook } from '../../models/children-book-model';
import { getAllGames } from '../../facades/games/games.facade';
import { getAllMusics } from '../../facades/musics/musics.facade';
import { fetchUserAlbumNotes } from '../../facades/musics/api-musics.facade';
import { Manga } from '../../models/manga-model';
import {
  getAllMangas,
  getAllReadlistMangas,
} from '../../facades/mangas/mangas.facade';
import {
  getAllComics,
  getAllReadlistComics,
} from '../../facades/comics/comics.facade';
import { getAllBds, getAllReadlistBds } from '../../facades/bds/bds.facade';
import { Manwha } from '../../models/manwha-model';
import {
  getAllManwhas,
  getAllReadlistManwhas,
} from '../../facades/manwhas/manwhas.facade';
import { AuthService } from '../../core/auth.service';
import { getGameTimePlayed } from '../../utils/games.utils';
import { TopFiveService } from '../../services/top-five.service';
import { UserShowcaseService } from '../../services/user-showcase.service';
import { MatDialog } from '@angular/material/dialog';
import {
  FollowsModalComponent,
  type FollowsModalData,
} from '../../components/modals/follows-modal/follows-modal.component';
import { FeaturesModalComponent } from '../../components/modals/features-modal/features-modal.component';
import {
  ProfileBadgeModalComponent,
  type ProfileBadgeModalData,
} from '../../components/modals/profile-badge-modal/profile-badge-modal.component';
import { FollowsService } from '../../services/follows.service';
import { FeedService } from '../../services/feed.service';
import { ImpersonateService } from '../../services/impersonate.service';
import type { TopFiveEntityType } from '../../models/top-five-model';
import { TOP_FIVE_ENTITY_TYPES } from '../../models/top-five-model';
import { SHOWCASE_ENTITY_LABELS } from '../../models/user-showcase.model';
import {
  findEntityByKey,
  getEntityDisplayLabel,
  type Entity,
} from '../../utils/top-five.utils';
import { listShowcaseCandidates } from '../../utils/user-showcase.utils';
import { DashboardShowcaseComponent } from '../../components/dashboard/dashboard-showcase/dashboard-showcase.component';
import type { DashboardShowcaseSlotView } from '../../components/dashboard/dashboard-showcase/dashboard-showcase.component';
import {
  UserShowcaseModalComponent,
  type UserShowcaseModalData,
} from '../../components/modals/user-showcase-modal/user-showcase-modal.component';
import {
  fillBadgeProgressFromDefinitions,
  getBadgesDisplay,
  getBadgeDashboardTabKey,
  type BadgeDisplay,
  type BadgeDashboardTabKey,
  type BadgeThresholdStats,
} from '../../utils/users/badges';
import { BadgesService } from '../../services/badges.service';
import { ProfileBadgeService } from '../../services/profile-badge.service';
import { OfflineModeService } from '../../services/offline-mode.service';
import { isOfflineModeBlockingOtherUsers } from '../../core/offline/offline-mode.utils';
import { OfflineRestrictedMessageComponent } from '../../components/shared/offline-restricted-message/offline-restricted-message.component';
import { LoaderComponent } from '../../components/shared/loader/loader.component';
import { getDashboardOverview } from '../../facades/dashboard/dashboard.facade';
import type { DashboardOverview } from '../../models/dashboard-overview.model';

interface TopBook extends Book {
  formattedReadingTime: string;
}

interface TopMovie extends Movie {
  formattedWatchingTime: string;
}

interface TopGame extends Game {
  formattedPlayedTime: string;
}

interface TopSerie extends Serie {
  formattedWatchingTime: string;
  totalTimesWatched: number;
}

interface TopMusic extends Music {
  formattedListeningTime: string;
}

interface TopManga extends Manga {
  formattedReadingTime: string;
}

type BadgeGroup = {
  key: BadgeDashboardTabKey;
  label: string;
  badges: BadgeDisplay[];
};

@Component({
  selector: 'app-daloard',
  standalone: true,
  imports: [
    RouterModule,
    CommonModule,
    MenuComponent,
    ViewToggleComponent,
    StatsDisplayComponent,
    DashboardEntitiesStatsComponent,
    DashboardQuotesComponent,
    DashboardUserTodosComponent,
    DashboardFeedComponent,
    DashboardMonthlyActivityComponent,
    DashboardShowcaseComponent,
    LoginComponent,
    OfflineRestrictedMessageComponent,
    LoaderComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  authService = inject(AuthService);
  topFiveService = inject(TopFiveService);
  userShowcaseService = inject(UserShowcaseService);
  badgesService = inject(BadgesService);
  profileBadgeService = inject(ProfileBadgeService);
  private readonly dialog = inject(MatDialog);
  private readonly followsService = inject(FollowsService);
  private readonly feedService = inject(FeedService);
  private readonly impersonateService = inject(ImpersonateService);
  private readonly offlineModeService = inject(OfflineModeService);

  filledUserId = signal<string>('');
  isLoadingDashboardData = signal(false);
  /** Collections GET classiques chargées (activité / top5 / badges). */
  private fullCollectionsLoaded = signal(false);
  /**
   * « Mon activité » reste masquée tant que le lot daté (films, livres, jeux, albums…)
   * n’est pas revenu. Les signaux se remplissent au fil de l’eau ; on n’affiche
   * la liste qu’une fois ce lot complet, albums compris.
   */
  readonly monthlyActivityReady = signal(false);
  /** Une seule promesse en vol pour ne pas relancer les GET déjà partis. */
  private datedCollectionsPromise: Promise<void> | null = null;
  private dashboardLoadGeneration = 0;
  selectedTab = signal<
    'overview' | 'entities' | 'quotes' | 'monthlyActivity' | 'top5' | 'badges'
  >('overview');

  /** Sous-vue de l’onglet Top 5 : personnel par défaut, ou classements statistiques. */
  top5SubView = signal<'personal' | 'stats'>('personal');
  /** Emplacement d'œuvre phare en cours d'ouverture (chargement des collections). */
  openingShowcaseSlot = signal<number | null>(null);

  top5SubTabOptions: ViewToggleOption[] = [
    { value: 'personal', label: 'Mon Top 5 personnel' },
    { value: 'stats', label: 'Top 5 statistiques' },
  ];
  selectedBadgeEntity = signal<BadgeDashboardTabKey>('books');
  isAuthenticated = computed<boolean>(() => this.authService.isAuthenticated());
  isAdmin = computed<boolean>(() => this.authService.isAdmin());

  /** Utilisateur connecté : redirection ou chargement des collections en cours. */
  showDashboardLoader = computed<boolean>(
    () =>
      this.isAuthenticated() &&
      (!this.userId() || this.isLoadingDashboardData())
  );

  readonly feedOfflineBlocked = computed(() =>
    isOfflineModeBlockingOtherUsers()
  );

  /** True si l'utilisateur connecté regarde son propre dashboard (peut gérer les comptes suivis). */
  isOwnUserDashboard = computed<boolean>(() => {
    const uid = this.userId();
    const auth = this.authService.getAuthenticatedUserId();
    return Boolean(uid && auth && uid.toLowerCase() === auth.toLowerCase());
  });

  /**
   * Encart demandes d'ajout : uniquement sur le dashboard utilisateur de Guillaume.
   */
  showPendingEntityAddRequestsBanner = computed<boolean>(() => {
    const uid = this.userId()?.toLowerCase();
    return uid === DEFAULT_USER_ID && this.isOwnUserDashboard();
  });

  readonly pendingEntityAddRequestsCount = signal(0);
  tabOptions: ViewToggleOption[] = [
    { value: 'overview', label: "Vue d'ensemble" },
    { value: 'monthlyActivity', label: 'Mon activité' },
    { value: 'entities', label: 'Statistiques par entité' },
    { value: 'quotes', label: 'Citations' },
    { value: 'top5', label: 'Top 5' },
    { value: 'badges', label: 'Badges' },
  ];

  booksList = signal<{ [key: string]: Book[] }>({});
  childrenBooksList = signal<{ [key: string]: ChildrenBook[] }>({});
  mangasList = signal<{ [key: string]: Manga[] }>({});
  comicsList = signal<{ [key: string]: Comic[] }>({});
  bdsList = signal<{ [key: string]: Bd[] }>({});
  moviesList = signal<{ [key: string]: Movie[] }>({});
  watchlistMoviesList = signal<{ [key: string]: Movie[] }>({});
  seriesList = signal<{ [key: string]: Serie[] }>({});
  watchlistSeriesList = signal<{ [key: string]: Serie[] }>({});
  animesList = signal<{ [key: string]: Anime[] }>({});
  watchlistAnimesList = signal<{ [key: string]: Anime[] }>({});
  gamesList = signal<{ [key: string]: Game[] }>({});

  manwhasList = signal<{ [key: string]: Manwha[] }>({});
  readlistManwhasList = signal<{ [key: string]: Manwha[] }>({});

  readlistBooksList = signal<{ [key: string]: Book[] }>({});
  readlistComicsList = signal<{ [key: string]: Comic[] }>({});
  readlistBdsList = signal<{ [key: string]: Bd[] }>({});

  musicsList = signal<{ [key: string]: Music[] }>({});
  albumsList = signal<{ [key: string]: UserAlbum[] }>({});
  readlistMangasList = signal<{ [key: string]: Manga[] }>({});
  baseMoviesCatalog = signal<BaseMovie[]>([]);

  /** Paramètres de la route en réactif pour que le contenu se mette à jour au changement d'URL (ex. clic "voir le profil"). */
  private routeParams = toSignal(this.activatedRoute.params, {
    initialValue: this.activatedRoute.snapshot.params as Params,
  });

  userId = computed<string>(() => {
    const params = this.routeParams();

    if (params['id']) {
      return params['id'];
    }

    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/', this.authService.getAuthenticatedUserId()]);
      return '';
    }

    return '';
  });

  allBooks = computed<Book[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;

    return hasNameParam
      ? Boolean(this.booksList()[this.userId()])
        ? this.booksList()[this.userId()]
        : []
      : [];
  });

  allChildrenBooks = computed<ChildrenBook[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;

    return hasNameParam
      ? Boolean(this.childrenBooksList()[this.userId()])
        ? this.childrenBooksList()[this.userId()]
        : []
      : [];
  });

  allMovies = computed<Movie[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.moviesList()[this.userId()])
        ? this.moviesList()[this.userId()]
        : []
      : [];
  });

  allWatchlistMovies = computed<Movie[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.watchlistMoviesList()[this.userId()])
        ? this.watchlistMoviesList()[this.userId()]
        : []
      : [];
  });

  allSeries = computed<Serie[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.seriesList()[this.userId()])
        ? this.seriesList()[this.userId()]
        : []
      : [];
  });

  allWatchlistSeries = computed<Serie[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.watchlistSeriesList()[this.userId()])
        ? this.watchlistSeriesList()[this.userId()]
        : []
      : [];
  });

  allAnimes = computed<Anime[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.animesList()[this.userId()])
        ? this.animesList()[this.userId()]
        : []
      : [];
  });

  allWatchlistAnimes = computed<Anime[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.watchlistAnimesList()[this.userId()])
        ? this.watchlistAnimesList()[this.userId()]
        : []
      : [];
  });

  allGames = computed<Game[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.gamesList()[this.userId()])
        ? this.gamesList()[this.userId()]
        : []
      : [];
  });

  allMangas = computed<Manga[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;

    return hasNameParam
      ? Boolean(this.mangasList()[this.userId()])
        ? this.mangasList()[this.userId()]
        : []
      : [];
  });

  allComics = computed<Comic[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.comicsList()[this.userId()])
        ? this.comicsList()[this.userId()]
        : []
      : [];
  });

  allBds = computed<Bd[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.bdsList()[this.userId()])
        ? this.bdsList()[this.userId()]
        : []
      : [];
  });

  allReadlistMangas = computed<Manga[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.readlistMangasList()[this.userId()])
        ? this.readlistMangasList()[this.userId()]
        : []
      : [];
  });

  allManwhas = computed<Manwha[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.manwhasList()[this.userId()])
        ? this.manwhasList()[this.userId()]
        : []
      : [];
  });

  allReadlistManwhas = computed<Manwha[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.readlistManwhasList()[this.userId()])
        ? this.readlistManwhasList()[this.userId()]
        : []
      : [];
  });

  allMusics = computed<Music[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.musicsList()[this.userId()])
        ? this.musicsList()[this.userId()]
        : []
      : [];
  });

  allAlbums = computed<UserAlbum[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.albumsList()[this.userId()])
        ? this.albumsList()[this.userId()]
        : []
      : [];
  });

  allReadlistBooks = computed<Book[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.readlistBooksList()[this.userId()])
        ? this.readlistBooksList()[this.userId()]
        : []
      : [];
  });

  allReadlistComics = computed<Comic[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.readlistComicsList()[this.userId()])
        ? this.readlistComicsList()[this.userId()]
        : []
      : [];
  });

  allReadlistBds = computed<Bd[]>(() => {
    const params: Params = this.routeParams();
    const hasNameParam = params['id'] !== undefined;
    return hasNameParam
      ? Boolean(this.readlistBdsList()[this.userId()])
        ? this.readlistBdsList()[this.userId()]
        : []
      : [];
  });

  userHasData = computed<boolean>(() => {
    return (
      this.allBooks().length > 0 ||
      this.allMangas().length > 0 ||
      this.allComics().length > 0 ||
      this.allBds().length > 0 ||
      this.allManwhas().length > 0 ||
      this.allMovies().length > 0 ||
      this.allSeries().length > 0 ||
      this.allAnimes().length > 0 ||
      this.allGames().length > 0 ||
      this.allMusics().length > 0
    );
  });

  /** Feed des utilisateurs suivis (films, livres, séries, jeux, albums, mangas et manwhas des 30 derniers jours, max 5 par catégorie). */
  feedData = computed(() => {
    this.feedService.cache();
    return this.feedService.getFeed(this.userId() || DEFAULT_USER_ID);
  });

  /** Badges de l'utilisateur (débloqués et non débloqués), récupérés via l'API comme les Top 5. */
  userBadges = computed<BadgeDisplay[]>(() => {
    this.badgesService.cache();
    return getBadgesDisplay(
      this.badgesService.getBadges(this.userId() || DEFAULT_USER_ID)
    );
  });

  badgeEntityTabOptions = computed<ViewToggleOption[]>(() =>
    this.groupedUserBadges().map((g) => ({ value: g.key, label: g.label }))
  );

  groupedUserBadges = computed<BadgeGroup[]>(() => {
    const groups: Record<BadgeDashboardTabKey, BadgeDisplay[]> = {
      books: [],
      mangas: [],
      manwhas: [],
      comics: [],
      bds: [],
      movies: [],
      series: [],
      animes: [],
      games: [],
      other: [],
    };
    for (const badge of this.userBadges()) {
      const tab = getBadgeDashboardTabKey(badge.id, badge.image);
      groups[tab].push(badge);
    }

    const orderedGroups: BadgeGroup[] = [
      { key: 'books', label: '📖 Livres', badges: groups.books },
      { key: 'movies', label: '🎬 Films', badges: groups.movies },
      { key: 'series', label: '📺 Séries', badges: groups.series },
      { key: 'animes', label: '🎌 Animés', badges: groups.animes },
      { key: 'games', label: '🎮 Jeux', badges: groups.games },
      { key: 'mangas', label: '📗 Mangas', badges: groups.mangas },
      { key: 'bds', label: '🎨 BDs', badges: groups.bds },
      { key: 'comics', label: '💬 Comics', badges: groups.comics },
      { key: 'manwhas', label: '📘 Manwhas', badges: groups.manwhas },
      { key: 'other', label: '✨ Autres', badges: groups.other },
    ];
    return orderedGroups.filter((g) => g.badges.length > 0);
  });

  activeBadgeGroup = computed<BadgeGroup | null>(() => {
    const groups = this.groupedUserBadges();
    if (groups.length === 0) return null;
    return (
      groups.find((g) => g.key === this.selectedBadgeEntity()) ?? groups[0]
    );
  });

  selectBadgeEntity(entity: BadgeDashboardTabKey | string): void {
    this.selectedBadgeEntity.set(entity as BadgeDashboardTabKey);
  }

  private getWatchedSagaCount(sagaName: string): number {
    const watched = new Set(
      this.allMovies().map((m) => `${m.title}|${m.director}`)
    );
    const sagaMovies = this.baseMoviesCatalog().filter(
      (m) => (m.saga || '').trim() === sagaName
    );
    if (sagaMovies.length === 0) {
      return 0;
    }
    return sagaMovies.filter((m) => watched.has(`${m.title}|${m.director}`))
      .length;
  }

  badgeProgressById = computed<Record<string, string>>(() => {
    this.baseMoviesCatalog();
    const stats: BadgeThresholdStats = buildBadgeThresholdStatsFromCollections({
      books: this.allBooks(),
      movies: this.allMovies(),
      games: this.allGames(),
      series: this.allSeries(),
      animes: this.allAnimes(),
      mangas: this.allMangas(),
      manwhas: this.allManwhas(),
      comics: this.allComics(),
      bds: this.allBds(),
    });

    const progress: Record<string, string> = {
      'vengeurs-de-la-terre': `${this.getWatchedSagaCount(
        'Marvel Cinematic Universe'
      )}/${
        this.baseMoviesCatalog().filter(
          (m) => (m.saga || '').trim() === 'Marvel Cinematic Universe'
        ).length
      }`,
      'badges-des-trois-sorciers': `${this.getWatchedSagaCount(
        'Wizarding World'
      )}/${
        this.baseMoviesCatalog().filter(
          (m) => (m.saga || '').trim() === 'Wizarding World'
        ).length
      }`,
      'guerrier-de-la-terre-du-milieu': `${this.getWatchedSagaCount(
        'Tolkien'
      )}/${
        this.baseMoviesCatalog().filter(
          (m) => (m.saga || '').trim() === 'Tolkien'
        ).length
      }`,
      'membre-de-l-ordre': `${this.getWatchedSagaCount('Star Wars')}/${
        this.baseMoviesCatalog().filter(
          (m) => (m.saga || '').trim() === 'Star Wars'
        ).length
      }`,
    };

    fillBadgeProgressFromDefinitions(progress, stats);

    return progress;
  });

  getBadgeProgressText(badgeId: string): string {
    return this.badgeProgressById()[badgeId] ?? 'Progression indisponible';
  }

  private parseBadgeProgress(
    badgeId: string
  ): { current: number; target: number } | null {
    const raw = this.badgeProgressById()[badgeId] ?? '';
    const match = raw.match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);
    if (!match) {
      return null;
    }
    const current = Number(match[1]);
    const target = Number(match[2]);
    if (!Number.isFinite(current) || !Number.isFinite(target) || target <= 0) {
      return null;
    }
    return { current, target };
  }

  getBadgeProgressPercent(badgeId: string): number {
    const parsed = this.parseBadgeProgress(badgeId);
    if (!parsed) return 0;
    return Math.max(
      0,
      Math.min(100, Math.round((parsed.current / parsed.target) * 100))
    );
  }

  topBooks = computed<TopBook[]>(() => {
    return this.allBooks()
      .filter((book) => book.readTimes && book.readTimes > 1)
      .map((book) => ({
        ...book,
        totalReadingTime: ((book.pages || 0) * 2 * (book.readTimes || 1)) / 60, // 2 minutes par page, converti en heures
        formattedReadingTime: this.formatTime(
          ((book.pages || 0) * 2 * (book.readTimes || 1)) / 60
        ),
      }))
      .sort((a, b) => (b.readTimes || 0) - (a.readTimes || 0))
      .slice(0, 5);
  });

  topMovies = computed<TopMovie[]>(() => {
    return this.allMovies()
      .filter((movie) => movie.timesWatched > 1)
      .map((movie) => ({
        ...movie,
        totalWatchingTime: (movie.length / 60) * movie.timesWatched,
        formattedWatchingTime: this.formatTime(
          (movie.length / 60) * movie.timesWatched
        ),
      }))
      .sort((a, b) => b.timesWatched - a.timesWatched)
      .slice(0, 5);
  });

  topGames = computed<TopGame[]>(() => {
    return this.allGames()
      .map((game) => ({
        ...game,
        totalPlayedTime: getGameTimePlayed(game),
        formattedPlayedTime: this.formatTime(getGameTimePlayed(game)),
      }))
      .sort((a, b) => b.totalPlayedTime - a.totalPlayedTime)
      .slice(0, 5);
  });

  topSeries = computed<TopSerie[]>(() => {
    return this.allSeries()
      .filter((serie) => getSerieTotalTimesWatched(serie) > 1)
      .map((serie) => {
        const totalTimesWatched = getSerieTotalTimesWatched(serie);
        const watchedMinutes = getSerieWatchedLengthMinutes(serie);
        return {
          ...serie,
          totalWatchingTime: watchedMinutes / 60, // minutes -> heures
          formattedWatchingTime: this.formatTime(watchedMinutes / 60),
          totalTimesWatched,
        };
      })
      .sort((a, b) => b.totalTimesWatched - a.totalTimesWatched)
      .slice(0, 5);
  });

  topMangas = computed<TopManga[]>(() => {
    return this.allMangas()
      .filter((manga) => manga.readTimes && manga.readTimes > 1)
      .map((manga) => ({
        ...manga,
        totalReadingTime:
          ((manga.nbTomes || 0) *
            MINUTES_PER_MANGA_TOME *
            (manga.readTimes || 1)) /
          60, // 30 minutes par tome, converti en heures
        formattedReadingTime: this.formatTime(
          ((manga.nbTomes || 0) *
            MINUTES_PER_MANGA_TOME *
            (manga.readTimes || 1)) /
            60
        ),
      }))
      .sort((a, b) => (b.readTimes || 0) - (a.readTimes || 0))
      .slice(0, 5);
  });

  topMusics = computed<TopMusic[]>(() => {
    return this.allMusics()
      .filter((music) => music.timesListened > 1)
      .map((music) => ({
        ...music,
        totalListeningTime: (music.duration / 3600) * music.timesListened, // durée en secondes, converti en heures
        formattedListeningTime: this.formatTime(
          (music.duration / 3600) * music.timesListened
        ),
      }))
      .sort((a, b) => b.timesListened - a.timesListened)
      .slice(0, 5);
  });

  /** Top 5 personnel : récupération réactive depuis le service */
  topFive = computed(() => {
    this.topFiveService.cache();
    return this.topFiveService.getTopFive(this.userId() || DEFAULT_USER_ID);
  });

  /** Pour l’affichage du Top 5 personnel : chaque slot a un rang et un libellé (résolu depuis les listes) */
  personalTopFiveDisplay = computed<
    Record<TopFiveEntityType, { rank: number; label: string }[]>
  >(() => {
    const uid = this.userId() || DEFAULT_USER_ID;
    const tf = this.topFive();
    const resolve = (
      entityType: TopFiveEntityType,
      list: Entity[],
      keys: string[]
    ) =>
      keys.map((key, i) => {
        if (!key) return { rank: i + 1, label: '' };
        const entity = findEntityByKey(list, entityType, key);
        return {
          rank: i + 1,
          label: entity
            ? getEntityDisplayLabel(entityType, entity)
            : '(entrée supprimée)',
        };
      });

    return {
      books: resolve('books', this.allBooks() as Entity[], tf.books ?? []),
      'children-books': resolve(
        'children-books',
        this.allChildrenBooks() as Entity[],
        tf['children-books'] ?? []
      ),
      movies: resolve('movies', this.allMovies() as Entity[], tf.movies ?? []),
      series: resolve('series', this.allSeries() as Entity[], tf.series ?? []),
      animes: resolve('animes', this.allAnimes() as Entity[], tf.animes ?? []),
      games: resolve('games', this.allGames() as Entity[], tf.games ?? []),
      mangas: resolve('mangas', this.allMangas() as Entity[], tf.mangas ?? []),
      manwhas: resolve(
        'manwhas',
        this.allManwhas() as Entity[],
        tf.manwhas ?? []
      ),
      bds: resolve('bds', this.allBds() as Entity[], tf.bds ?? []),
      comics: resolve('comics', this.allComics() as Entity[], tf.comics ?? []),
      musics: resolve('musics', this.allMusics() as Entity[], tf.musics ?? []),
    };
  });

  personalTopFiveLabels: Record<TopFiveEntityType, string> = {
    books: '📖 Livres',
    'children-books': '🧒 Livres pour enfants',
    movies: '🎬 Films',
    series: '📺 Séries',
    animes: '🎌 Animés',
    games: '🎮 Jeux',
    mangas: '📚 Mangas',
    manwhas: '📖 Manwhas',
    comics: '🦸 Comics',
    bds: '📗 BD',
    musics: '🎵 Musiques',
  };

  personalTopFiveEntityTypes: TopFiveEntityType[] = [
    'books',
    'movies',
    'series',
    'animes',
    'games',
    'mangas',
    'manwhas',
    'comics',
    'bds',
    'musics',
  ];

  /** Au moins une œuvre est classée dans le top 5 d'une collection. */
  hasEntityTopFive = computed(() => {
    const topFive = this.topFive();
    return TOP_FIVE_ENTITY_TYPES.some((entityType) =>
      (topFive[entityType] ?? []).some((key) => Boolean(key))
    );
  });

  /** Cinq emplacements d'œuvres phares, couvertures résolues quand les collections sont chargées. */
  showcaseSlots = computed<DashboardShowcaseSlotView[]>(() => {
    this.userShowcaseService.cache();
    const userId = this.userId() || DEFAULT_USER_ID;
    const showcase = this.userShowcaseService.getShowcase(userId);
    const lists = this.listsByEntityType();
    return showcase.slots.map((slot) => {
      if (!slot) {
        return { filled: false, title: '', coverUrl: '', entityLabel: '' };
      }
      const entity = findEntityByKey(
        lists[slot.entityType] ?? [],
        slot.entityType,
        slot.key
      );
      const liveCover = (entity as { coverUrl?: unknown } | undefined)?.coverUrl;
      return {
        filled: true,
        title: entity
          ? getEntityDisplayLabel(slot.entityType, entity)
          : slot.title || slot.key,
        coverUrl: typeof liveCover === 'string' && liveCover ? liveCover : slot.coverUrl,
        entityLabel: SHOWCASE_ENTITY_LABELS[slot.entityType] ?? '',
      };
    });
  });

  timeEntitiesStats = computed<StatItem[]>(() => {
    const booksTotalReadingTime =
      this.allBooks().length > 0
        ? (getTotalPagesRead(this.allBooks()) * MINUTES_PER_PAGE) / 60
        : 0;

    const mangasTotalTomes = this.allMangas().reduce(
      (sum, manga) => sum + (manga.nbTomes || 0) * (manga.readTimes || 1),
      0
    );
    const mangasTotalReadingTime = (mangasTotalTomes * 30) / 60; // 30 minutes par tome, converti en heures

    const comicsTotalReadingTime = getEstimatedComicsReadingTime(
      this.allComics()
    ).minutes;

    const bdsTotalReadingTime = getEstimatedBdReadingTime(
      this.allBds()
    ).minutes;

    const manwhasTotalChapters = getTotalManwhasChaptersRead(this.allManwhas());
    const manwhasTotalReadingTime =
      (manwhasTotalChapters * MINUTES_PER_MANWHA_CHAPTER) / 60;

    const totalWatchingTime =
      this.allMovies().reduce(
        (sum, movie) => sum + (movie.length / 60) * movie.timesWatched,
        0
      ) +
      this.allSeries().reduce((sum, serie) => {
        return sum + getSerieWatchedLengthMinutes(serie) / 60;
      }, 0) +
      this.allAnimes().reduce((sum, anime) => {
        return sum + getAnimeWatchedLengthMinutes(anime) / 60;
      }, 0);

    const gamesTotalTime = this.allGames().reduce(
      (sum, game) => sum + getGameTimePlayed(game),
      0
    );

    const musicsTotalTime = this.allMusics().reduce(
      (sum, music) => sum + (music.duration / 3600) * music.timesListened,
      0
    );

    const totalCumulativeTime =
      booksTotalReadingTime +
      mangasTotalReadingTime +
      comicsTotalReadingTime +
      bdsTotalReadingTime +
      manwhasTotalReadingTime +
      totalWatchingTime +
      gamesTotalTime +
      musicsTotalTime;

    return [
      {
        label: 'Temps total passé à lire',
        value: this.formatTime(
          booksTotalReadingTime +
            mangasTotalReadingTime +
            comicsTotalReadingTime +
            bdsTotalReadingTime +
            manwhasTotalReadingTime
        ),
        icon: '📖',
        color: StatItemColor.PRIMARY,
      },
      {
        label: 'Temps total passé en visionnage',
        value: this.formatTime(totalWatchingTime),
        icon: '📺',
        color: StatItemColor.SUCCESS,
      },
      {
        label: 'Temps total passé à jouer',
        value: this.formatTime(gamesTotalTime),
        icon: '🎮',
        color: StatItemColor.SECONDARY,
      },
      {
        label: 'Temps total passé à écouter de la musique',
        value: this.formatTime(musicsTotalTime),
        icon: '🎵',
        color: StatItemColor.WARNING,
      },
      {
        label: 'TEMPS TOTAL CUMULÉ (toutes activités)',
        value: this.formatTime(totalCumulativeTime),
        icon: '⏱️',
        color: StatItemColor.INFO,
      },
    ];
  });

  entitiesStats = computed<StatItem[]>(() => {
    return [
      {
        label: 'Livres lus',
        value: this.allBooks().length.toString(),
        icon: '📖',
        color: StatItemColor.PRIMARY,
      },
      {
        label: 'Mangas lus',
        value: this.allMangas().length.toString(),
        icon: '📚',
        color: StatItemColor.SECONDARY,
      },
      {
        label: 'Comics lus',
        value: this.allComics().length.toString(),
        icon: '🦸',
        color: StatItemColor.SECONDARY,
      },
      {
        label: 'BD lues',
        value: this.allBds().length.toString(),
        icon: '📗',
        color: StatItemColor.SECONDARY,
      },
      {
        label: 'Manwhas lus',
        value: this.allManwhas().length.toString(),
        icon: '📖',
        color: StatItemColor.INFO,
      },
      {
        label: 'Films vus',
        value: this.allMovies().length.toString(),
        icon: '🎬',
        color: StatItemColor.WARNING,
      },
      {
        label: 'Séries vues',
        value: this.allSeries().length.toString(),
        icon: '📺',
        color: StatItemColor.INFO,
      },
      {
        label: 'Animés vus',
        value: this.allAnimes().length.toString(),
        icon: '🎌',
        color: StatItemColor.INFO,
      },
      {
        label: 'Jeux joués',
        value: this.allGames().length.toString(),
        icon: '🎮',
        color: StatItemColor.SUCCESS,
      },
      {
        label: 'Musiques écoutées',
        value: this.allMusics().length.toString(),
        icon: '🎵',
        color: StatItemColor.WARNING,
      },
    ];
  });

  private formatTime(hours: number): string {
    if (hours >= 200) {
      const days = hours / 24;
      return `${days.toFixed(1)}j`;
    }
    return `${hours.toFixed(1)}h`;
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.filledUserId.set(input.value);
  }

  onSubmit(): void {
    const normalized = this.filledUserId().toLowerCase();
    this.authService.setAuthenticatedUserId(normalized);
    this.router.navigate([normalized]);
  }

  onTabChange(
    tab: 'overview' | 'entities' | 'quotes' | 'monthlyActivity' | 'top5' | 'badges'
  ): void {
    this.selectedTab.set(tab);
    if (this.tabNeedsFullCollections(tab)) {
      void this.ensureFullDashboardData();
    }
  }

  private tabNeedsFullCollections(
    tab: 'overview' | 'entities' | 'quotes' | 'monthlyActivity' | 'top5' | 'badges'
  ): boolean {
    // « Statistiques par entité » et « Citations » chargent leurs GET en autonomie.
    return tab === 'monthlyActivity' || tab === 'top5' || tab === 'badges';
  }

  onTop5SubTabChange(tab: 'personal' | 'stats' | string): void {
    this.top5SubView.set(tab === 'stats' ? 'stats' : 'personal');
  }

  openFollowsModal(): void {
    const uid = this.userId();
    if (!uid) return;
    this.dialog.open(FollowsModalComponent, {
      data: { userId: uid } satisfies FollowsModalData,
      width: '420px',
    });
  }

  openFeaturesModal(): void {
    this.dialog.open(FeaturesModalComponent, {
      width: '1024px',
    });
  }

  openProfileBadgeModal(): void {
    const uid = this.authService.getAuthenticatedUserId();
    if (!uid) return;
    this.dialog.open(ProfileBadgeModalComponent, {
      width: '480px',
      maxWidth: '95vw',
      data: { userId: uid } satisfies ProfileBadgeModalData,
    });
  }

  async onShowcaseSlotSelected(index: number): Promise<void> {
    if (!this.isOwnUserDashboard()) return;
    const userId = this.userId();
    if (!userId) return;
    if (!this.hasEntityTopFive()) {
      this.selectedTab.set('top5');
      this.top5SubView.set('personal');
      void this.ensureFullDashboardData();
      return;
    }
    const generation = this.dashboardLoadGeneration;
    this.openingShowcaseSlot.set(index);
    try {
      try {
        await this.ensureFullDashboardData();
      } catch {
        // Ouvre le sélecteur avec les collections déjà en mémoire.
      }
      if (generation !== this.dashboardLoadGeneration) return;
      const candidates = listShowcaseCandidates(
        this.topFive(),
        this.listsByEntityType(),
        SHOWCASE_ENTITY_LABELS
      );
      const showcase = this.userShowcaseService.getShowcase(userId);
      this.dialog.open(UserShowcaseModalComponent, {
        width: '760px',
        maxWidth: '95vw',
        autoFocus: 'first-tabbable',
        data: {
          userId,
          slotIndex: index,
          slots: showcase.slots,
          candidates,
        } satisfies UserShowcaseModalData,
      });
    } finally {
      if (this.openingShowcaseSlot() === index) {
        this.openingShowcaseSlot.set(null);
      }
    }
  }

  private listsByEntityType(): Partial<Record<TopFiveEntityType, Entity[]>> {
    return {
      books: this.allBooks() as Entity[],
      'children-books': this.allChildrenBooks() as Entity[],
      movies: this.allMovies() as Entity[],
      series: this.allSeries() as Entity[],
      animes: this.allAnimes() as Entity[],
      games: this.allGames() as Entity[],
      musics: this.allMusics() as Entity[],
      comics: this.allComics() as Entity[],
      bds: this.allBds() as Entity[],
      mangas: this.allMangas() as Entity[],
      manwhas: this.allManwhas() as Entity[],
    };
  }

  goToOwnDashboard(): void {
    this.impersonateService.clearImpersonation();
    const ownId = this.authService.getAuthenticatedUserId();
    if (ownId) {
      this.router.navigate([`/${ownId.toLowerCase()}/dashboard`]);
    }
  }

  constructor() {
    // Recharger les données à chaque changement d'utilisateur (navigation "voir le profil" ou premier chargement).
    effect(() => {
      const uid = this.userId();
      if (!uid) return;
      if (!isOfflineModeBlockingOtherUsers()) {
        this.topFiveService.loadFromApi(uid);
        this.badgesService.loadFromApi(uid);
        void this.userShowcaseService.loadFromApi(uid);
      }
      if (this.isOwnUserDashboard()) {
        const authId = this.authService.getAuthenticatedUserId();
        if (authId) {
          this.offlineModeService.maybeRefreshCacheOnDashboardVisit(authId);
        }
        if (!isOfflineModeBlockingOtherUsers()) {
          void this.followsService.loadFromApi(uid);
          void this.feedService.loadFromApi(uid);
        }
        if (uid.toLowerCase() === DEFAULT_USER_ID) {
          void this.loadPendingEntityAddRequestsCount(uid);
        } else {
          this.pendingEntityAddRequestsCount.set(0);
        }
      } else {
        this.pendingEntityAddRequestsCount.set(0);
      }
      this.isLoadingDashboardData.set(true);
      this.fullCollectionsLoaded.set(false);
      void this.loadDashboardForUser();
    });

    effect(() => {
      const groups = this.groupedUserBadges();
      const selected = this.selectedBadgeEntity();
      if (groups.length === 0) return;
      if (!groups.some((g) => g.key === selected)) {
        this.selectedBadgeEntity.set(groups[0].key);
      }
    });
  }

  ngOnInit() {
    this.topFiveService.loadFromStorage();
    this.badgesService.loadFromStorage();
    this.profileBadgeService.loadFromStorage();
    this.userShowcaseService.loadFromStorage();
  }

  /**
   * Chargement initial : API overview light (peu de volume).
   * Fallback GET classiques (offline / erreur API).
   */
  private async loadDashboardForUser(): Promise<void> {
    const generation = ++this.dashboardLoadGeneration;
    this.isLoadingDashboardData.set(true);
    this.fullCollectionsLoaded.set(false);
    this.monthlyActivityReady.set(false);
    this.datedCollectionsPromise = null;

    try {
      const userId = this.userId() || DEFAULT_USER_ID;
      const overview = await getDashboardOverview(userId);
      if (generation !== this.dashboardLoadGeneration) {
        return;
      }

      if (overview) {
        this.applyOverviewData(userId, overview);
        if (this.tabNeedsFullCollections(this.selectedTab())) {
          await this.loadAllDashboardCollections();
          if (generation === this.dashboardLoadGeneration) {
            this.fullCollectionsLoaded.set(true);
            void this.loadBaseMoviesCatalog();
          }
        }
      } else {
        await this.loadAllDashboardCollections();
        if (generation === this.dashboardLoadGeneration) {
          this.fullCollectionsLoaded.set(true);
          void this.loadBaseMoviesCatalog();
        }
      }
    } finally {
      if (generation === this.dashboardLoadGeneration) {
        this.isLoadingDashboardData.set(false);
      }
    }
  }

  /** Charge les GET classiques pour activité mensuelle / top5 / badges. */
  private async ensureFullDashboardData(): Promise<void> {
    if (this.fullCollectionsLoaded()) {
      this.monthlyActivityReady.set(true);
      return;
    }
    const generation = this.dashboardLoadGeneration;
    // Pas de loader plein écran : la vue d'ensemble reste affichée pendant le fetch.
    try {
      await this.loadAllDashboardCollections();
      if (generation === this.dashboardLoadGeneration) {
        this.fullCollectionsLoaded.set(true);
        void this.loadBaseMoviesCatalog();
      }
    } catch {
      const pending = this.datedCollectionsPromise;
      void pending?.then(
        () => undefined,
        () => {
          if (this.datedCollectionsPromise === pending) {
            this.datedCollectionsPromise = null;
          }
        }
      );
    }
  }

  private loadBaseMoviesCatalog(): void {
    void getAllBaseMovies().then((movies) =>
      this.baseMoviesCatalog.set(movies)
    );
  }

  private stubListCount<T extends object>(count: number): T[] {
    return Array.from({ length: Math.max(0, count || 0) }, () => ({}) as T);
  }

  /** Les payloads overview sont partiels ; suffisants pour la vue d'ensemble. */
  private asEntityList<T>(items: unknown): T[] {
    return items as T[];
  }

  private applyOverviewData(userId: string, overview: DashboardOverview): void {
    this.moviesList.set({ [userId]: this.asEntityList<Movie>(overview.movies) });
    this.booksList.set({ [userId]: this.asEntityList<Book>(overview.books) });
    this.seriesList.set({ [userId]: this.asEntityList<Serie>(overview.series) });
    this.animesList.set({ [userId]: this.asEntityList<Anime>(overview.animes) });
    this.gamesList.set({ [userId]: this.asEntityList<Game>(overview.games) });
    this.mangasList.set({ [userId]: this.asEntityList<Manga>(overview.mangas) });
    this.manwhasList.set({
      [userId]: this.asEntityList<Manwha>(overview.manwhas),
    });
    this.comicsList.set({ [userId]: this.asEntityList<Comic>(overview.comics) });
    this.bdsList.set({ [userId]: this.asEntityList<Bd>(overview.bds) });
    this.musicsList.set({ [userId]: this.asEntityList<Music>(overview.musics) });
    this.childrenBooksList.set({ [userId]: [] });

    this.watchlistMoviesList.set({
      [userId]: this.stubListCount<Movie>(overview.watchlistMoviesCount),
    });
    this.watchlistSeriesList.set({
      [userId]: this.stubListCount<Serie>(overview.watchlistSeriesCount),
    });
    this.watchlistAnimesList.set({
      [userId]: this.stubListCount<Anime>(overview.watchlistAnimesCount),
    });
    this.readlistBooksList.set({
      [userId]: this.stubListCount<Book>(overview.readlistBooksCount),
    });
    this.readlistMangasList.set({
      [userId]: this.stubListCount<Manga>(overview.readlistMangasCount),
    });
    this.readlistComicsList.set({
      [userId]: this.stubListCount<Comic>(overview.readlistComicsCount),
    });
    this.readlistBdsList.set({
      [userId]: this.stubListCount<Bd>(overview.readlistBdsCount),
    });
    this.readlistManwhasList.set({
      [userId]: this.stubListCount<Manwha>(overview.readlistManwhasCount),
    });
  }

  /**
   * Films, livres, séries, jeux et albums : ce que « Mon activité » affiche.
   * Réutilisée par le chargement complet pour ne pas doubler les requêtes.
   */
  private loadDatedCollections(): Promise<void> {
    if (this.datedCollectionsPromise) {
      return this.datedCollectionsPromise;
    }
    const generation = this.dashboardLoadGeneration;
    const reveal = () => {
      if (generation === this.dashboardLoadGeneration) {
        this.monthlyActivityReady.set(true);
      }
    };
    this.datedCollectionsPromise = Promise.all([
      this.loadMoviesData(),
      this.loadBooksData(),
      this.loadMangasData(),
      this.loadComicsData(),
      this.loadBdsData(),
      this.loadManwhasData(),
      this.loadSeriesData(),
      this.loadAnimesData(),
      this.loadGamesData(),
      this.loadAlbumsData(),
    ]).then(reveal, (error) => {
      reveal();
      throw error;
    });
    return this.datedCollectionsPromise;
  }

  private async loadAllDashboardCollections(): Promise<void> {
    await Promise.all([
      this.loadDatedCollections(),
      this.loadWatchlistMoviesData(),
      this.loadChildrenBooksData(),
      this.loadReadlistBooksData(),
      this.loadReadlistMangasData(),
      this.loadReadlistComicsData(),
      this.loadReadlistBdsData(),
      this.loadReadlistManwhasData(),
      this.loadWatchlistSeriesData(),
      this.loadWatchlistAnimesData(),
      this.loadMusicsData(),
    ]);
  }

  private async loadPendingEntityAddRequestsCount(adminUserId: string): Promise<void> {
    try {
      const requests = await getEntityAddRequests(adminUserId);
      this.pendingEntityAddRequestsCount.set(requests.length);
    } catch {
      this.pendingEntityAddRequestsCount.set(0);
    }
  }

  private async loadMoviesData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const movies = await getAllMovies(userId);
    this.moviesList.set(movies);
  }

  private async loadWatchlistMoviesData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const movies = await getAllWatchlistMovies(userId);
    this.watchlistMoviesList.set(movies);
  }

  private async loadBooksData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const books = await getAllBooks(userId);
    this.booksList.set(books);
  }

  private async loadChildrenBooksData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const childrenBooks = await getAllChildrenBooks(userId);
    this.childrenBooksList.set(childrenBooks);
  }

  private async loadReadlistBooksData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const books = await getAllReadlistBooks(userId);
    this.readlistBooksList.set(books);
  }

  private async loadMangasData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const mangas = await getAllMangas(userId);
    this.mangasList.set(mangas);
  }

  private async loadComicsData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const comics = await getAllComics(userId);
    this.comicsList.set(comics);
  }

  private async loadReadlistComicsData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const comics = await getAllReadlistComics(userId);
    this.readlistComicsList.set(comics);
  }

  private async loadBdsData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const bds = await getAllBds(userId);
    this.bdsList.set(bds);
  }

  private async loadReadlistBdsData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const bds = await getAllReadlistBds(userId);
    this.readlistBdsList.set(bds);
  }

  private async loadReadlistMangasData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const mangas = await getAllReadlistMangas(userId);
    this.readlistMangasList.set(mangas);
  }

  private async loadManwhasData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const manwhas = await getAllManwhas(userId);
    this.manwhasList.set(manwhas);
  }

  private async loadReadlistManwhasData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const manwhas = await getAllReadlistManwhas(userId);
    this.readlistManwhasList.set(manwhas);
  }

  private async loadSeriesData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const series = await getAllSeries(userId);
    this.seriesList.set(series);
  }

  private async loadWatchlistSeriesData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const series = await getAllWatchlistSeries(userId);
    this.watchlistSeriesList.set(series);
  }

  private async loadAnimesData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const animes = await getAllAnimes(userId);
    this.animesList.set(animes);
  }

  private async loadWatchlistAnimesData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const animes = await getAllWatchlistAnimes(userId);
    this.watchlistAnimesList.set(animes);
  }

  private async loadGamesData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const games = await getAllGames(userId);
    this.gamesList.set(games);
  }

  private async loadMusicsData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    const musics = await getAllMusics(userId);
    this.musicsList.set(musics);
  }

  private async loadAlbumsData() {
    const userId = this.userId() || DEFAULT_USER_ID;
    try {
      const albums = await fetchUserAlbumNotes(userId);
      this.albumsList.set({ [userId]: albums });
    } catch {
      this.albumsList.set({ [userId]: [] });
    }
  }

  goToMoviesPage(): void {
    this.router.navigate([`/${this.userId()}/movies`]);
  }

  goToSeriesPage(): void {
    this.router.navigate([`/${this.userId()}/series`]);
  }

  goToBooksPage(): void {
    this.router.navigate([`/${this.userId()}/books`]);
  }

  goToGamesPage(): void {
    this.router.navigate([`/${this.userId()}/games`]);
  }

  resetPwa(): void {
    localStorage.removeItem('pwa-install-dismissed');
    window.location.reload();
  }
}

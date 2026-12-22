import { getApiBaseUrl } from '../../core/config';
import type { FeedResponse } from '../../models/feed-model';

/**
 * Récupère le feed (films, livres, séries, jeux, albums, mangas et manwhas récents des utilisateurs suivis) depuis l'API.
 * Les données sont limitées au dernier mois et à 5 éléments max par catégorie et par utilisateur.
 * Pour les mangas et manwhas, la date retenue est la dernière lecture complète (`allLastReadDate`).
 * Chaque entrée inclut aussi les 5 dernières citations, toutes entités confondues, triées par date.
 * Cas particulier : pour Guillaume, le feed inclut aussi sa propre activité.
 */
export async function getFeedFromApi(
  userId: string
): Promise<FeedResponse> {
  const response = await fetch(
    `${getApiBaseUrl()}/users/${encodeURIComponent(userId)}/feed`
  );
  if (!response.ok) {
    throw new Error('Feed API error');
  }
  const data = await response.json();
  if (!data?.feed || !Array.isArray(data.feed)) {
    return { feed: [] };
  }
  return data as FeedResponse;
}

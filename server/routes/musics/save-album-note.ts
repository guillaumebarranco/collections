const express = require('express');
const {
  normalizeNumber,
  normalizeString,
  saveAlbumNote,
} = require('../../utils/musics/musics-utils');

const router = express.Router();

router.post('/album-note', (req: any, res: any) => {
  try {
    const input = req.body || {};
    const userId = normalizeString(input.userId, 'userId');
    const artist = normalizeString(input.artist, 'artist');
    const album = normalizeString(input.album, 'album');
    const rating = normalizeNumber(input.rating, 'rating');
    const favorite =
      input.favorite === undefined || input.favorite === null
        ? undefined
        : input.favorite === true || input.favorite === 'true'
          ? true
          : input.favorite === false || input.favorite === 'false'
            ? false
            : null;
    const markListened = input.markListened === true;
    const ratingComment =
      input.ratingComment === undefined
        ? undefined
        : normalizeString(input.ratingComment, 'ratingComment');
    if (!userId || !artist || !album) {
      res.status(400).json({ error: 'Missing userId, artist or album' });
      return;
    }
    if (
      rating === undefined &&
      favorite === undefined &&
      !markListened &&
      ratingComment === undefined
    ) {
      res.status(400).json({ error: 'Missing rating, favorite or comment' });
      return;
    }
    if (favorite === null) {
      res.status(400).json({ error: 'Invalid favorite' });
      return;
    }
    if (
      rating !== undefined &&
      (!Number.isFinite(rating) || rating < 0 || rating > 5)
    ) {
      res.status(400).json({ error: 'Invalid rating' });
      return;
    }

    saveAlbumNote(userId, artist, album, {
      ...(rating !== undefined ? { rating } : {}),
      ...(favorite !== undefined ? { favorite } : {}),
      ...(markListened ? { markListened: true } : {}),
      ...(ratingComment !== undefined ? { ratingComment } : {}),
    });
    res.json({
      ok: true,
      artist,
      album,
      rating,
      favorite,
      markListened,
      ratingComment,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Unknown error' });
  }
});

module.exports = router;

export {};

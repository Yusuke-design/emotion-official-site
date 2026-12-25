-- SQLite schema for the EMOTiON music catalog.
-- Search terms are stored separately so each song can have any number of keywords.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS songs (
  id         INTEGER PRIMARY KEY,
  title      TEXT NOT NULL,
  video_id   TEXT NOT NULL UNIQUE,
  url        TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS song_keywords (
  song_id INTEGER NOT NULL,
  keyword TEXT NOT NULL,
  PRIMARY KEY (song_id, keyword),
  FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_song_keywords_keyword
  ON song_keywords(keyword);

CREATE INDEX IF NOT EXISTS idx_songs_title
  ON songs(title);

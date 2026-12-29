CREATE TABLE attempts (
  user_id TEXT NOT NULL,
  event_id TEXT NOT NULL,
  at INTEGER NOT NULL,
  mode TEXT NOT NULL,
  task_id TEXT NOT NULL,
  topic TEXT NOT NULL,
  correct INTEGER NOT NULL,
  detail TEXT NOT NULL,
  PRIMARY KEY (user_id,event_id)
);

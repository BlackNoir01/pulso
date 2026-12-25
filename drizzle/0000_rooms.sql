CREATE TABLE pulso_rooms (code TEXT PRIMARY KEY, data TEXT NOT NULL, rev INTEGER NOT NULL, updated INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX pulso_age ON pulso_rooms(updated);

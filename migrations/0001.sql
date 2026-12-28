CREATE TABLE checklists (
 id TEXT PRIMARY KEY, digest TEXT UNIQUE NOT NULL,
 name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 60),
 statuses TEXT NOT NULL DEFAULT '{}' CHECK(json_valid(statuses)),
 consent_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
);
CREATE TABLE limits (bucket TEXT PRIMARY KEY, expires INTEGER NOT NULL, hits INTEGER NOT NULL);
CREATE INDEX expire_limits ON limits(expires);
CREATE TABLE changes(id INTEGER PRIMARY KEY, version INTEGER NOT NULL);
INSERT INTO changes VALUES(1,0);
CREATE TRIGGER added AFTER INSERT ON checklists BEGIN UPDATE changes SET version=version+1 WHERE id=1; END;
CREATE TRIGGER edited AFTER UPDATE ON checklists BEGIN UPDATE changes SET version=version+1 WHERE id=1; END;
CREATE TRIGGER removed AFTER DELETE ON checklists BEGIN UPDATE changes SET version=version+1 WHERE id=1; END;

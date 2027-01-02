-- Humanity schema v1. Apply once per database. All statements are idempotent.
CREATE TABLE IF NOT EXISTS limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS matches (id TEXT PRIMARY KEY, cid TEXT NOT NULL, version INTEGER NOT NULL, rounds TEXT NOT NULL, owner TEXT NOT NULL, guest TEXT, invite TEXT UNIQUE, gen INTEGER NOT NULL DEFAULT 1, revoked INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL, expires INTEGER NOT NULL, finished INTEGER, UNIQUE(owner, cid), CHECK(guest IS NULL OR guest <> owner));
CREATE INDEX IF NOT EXISTS matches_expires ON matches(expires);
CREATE TABLE IF NOT EXISTS picks (match_id TEXT NOT NULL REFERENCES matches(id) ON DELETE CASCADE, role TEXT NOT NULL CHECK(role IN ('a','b')), choices TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(match_id, role)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS attempts (session TEXT NOT NULL, edition TEXT NOT NULL, test TEXT NOT NULL, id TEXT NOT NULL UNIQUE, rules INTEGER NOT NULL, issue INTEGER NOT NULL DEFAULT 1, issued INTEGER NOT NULL, device TEXT, score REAL, bucket INTEGER, done INTEGER, PRIMARY KEY(session, edition, test)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS attempts_edition ON attempts(edition);
CREATE TABLE IF NOT EXISTS hist (edition TEXT NOT NULL, test TEXT NOT NULL, rules INTEGER NOT NULL, device TEXT NOT NULL, bucket INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(edition, test, rules, device, bucket)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS votes (exp TEXT NOT NULL, session TEXT NOT NULL, opt TEXT NOT NULL, region TEXT, at INTEGER NOT NULL, PRIMARY KEY(exp, session)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS tally (exp TEXT NOT NULL, region TEXT NOT NULL, opt TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(exp, region, opt)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS metrics (day TEXT NOT NULL, name TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(day, name)) WITHOUT ROWID;
-- Counters move in the same transaction as the row they count, so they cannot drift and ignored duplicates never count.
CREATE TRIGGER IF NOT EXISTS vote_in AFTER INSERT ON votes BEGIN INSERT INTO tally VALUES (NEW.exp, '', NEW.opt, 1) ON CONFLICT DO UPDATE SET n = n + 1; INSERT INTO metrics VALUES (strftime('%Y-%m-%d', NEW.at / 1000, 'unixepoch'), 'vote', 1) ON CONFLICT DO UPDATE SET n = n + 1; END;
CREATE TRIGGER IF NOT EXISTS vote_region AFTER UPDATE OF region ON votes WHEN OLD.region IS NULL AND NEW.region IS NOT NULL BEGIN INSERT INTO tally VALUES (NEW.exp, NEW.region, NEW.opt, 1) ON CONFLICT DO UPDATE SET n = n + 1; END;
CREATE TRIGGER IF NOT EXISTS attempt_done AFTER UPDATE OF done ON attempts WHEN OLD.done IS NULL AND NEW.done IS NOT NULL BEGIN INSERT INTO hist VALUES (NEW.edition, NEW.test, NEW.rules, NEW.device, NEW.bucket, 1) ON CONFLICT DO UPDATE SET n = n + 1; INSERT INTO metrics VALUES (NEW.edition, 'ranked', 1) ON CONFLICT DO UPDATE SET n = n + 1; END;
CREATE TRIGGER IF NOT EXISTS match_in AFTER INSERT ON matches BEGIN INSERT INTO metrics VALUES (strftime('%Y-%m-%d', NEW.created / 1000, 'unixepoch'), 'invite_created', 1) ON CONFLICT DO UPDATE SET n = n + 1; END;
CREATE TRIGGER IF NOT EXISTS match_join AFTER UPDATE OF guest ON matches WHEN OLD.guest IS NULL AND NEW.guest IS NOT NULL BEGIN INSERT INTO metrics VALUES (strftime('%Y-%m-%d', 'now'), 'invite_joined', 1) ON CONFLICT DO UPDATE SET n = n + 1; END;
CREATE TRIGGER IF NOT EXISTS match_end AFTER UPDATE OF finished ON matches WHEN OLD.finished IS NULL AND NEW.finished IS NOT NULL BEGIN INSERT INTO metrics VALUES (strftime('%Y-%m-%d', 'now'), 'pair_finished', 1) ON CONFLICT DO UPDATE SET n = n + 1; END;
-- v2, additive: private groups and leagues, weekly points, optional country totals.
CREATE TABLE IF NOT EXISTS groups (id TEXT PRIMARY KEY, cid TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('brain','league')), rounds TEXT NOT NULL, owner TEXT NOT NULL, invite TEXT NOT NULL UNIQUE, closed INTEGER NOT NULL DEFAULT 0, revealed INTEGER, created INTEGER NOT NULL, expires INTEGER NOT NULL, UNIQUE(owner, cid));
CREATE INDEX IF NOT EXISTS groups_expires ON groups(expires);
CREATE TABLE IF NOT EXISTS members (gid TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE, session TEXT NOT NULL, alias INTEGER NOT NULL, choices TEXT, joined INTEGER NOT NULL, done INTEGER, PRIMARY KEY(gid, session), UNIQUE(gid, alias)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS members_session ON members(session);
CREATE TABLE IF NOT EXISTS week (week TEXT NOT NULL, session TEXT NOT NULL, pts INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(week, session)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS week_pts ON week(week, pts);
CREATE TABLE IF NOT EXISTS country (month TEXT NOT NULL, test TEXT NOT NULL, device TEXT NOT NULL, region TEXT NOT NULL, bucket INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(month, test, device, region, bucket)) WITHOUT ROWID;
CREATE TRIGGER IF NOT EXISTS group_in AFTER INSERT ON groups BEGIN INSERT INTO metrics VALUES (strftime('%Y-%m-%d', NEW.created / 1000, 'unixepoch'), NEW.kind || '_group', 1) ON CONFLICT DO UPDATE SET n = n + 1; END;
CREATE TRIGGER IF NOT EXISTS member_in AFTER INSERT ON members BEGIN INSERT INTO metrics VALUES (strftime('%Y-%m-%d', NEW.joined / 1000, 'unixepoch'), 'group_member', 1) ON CONFLICT DO UPDATE SET n = n + 1; END;

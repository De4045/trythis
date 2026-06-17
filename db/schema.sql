-- ============================================================
-- Book My Squad — complete database schema
-- Run this file against a fresh PostgreSQL database to create
-- all tables: psql $DATABASE_URL -f db/schema.sql
-- ============================================================

-- Users
CREATE TABLE IF NOT EXISTS users (
  id               SERIAL PRIMARY KEY,
  name             TEXT NOT NULL,
  email            TEXT NOT NULL UNIQUE,
  password_hash    TEXT NOT NULL,

  email_verified   BOOLEAN NOT NULL DEFAULT FALSE,
  otp              TEXT,
  otp_expiry       TIMESTAMPTZ,

  role             TEXT NOT NULL DEFAULT 'user'
                     CHECK (role IN ('user','vendor','venue','admin')),
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  phone            TEXT,
  city             TEXT,
  bio              TEXT,
  last_login_at    TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- Bookings
CREATE TABLE IF NOT EXISTS bookings (
  id                  SERIAL PRIMARY KEY,
  user_id             INTEGER REFERENCES users(id),
  vendor_name         TEXT NOT NULL,
  vendor_category     TEXT NOT NULL DEFAULT '',
  city                TEXT NOT NULL DEFAULT '',
  package_name        TEXT NOT NULL,
  package_price       INTEGER NOT NULL DEFAULT 0,
  event_date          TEXT NOT NULL,
  event_type          TEXT NOT NULL DEFAULT '',
  guest_count         INTEGER NOT NULL DEFAULT 0,
  consultation_date   TEXT,
  consultation_time   TEXT,
  name                TEXT NOT NULL,
  email               TEXT NOT NULL,
  phone               TEXT NOT NULL,
  message             TEXT,
  advance_paid        BOOLEAN NOT NULL DEFAULT FALSE,
  advance_amount      INTEGER NOT NULL DEFAULT 0,
  status              TEXT NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending','confirmed','advance_paid','completed','cancelled')),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enquiries
CREATE TABLE IF NOT EXISTS enquiries (
  id              SERIAL PRIMARY KEY,
  user_id         INTEGER REFERENCES users(id),
  type            TEXT NOT NULL CHECK (type IN ('vendor','venue','contact','listing')),
  name            TEXT NOT NULL,
  email           TEXT NOT NULL,
  phone           TEXT NOT NULL DEFAULT '',
  business_name   TEXT,
  category        TEXT,
  city            TEXT,
  vendor_name     TEXT,
  message         TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'new'
                    CHECK (status IN ('new','replied','converted')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Blog articles
CREATE TABLE IF NOT EXISTS articles (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  tag         TEXT NOT NULL,
  excerpt     TEXT NOT NULL,
  content     TEXT NOT NULL,
  img         TEXT NOT NULL,
  author      TEXT NOT NULL,
  read_time   TEXT NOT NULL DEFAULT '3 min read',
  published   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

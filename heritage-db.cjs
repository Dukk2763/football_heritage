'use strict';
const fs = require('node:fs');
const path = require('node:path');
const redisCache = require('./redis-cache.cjs');
const publicCache = require('./public-cache.cjs');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS feedback_reports (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL DEFAULT 'general',
  url TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT '',
  sender TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new',
  completed_at BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_feedback_created ON feedback_reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_sender ON feedback_reports(sender);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON feedback_reports(status);

CREATE TABLE IF NOT EXISTS global_kit_photos (
  kit_id TEXT PRIMARY KEY,
  photo_url TEXT NOT NULL,
  collection_type TEXT NOT NULL DEFAULT 'nations',
  request_id TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS photo_approval_requests (
  id TEXT PRIMARY KEY,
  kit_id TEXT NOT NULL,
  kit_title TEXT NOT NULL DEFAULT '',
  collection_type TEXT NOT NULL DEFAULT 'nations',
  photo_url TEXT NOT NULL,
  current_photo TEXT NOT NULL DEFAULT '',
  sender TEXT NOT NULL DEFAULT '',
  guest_code TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  admin_note TEXT NOT NULL DEFAULT '',
  reviewed_at BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_photo_req_status ON photo_approval_requests(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_photo_req_sender ON photo_approval_requests(sender);
CREATE INDEX IF NOT EXISTS idx_photo_req_kit ON photo_approval_requests(kit_id);

CREATE TABLE IF NOT EXISTS community_votes (
  kit_id TEXT NOT NULL,
  user_key TEXT NOT NULL,
  stars SMALLINT NOT NULL DEFAULT 5,
  tier TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (kit_id, user_key)
);

CREATE TABLE IF NOT EXISTS community_ratings (
  id TEXT PRIMARY KEY,
  sum INTEGER NOT NULL DEFAULT 0,
  cnt INTEGER NOT NULL DEFAULT 0,
  tiers JSONB NOT NULL DEFAULT '{}'::jsonb,
  top_tier TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS community_closets (
  id TEXT PRIMARY KEY,
  user_name TEXT NOT NULL DEFAULT 'guest',
  owned JSONB NOT NULL DEFAULT '[]'::jsonb,
  wishlist JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS traffic_daily (
  id TEXT PRIMARY KEY,
  visit_date TEXT NOT NULL,
  view_name TEXT NOT NULL,
  views BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (visit_date, view_name)
);
CREATE INDEX IF NOT EXISTS idx_traffic_date ON traffic_daily(visit_date DESC);

CREATE TABLE IF NOT EXISTS app_logs (
  id BIGSERIAL PRIMARY KEY,
  level TEXT NOT NULL DEFAULT 'info',
  category TEXT NOT NULL DEFAULT 'system',
  action TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  actor TEXT NOT NULL DEFAULT '',
  method TEXT NOT NULL DEFAULT '',
  path TEXT NOT NULL DEFAULT '',
  status INTEGER,
  duration_ms INTEGER,
  ip TEXT NOT NULL DEFAULT '',
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_app_logs_created ON app_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_app_logs_level_cat ON app_logs(level, category, created_at DESC);

CREATE TABLE IF NOT EXISTS nations (
  id TEXT PRIMARY KEY,
  fifa_code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL DEFAULT '',
  flag TEXT NOT NULL DEFAULT '',
  confed TEXT NOT NULL DEFAULT '',
  fifa_rank INTEGER NOT NULL DEFAULT 999,
  federation_code TEXT NOT NULL DEFAULT '',
  federation_name TEXT NOT NULL DEFAULT '',
  federation_crest TEXT NOT NULL DEFAULT '',
  nickname TEXT NOT NULL DEFAULT '',
  honors TEXT NOT NULL DEFAULT '',
  brand_2026 TEXT NOT NULL DEFAULT '',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 999,
  team_info JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_nations_confed ON nations(confed, fifa_rank);

CREATE TABLE IF NOT EXISTS clubs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  ground TEXT NOT NULL DEFAULT '',
  founded TEXT NOT NULL DEFAULT '',
  original_name TEXT NOT NULL DEFAULT '',
  logo TEXT NOT NULL DEFAULT '',
  league_id TEXT NOT NULL DEFAULT '',
  trophies JSONB NOT NULL DEFAULT '[]'::jsonb,
  extra JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_clubs_country ON clubs(country_code);
CREATE INDEX IF NOT EXISTS idx_clubs_name ON clubs(name);

CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  full_name TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  country_vi TEXT NOT NULL DEFAULT '',
  pos TEXT NOT NULL DEFAULT '',
  pos_vi TEXT NOT NULL DEFAULT '',
  era TEXT NOT NULL DEFAULT '',
  shirt_number TEXT NOT NULL DEFAULT '',
  ballon_dor INTEGER NOT NULL DEFAULT 0,
  club_summary TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'legend',
  sort_order INTEGER NOT NULL DEFAULT 9999,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_players_cat ON players(category, sort_order);
CREATE INDEX IF NOT EXISTS idx_players_country ON players(country_code);

CREATE TABLE IF NOT EXISTS club_squads (
  id TEXT PRIMARY KEY,
  club_name TEXT NOT NULL DEFAULT '',
  stadium TEXT NOT NULL DEFAULT '',
  form JSONB NOT NULL DEFAULT '{}'::jsonb,
  players JSONB NOT NULL DEFAULT '[]'::jsonb,
  tournament_players JSONB NOT NULL DEFAULT '[]'::jsonb,
  player_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS national_squads (
  id TEXT PRIMARY KEY,
  fifa_code TEXT NOT NULL,
  year INTEGER NOT NULL DEFAULT 2026,
  kind TEXT NOT NULL DEFAULT 'career',
  source_url TEXT NOT NULL DEFAULT '',
  players JSONB NOT NULL DEFAULT '[]'::jsonb,
  player_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_nat_squads_lookup ON national_squads(kind, fifa_code, year DESC);

CREATE TABLE IF NOT EXISTS nation_h2h_meta (
  id TEXT PRIMARY KEY,
  first_date TEXT NOT NULL DEFAULT '',
  last_date TEXT NOT NULL DEFAULT '',
  total INTEGER NOT NULL DEFAULT 0,
  tournaments JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS nation_h2h_pairs (
  id TEXT PRIMARY KEY,
  team_a TEXT NOT NULL,
  team_b TEXT NOT NULL,
  match_count INTEGER NOT NULL DEFAULT 0,
  last_date TEXT NOT NULL DEFAULT '',
  matches JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_h2h_team_a ON nation_h2h_pairs(team_a);
CREATE INDEX IF NOT EXISTS idx_h2h_team_b ON nation_h2h_pairs(team_b);
CREATE INDEX IF NOT EXISTS idx_h2h_count ON nation_h2h_pairs(match_count DESC);

CREATE TABLE IF NOT EXISTS kits (
  id TEXT PRIMARY KEY,
  country_id TEXT NOT NULL,
  fifa_code TEXT NOT NULL DEFAULT '',
  country_name TEXT NOT NULL DEFAULT '',
  confed TEXT NOT NULL DEFAULT '',
  year INTEGER NOT NULL,
  title TEXT NOT NULL,
  kit_type TEXT NOT NULL DEFAULT 'Sân nhà',
  tournament TEXT NOT NULL DEFAULT '',
  brand_name TEXT NOT NULL DEFAULT '',
  primary_color TEXT NOT NULL DEFAULT '#1E293B',
  secondary_color TEXT NOT NULL DEFAULT '#FFFFFF',
  accent_color TEXT NOT NULL DEFAULT '#F5C451',
  shorts_color TEXT NOT NULL DEFAULT '#0F172A',
  legend_name TEXT NOT NULL DEFAULT '',
  legend_number TEXT NOT NULL DEFAULT '',
  real_photo TEXT NOT NULL DEFAULT '',
  studio_photo TEXT NOT NULL DEFAULT '',
  custom_photo TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active',
  is_champion BOOLEAN NOT NULL DEFAULT FALSE,
  champion_edition_id TEXT NOT NULL DEFAULT '',
  story TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE kits ADD COLUMN IF NOT EXISTS studio_photo TEXT NOT NULL DEFAULT '';
ALTER TABLE kits ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active';
UPDATE kits SET status = 'hidden' WHERE status = 'active' AND data->>'qualityHidden' = 'true' AND custom_photo = '';
CREATE INDEX IF NOT EXISTS idx_kits_country ON kits(country_id, year DESC);
CREATE INDEX IF NOT EXISTS idx_kits_fifa ON kits(fifa_code, year DESC);
CREATE INDEX IF NOT EXISTS idx_kits_confed ON kits(confed, year DESC);
CREATE INDEX IF NOT EXISTS idx_kits_year ON kits(year DESC);
CREATE INDEX IF NOT EXISTS idx_kits_status ON kits(status);

CREATE TABLE IF NOT EXISTS stadiums (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  confed TEXT NOT NULL DEFAULT '',
  opened INTEGER NOT NULL DEFAULT 1900,
  renovated TEXT NOT NULL DEFAULT '',
  capacity_num INTEGER NOT NULL DEFAULT 0,
  capacity TEXT NOT NULL DEFAULT '',
  record_attendance TEXT NOT NULL DEFAULT '',
  home_teams TEXT NOT NULL DEFAULT '',
  pitch_size TEXT NOT NULL DEFAULT '105m × 68m',
  architect TEXT NOT NULL DEFAULT '',
  lat DOUBLE PRECISION,
  lon DOUBLE PRECISION,
  img TEXT NOT NULL DEFAULT '',
  finals JSONB NOT NULL DEFAULT '[]'::jsonb,
  detail TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE stadiums ADD COLUMN IF NOT EXISTS confed TEXT NOT NULL DEFAULT '';
ALTER TABLE stadiums ADD COLUMN IF NOT EXISTS capacity_num INTEGER NOT NULL DEFAULT 0;
ALTER TABLE stadiums ADD COLUMN IF NOT EXISTS record_attendance TEXT NOT NULL DEFAULT '';
ALTER TABLE stadiums ADD COLUMN IF NOT EXISTS architect TEXT NOT NULL DEFAULT '';
ALTER TABLE stadiums ADD COLUMN IF NOT EXISTS lat DOUBLE PRECISION;
ALTER TABLE stadiums ADD COLUMN IF NOT EXISTS lon DOUBLE PRECISION;

CREATE TABLE IF NOT EXISTS match_balls (
  id TEXT PRIMARY KEY,
  year INTEGER NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL DEFAULT 'Adidas',
  tournament TEXT NOT NULL DEFAULT '',
  panels TEXT NOT NULL DEFAULT '',
  weight TEXT NOT NULL DEFAULT '',
  final_match TEXT NOT NULL DEFAULT '',
  img TEXT NOT NULL DEFAULT '',
  story TEXT NOT NULL DEFAULT '',
  detail TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_balls_year ON match_balls(year DESC);

CREATE TABLE IF NOT EXISTS tournaments (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'dom-eu',
  region TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT '',
  logo TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  groups JSONB NOT NULL DEFAULT '[]'::jsonb,
  results JSONB NOT NULL DEFAULT '[]'::jsonb,
  fixtures JSONB NOT NULL DEFAULT '[]'::jsonb,
  synced_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_tournaments_order ON tournaments(sort_order);

CREATE TABLE IF NOT EXISTS sports_snapshots (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL DEFAULT '',
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  synced_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS champions_history (
  id TEXT PRIMARY KEY,
  tournament_id TEXT NOT NULL,
  tournament_name TEXT NOT NULL DEFAULT '',
  is_club BOOLEAN NOT NULL DEFAULT FALSE,
  year INTEGER NOT NULL,
  season TEXT NOT NULL DEFAULT '',
  host TEXT NOT NULL DEFAULT '',
  champ_code TEXT NOT NULL DEFAULT '',
  champ_vi TEXT NOT NULL,
  runner_vi TEXT NOT NULL DEFAULT '',
  score TEXT NOT NULL DEFAULT '',
  title_no INTEGER NOT NULL DEFAULT 1,
  highlight TEXT NOT NULL DEFAULT '',
  kit_id TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  finals_detail JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_champions_tour ON champions_history(tournament_id, year DESC);

CREATE TABLE IF NOT EXISTS awards (
  id TEXT PRIMARY KEY,
  award_type TEXT NOT NULL,
  year INTEGER NOT NULL,
  season TEXT NOT NULL DEFAULT '',
  player_id TEXT NOT NULL DEFAULT '',
  player_name TEXT NOT NULL,
  country_code TEXT NOT NULL DEFAULT '',
  nation TEXT NOT NULL DEFAULT '',
  club TEXT NOT NULL DEFAULT '',
  metric TEXT NOT NULL DEFAULT '',
  runner_up TEXT NOT NULL DEFAULT '',
  third_place TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_awards_type ON awards(award_type, year DESC);

CREATE TABLE IF NOT EXISTS managers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  full_name TEXT NOT NULL DEFAULT '',
  nickname TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  country_vi TEXT NOT NULL DEFAULT '',
  scope TEXT NOT NULL DEFAULT 'club',
  era TEXT NOT NULL DEFAULT '',
  born TEXT NOT NULL DEFAULT '',
  active_years TEXT NOT NULL DEFAULT '',
  trophies INTEGER NOT NULL DEFAULT 0,
  ucl_titles INTEGER NOT NULL DEFAULT 0,
  league_titles INTEGER NOT NULL DEFAULT 0,
  world_cup_titles INTEGER NOT NULL DEFAULT 0,
  continental_nt_titles INTEGER NOT NULL DEFAULT 0,
  matches INTEGER NOT NULL DEFAULT 0,
  win_rate TEXT NOT NULL DEFAULT '',
  formation TEXT NOT NULL DEFAULT '',
  style_tag TEXT NOT NULL DEFAULT '',
  philosophy TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  quote TEXT NOT NULL DEFAULT '',
  major_honors JSONB NOT NULL DEFAULT '[]'::jsonb,
  teams JSONB NOT NULL DEFAULT '[]'::jsonb,
  best_xi JSONB NOT NULL DEFAULT '{}'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 999,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_managers_trophies ON managers(trophies DESC, sort_order ASC);

CREATE TABLE IF NOT EXISTS market_team_values (
  id TEXT PRIMARY KEY,
  entity_type TEXT NOT NULL DEFAULT 'nation',
  rank_no INTEGER NOT NULL DEFAULT 9999,
  code TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  confed_or_league TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  logo TEXT NOT NULL DEFAULT '',
  player_count INTEGER NOT NULL DEFAULT 0,
  total_value_eur BIGINT NOT NULL DEFAULT 0,
  avg_value_eur BIGINT NOT NULL DEFAULT 0,
  top_player_name TEXT NOT NULL DEFAULT '',
  top_player_value_eur BIGINT NOT NULL DEFAULT 0,
  valuation_date TEXT NOT NULL DEFAULT '2026-12-16',
  players JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_mv_team_rank ON market_team_values(entity_type, total_value_eur DESC, rank_no ASC);
CREATE INDEX IF NOT EXISTS idx_mv_team_country ON market_team_values(entity_type, country_code, total_value_eur DESC);

CREATE TABLE IF NOT EXISTS market_player_values (
  id TEXT PRIMARY KEY,
  rank_no INTEGER NOT NULL DEFAULT 99999,
  name TEXT NOT NULL,
  pos TEXT NOT NULL DEFAULT '',
  pos_group TEXT NOT NULL DEFAULT 'MF',
  age INTEGER NOT NULL DEFAULT 25,
  shirt_number TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  country_vi TEXT NOT NULL DEFAULT '',
  club_id TEXT NOT NULL DEFAULT '',
  club_name TEXT NOT NULL DEFAULT '',
  photo TEXT NOT NULL DEFAULT '',
  value_eur BIGINT NOT NULL DEFAULT 0,
  peak_value_eur BIGINT NOT NULL DEFAULT 0,
  history_5y JSONB NOT NULL DEFAULT '[]'::jsonb,
  valuation_date TEXT NOT NULL DEFAULT '2026-12-16',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE market_player_values ADD COLUMN IF NOT EXISTS history_5y JSONB NOT NULL DEFAULT '[]'::jsonb;
CREATE INDEX IF NOT EXISTS idx_mv_player_rank ON market_player_values(value_eur DESC, rank_no ASC);
CREATE INDEX IF NOT EXISTS idx_mv_player_country ON market_player_values(country_code, value_eur DESC);
CREATE INDEX IF NOT EXISTS idx_mv_player_pos ON market_player_values(pos_group, value_eur DESC);
CREATE INDEX IF NOT EXISTS idx_mv_player_club ON market_player_values(club_id, value_eur DESC);

CREATE TABLE IF NOT EXISTS football_superlatives (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL DEFAULT 'player',
  icon TEXT NOT NULL DEFAULT '🏅',
  metric TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  holder TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  team TEXT NOT NULL DEFAULT '',
  era TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  stats JSONB NOT NULL DEFAULT '[]'::jsonb,
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 999,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_superlatives_cat ON football_superlatives(category, sort_order ASC);

CREATE TABLE IF NOT EXISTS football_scandals (
  id TEXT PRIMARY KEY,
  year INTEGER NOT NULL DEFAULT 2000,
  era_label TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'match_fixing',
  severity TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  parties TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  chronicle JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 999,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_scandals_cat ON football_scandals(category, year DESC);

CREATE TABLE IF NOT EXISTS custom_kits (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  creator_name TEXT NOT NULL DEFAULT 'Nhà sưu tầm FH',
  votes INTEGER NOT NULL DEFAULT 1,
  config JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_custom_kits_votes ON custom_kits(votes DESC, created_at DESC);

CREATE TABLE IF NOT EXISTS football_transfers (
  id TEXT PRIMARY KEY,
  rank_no INTEGER NOT NULL DEFAULT 999,
  player TEXT NOT NULL,
  country_code TEXT NOT NULL DEFAULT '',
  country_vi TEXT NOT NULL DEFAULT '',
  pos TEXT NOT NULL DEFAULT 'FW',
  year INTEGER NOT NULL DEFAULT 2020,
  season TEXT NOT NULL DEFAULT '',
  decade TEXT NOT NULL DEFAULT '2020s',
  from_club TEXT NOT NULL DEFAULT '',
  to_club TEXT NOT NULL DEFAULT '',
  fee_m DOUBLE PRECISION NOT NULL DEFAULT 0,
  inflation_2026_m DOUBLE PRECISION NOT NULL DEFAULT 0,
  is_world_record BOOLEAN NOT NULL DEFAULT FALSE,
  stats_at_club TEXT NOT NULL DEFAULT '',
  impact_score DOUBLE PRECISION NOT NULL DEFAULT 5.0,
  verdict TEXT NOT NULL DEFAULT 'mixed',
  headline TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  analysis TEXT NOT NULL DEFAULT '',
  photo TEXT NOT NULL DEFAULT '',
  from_logo TEXT NOT NULL DEFAULT '',
  to_logo TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_transfers_fee ON football_transfers(fee_m DESC, rank_no ASC);

CREATE TABLE IF NOT EXISTS classic_matches (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  competition TEXT NOT NULL DEFAULT '',
  match_date TEXT NOT NULL DEFAULT '',
  year INTEGER NOT NULL DEFAULT 2000,
  category TEXT NOT NULL DEFAULT 'worldcup',
  stadium TEXT NOT NULL DEFAULT '',
  stadium_id TEXT NOT NULL DEFAULT '',
  tactical_style TEXT NOT NULL DEFAULT '',
  home_team JSONB NOT NULL DEFAULT '{}'::jsonb,
  away_team JSONB NOT NULL DEFAULT '{}'::jsonb,
  summary TEXT NOT NULL DEFAULT '',
  tactical_analysis JSONB NOT NULL DEFAULT '[]'::jsonb,
  timeline JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_classic_matches_cat ON classic_matches(category, sort_order ASC);

CREATE TABLE IF NOT EXISTS football_on_this_day (
  id TEXT PRIMARY KEY,
  month_day TEXT NOT NULL,
  year INTEGER NOT NULL DEFAULT 2000,
  category TEXT NOT NULL DEFAULT 'matches',
  country_code TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  match_detail JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE football_on_this_day ADD COLUMN IF NOT EXISTS match_detail JSONB;
ALTER TABLE football_on_this_day ADD COLUMN IF NOT EXISTS club_logo TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_otd_md ON football_on_this_day(month_day, sort_order ASC);

CREATE TABLE IF NOT EXISTS studio_photo_map (
  id TEXT PRIMARY KEY,
  cutout_path TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS kit_sponsors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  aliases JSONB NOT NULL DEFAULT '[]'::jsonb,
  category TEXT NOT NULL DEFAULT 'global',
  country TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  founded INTEGER NOT NULL DEFAULT 1900,
  founder TEXT NOT NULL DEFAULT '',
  hq TEXT NOT NULL DEFAULT '',
  tagline TEXT NOT NULL DEFAULT '',
  accent TEXT NOT NULL DEFAULT '#ffffff',
  origin TEXT NOT NULL DEFAULT '',
  evolution TEXT NOT NULL DEFAULT '',
  iconic TEXT NOT NULL DEFAULT '',
  milestones JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_kit_sponsors_cat ON kit_sponsors(category, sort_order ASC);

CREATE TABLE IF NOT EXISTS defunct_nations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL DEFAULT '',
  code TEXT NOT NULL DEFAULT '',
  years TEXT NOT NULL DEFAULT '',
  confed TEXT NOT NULL DEFAULT '',
  region TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'breakup',
  category_label TEXT NOT NULL DEFAULT '',
  dissolution_date TEXT NOT NULL DEFAULT '',
  dissolution_cause TEXT NOT NULL DEFAULT '',
  crest TEXT NOT NULL DEFAULT '',
  flag_badge TEXT NOT NULL DEFAULT '',
  accent_color TEXT NOT NULL DEFAULT '#D4AF37',
  fifa_successor JSONB NOT NULL DEFAULT '{}'::jsonb,
  stats JSONB NOT NULL DEFAULT '{}'::jsonb,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  legends JSONB NOT NULL DEFAULT '[]'::jsonb,
  kits JSONB NOT NULL DEFAULT '[]'::jsonb,
  successors JSONB NOT NULL DEFAULT '[]'::jsonb,
  story TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_defunct_nations_cat ON defunct_nations(category, sort_order ASC);
`;

let pool = null;
let initPromise = null;

function isConfigured() {
  return Boolean(process.env.FH_DATABASE_URL);
}

function getPool() {
  if (!isConfigured()) return null;
  if (!pool) {
    const { Pool } = require('pg');
    const url = process.env.FH_DATABASE_URL;
    const useSsl = /sslmode=require|neon\.tech|render\.com|supabase\.co|amazonaws\.com/i.test(url);
    pool = new Pool({
      connectionString: url,
      max: 10,
      connectionTimeoutMillis: 12000,
      idleTimeoutMillis: 30000,
      ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {})
    });
    pool.on('error', () => {});
  }
  return pool;
}

async function ensureReady() {
  if (!isConfigured()) return false;
  if (!initPromise) {
    initPromise = (async () => {
      const p = getPool();
      await p.query(SCHEMA);
      return true;
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

async function query(sql, params = []) {
  await ensureReady();
  return getPool().query(sql, params);
}

// ============================================================================
// ADMIN TABLE SPECIFICATIONS (ALL 16 POSTGRESQL TABLES FOR STEP 5 CRUD)
// ============================================================================
const TABLE_SPECS = {
  kits: {
    id: 'kits',
    label: 'Áo đấu lịch sử',
    group: '3. Áo đấu, SVĐ & Bóng',
    cachePrefixes: ['kits:', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'status', 'country_name', 'fifa_code', 'year', 'kit_type', 'brand_name', 'title'],
    searchColumns: ['id', 'status', 'title', 'country_name', 'fifa_code', 'brand_name', 'tournament', 'legend_name'],
    filterColumn: 'status',
    filterOptions: ['active', 'hidden'],
    orderBy: 'year DESC, fifa_code ASC, id ASC',
    fields: [
      { key: 'id', label: 'Mã mẫu áo (ID)', type: 'text', required: true },
      { key: 'status', label: 'Trạng thái hiển thị (active / hidden)', type: 'select', options: ['active', 'hidden'] },
      { key: 'country_id', label: 'Mã quốc gia (country_id, vd: vietnam, fifa-mar)', type: 'text', required: true },
      { key: 'fifa_code', label: 'Mã FIFA (3 ký tự, vd: VIE, ESP)', type: 'text', required: true },
      { key: 'country_name', label: 'Tên đội tuyển', type: 'text', required: true },
      { key: 'confed', label: 'Liên đoàn châu lục', type: 'select', options: ['AFC', 'UEFA', 'CONMEBOL', 'CAF', 'CONCACAF', 'OFC'] },
      { key: 'year', label: 'Năm', type: 'number', required: true },
      { key: 'title', label: 'Tiêu đề áo đấu', type: 'text', required: true },
      { key: 'kit_type', label: 'Loại áo (Sân nhà / Sân khách)', type: 'text' },
      { key: 'brand_name', label: 'Hãng sản xuất (Adidas, Nike, Puma...)', type: 'text' },
      { key: 'tournament', label: 'Giải đấu gắn liền', type: 'text' },
      { key: 'primary_color', label: 'Màu chính (#HEX)', type: 'text' },
      { key: 'secondary_color', label: 'Màu phụ (#HEX)', type: 'text' },
      { key: 'accent_color', label: 'Màu nhấn (#HEX)', type: 'text' },
      { key: 'shorts_color', label: 'Màu quần (#HEX)', type: 'text' },
      { key: 'legend_name', label: 'Tên danh thủ in lưng', type: 'text' },
      { key: 'legend_number', label: 'Số áo danh thủ', type: 'text' },
      { key: 'real_photo', label: 'Đường dẫn ảnh áo thật', type: 'text' },
      { key: 'studio_photo', label: 'Ảnh cắt nền studio (.webp)', type: 'text' },
      { key: 'custom_photo', label: 'Ảnh tùy chỉnh (URL/path)', type: 'text' },
      { key: 'story', label: 'Câu chuyện lịch sử', type: 'textarea' },
      { key: 'data', label: 'Cấu hình SVG & chi tiết mở rộng (JSON)', type: 'json' }
    ]
  },
  nations: {
    id: 'nations',
    label: 'Đội tuyển quốc gia (211)',
    group: '2. ĐTQG, CLB, Cầu thủ & Đội hình',
    cachePrefixes: ['nations:', 'kits:', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'fifa_code', 'name', 'confed', 'fifa_rank', 'brand_2026', 'featured'],
    searchColumns: ['id', 'fifa_code', 'name', 'name_en', 'federation_name', 'nickname'],
    filterColumn: 'confed',
    filterOptions: ['UEFA', 'CONMEBOL', 'AFC', 'CAF', 'CONCACAF', 'OFC'],
    orderBy: 'fifa_rank ASC, fifa_code ASC',
    fields: [
      { key: 'id', label: 'Mã định danh (vd: vietnam, fifa-jpn)', type: 'text', required: true },
      { key: 'fifa_code', label: 'Mã FIFA (3 chữ hoa)', type: 'text', required: true },
      { key: 'name', label: 'Tên tiếng Việt', type: 'text', required: true },
      { key: 'name_en', label: 'Tên tiếng Anh', type: 'text' },
      { key: 'flag', label: 'Quốc kỳ Emoji', type: 'text' },
      { key: 'confed', label: 'Liên đoàn', type: 'select', options: ['AFC', 'UEFA', 'CONMEBOL', 'CAF', 'CONCACAF', 'OFC'] },
      { key: 'fifa_rank', label: 'Thứ hạng FIFA', type: 'number' },
      { key: 'federation_code', label: 'Mã Liên đoàn QG', type: 'text' },
      { key: 'federation_name', label: 'Tên Liên đoàn Bóng đá', type: 'text' },
      { key: 'federation_crest', label: 'Logo Liên đoàn (path)', type: 'text' },
      { key: 'nickname', label: 'Biệt danh', type: 'text' },
      { key: 'brand_2026', label: 'Hãng áo 2026', type: 'text' },
      { key: 'featured', label: 'Đội tuyển tiêu biểu', type: 'boolean' },
      { key: 'honors', label: 'Thành tích nổi bật', type: 'textarea' },
      { key: 'description', label: 'Mô tả tổng quan', type: 'textarea' },
      { key: 'team_info', label: 'Hồ sơ FIFA & Wikipedia (JSON)', type: 'json' }
    ]
  },
  clubs: {
    id: 'clubs',
    label: 'Câu lạc bộ',
    group: '2. ĐTQG, CLB, Cầu thủ & Đội hình',
    cachePrefixes: ['clubs:', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'name', 'country_code', 'city', 'ground', 'founded', 'league_id'],
    searchColumns: ['id', 'name', 'short_name', 'country_code', 'city', 'ground'],
    filterColumn: 'country_code',
    filterOptions: ['ENG', 'ESP', 'ITA', 'GER', 'FRA', 'NED', 'POR', 'VIE', 'BRA', 'ARG'],
    orderBy: 'name ASC',
    fields: [
      { key: 'id', label: 'Mã CLB (ESPN ID hoặc slug, vd: 83, vnm-hanoi)', type: 'text', required: true },
      { key: 'name', label: 'Tên CLB', type: 'text', required: true },
      { key: 'short_name', label: 'Tên viết tắt (3 ký tự)', type: 'text' },
      { key: 'country_code', label: 'Mã quốc gia (ENG, ESP, VIE...)', type: 'text' },
      { key: 'city', label: 'Thành phố / Địa phương', type: 'text' },
      { key: 'ground', label: 'Sân nhà', type: 'text' },
      { key: 'founded', label: 'Năm / Ngày thành lập', type: 'text' },
      { key: 'original_name', label: 'Tên ban đầu', type: 'text' },
      { key: 'logo', label: 'URL Logo CLB', type: 'text' },
      { key: 'league_id', label: 'Mã giải đấu (eng.1, vnm.1...)', type: 'text' },
      { key: 'trophies', label: 'Danh hiệu [["Tên cúp", số lần]] (JSON)', type: 'json' }
    ]
  },
  players: {
    id: 'players',
    label: 'Cầu thủ & Huyền thoại',
    group: '2. ĐTQG, CLB, Cầu thủ & Đội hình',
    cachePrefixes: ['players:', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'name', 'country_code', 'pos', 'era', 'shirt_number', 'ballon_dor', 'category'],
    searchColumns: ['id', 'name', 'full_name', 'country_code', 'country_vi', 'club_summary'],
    filterColumn: 'category',
    filterOptions: ['legend', 'award', 'stats'],
    orderBy: 'sort_order ASC, ballon_dor DESC, name ASC',
    fields: [
      { key: 'id', label: 'Mã cầu thủ (slug, vd: messi)', type: 'text', required: true },
      { key: 'name', label: 'Tên cầu thủ', type: 'text', required: true },
      { key: 'full_name', label: 'Họ tên đầy đủ', type: 'text' },
      { key: 'category', label: 'Phân nhóm', type: 'select', options: ['legend', 'award', 'stats', 'album'] },
      { key: 'country_code', label: 'Mã FIFA ĐTQG', type: 'text' },
      { key: 'country_vi', label: 'Quốc tịch (Tiếng Việt)', type: 'text' },
      { key: 'pos', label: 'Vị trí (GK/DF/MF/FW)', type: 'select', options: ['FW', 'MF', 'DF', 'GK'] },
      { key: 'pos_vi', label: 'Vị trí chi tiết', type: 'text' },
      { key: 'era', label: 'Thời kỳ (vd: 2015-2026)', type: 'text' },
      { key: 'shirt_number', label: 'Số áo biểu tượng', type: 'text' },
      { key: 'ballon_dor', label: 'Số Quả Bóng Vàng', type: 'number' },
      { key: 'club_summary', label: 'Các CLB tiêu biểu', type: 'text' },
      { key: 'data', label: 'Hồ sơ sự nghiệp, danh hiệu & trích dẫn (JSON)', type: 'json' }
    ]
  },
  club_squads: {
    id: 'club_squads',
    label: 'Đội hình CLB',
    group: '2. ĐTQG, CLB, Cầu thủ & Đội hình',
    cachePrefixes: ['squads:club:'],
    publicInvalidate: '/api/db/club-squads',
    listColumns: ['id', 'club_name', 'stadium', 'player_count', 'updated_at'],
    searchColumns: ['id', 'club_name', 'stadium'],
    orderBy: 'player_count DESC, id ASC',
    fields: [
      { key: 'id', label: 'Mã CLB (ESPN ID)', type: 'text', required: true },
      { key: 'club_name', label: 'Tên CLB', type: 'text' },
      { key: 'stadium', label: 'Sân vận động', type: 'text' },
      { key: 'players', label: 'Danh sách cầu thủ CLB (JSON)', type: 'json' },
      { key: 'tournament_players', label: 'Đội hình giải đấu 2026/27 (JSON)', type: 'json' },
      { key: 'form', label: 'Phong độ gần đây (JSON)', type: 'json' }
    ]
  },
  national_squads: {
    id: 'national_squads',
    label: 'Đội hình ĐTQG & Lịch sử',
    group: '2. ĐTQG, CLB, Cầu thủ & Đội hình',
    cachePrefixes: ['squads:national:'],
    publicInvalidate: '/api/historic-team',
    listColumns: ['id', 'fifa_code', 'year', 'kind', 'player_count'],
    searchColumns: ['id', 'fifa_code', 'source_url'],
    filterColumn: 'kind',
    filterOptions: ['career', 'national_2026', 'wc_history'],
    orderBy: 'year DESC, fifa_code ASC',
    fields: [
      { key: 'id', label: 'Mã đội hình (vd: ESP2025, NT2026-VIE)', type: 'text', required: true },
      { key: 'fifa_code', label: 'Mã FIFA ĐTQG', type: 'text', required: true },
      { key: 'year', label: 'Năm', type: 'number', required: true },
      { key: 'kind', label: 'Loại đội hình', type: 'select', options: ['career', 'national_2026', 'wc_history'] },
      { key: 'source_url', label: 'Nguồn tham chiếu (URL)', type: 'text' },
      { key: 'players', label: 'Danh sách cầu thủ (JSON)', type: 'json' }
    ]
  },
  nation_h2h_pairs: {
    id: 'nation_h2h_pairs',
    label: 'Đối đầu quốc gia (H2H)',
    group: '2. ĐTQG, CLB, Cầu thủ & Đội hình',
    cachePrefixes: ['h2h:'],
    publicInvalidate: '/api/db/nation-h2h',
    listColumns: ['id', 'team_a', 'team_b', 'match_count', 'last_date'],
    searchColumns: ['id', 'team_a', 'team_b'],
    orderBy: 'match_count DESC, id ASC',
    fields: [
      { key: 'id', label: 'Cặp đấu (A|B theo thứ tự chữ cái, vd: ARG|BRA)', type: 'text', required: true },
      { key: 'team_a', label: 'Mã đội A', type: 'text', required: true },
      { key: 'team_b', label: 'Mã đội B', type: 'text', required: true },
      { key: 'last_date', label: 'Trận gần nhất (YYYY-MM-DD)', type: 'text' },
      { key: 'matches', label: 'Danh sách trận đối đầu (JSON)', type: 'json' }
    ]
  },
  stadiums: {
    id: 'stadiums',
    label: 'Sân vận động biểu tượng',
    group: '3. Áo đấu, SVĐ & Bóng',
    cachePrefixes: ['heritage:stadiums', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'name', 'city', 'country_code', 'opened', 'capacity'],
    searchColumns: ['id', 'name', 'city', 'country_code', 'home_teams'],
    orderBy: 'sort_order ASC, opened ASC',
    fields: [
      { key: 'id', label: 'Mã sân (vd: std-mydinh)', type: 'text', required: true },
      { key: 'name', label: 'Tên sân vận động', type: 'text', required: true },
      { key: 'city', label: 'Thành phố, Quốc gia', type: 'text' },
      { key: 'country_code', label: 'Mã FIFA', type: 'text' },
      { key: 'opened', label: 'Năm khánh thành', type: 'number' },
      { key: 'renovated', label: 'Cải tạo', type: 'text' },
      { key: 'capacity', label: 'Sức chứa', type: 'text' },
      { key: 'home_teams', label: 'Đội chủ sân', type: 'text' },
      { key: 'pitch_size', label: 'Kích thước mặt sân', type: 'text' },
      { key: 'img', label: 'Ảnh sân (path/URL)', type: 'text' },
      { key: 'finals', label: 'Các trận chung kết lịch sử (JSON mảng chuỗi)', type: 'json' },
      { key: 'detail', label: 'Giới thiệu chi tiết', type: 'textarea' }
    ]
  },
  match_balls: {
    id: 'match_balls',
    label: 'Trái bóng thi đấu',
    group: '3. Áo đấu, SVĐ & Bóng',
    cachePrefixes: ['heritage:balls', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'year', 'name', 'brand', 'tournament'],
    searchColumns: ['id', 'name', 'brand', 'tournament', 'final_match'],
    orderBy: 'year DESC',
    fields: [
      { key: 'id', label: 'Mã trái bóng (vd: ball-2026)', type: 'text', required: true },
      { key: 'year', label: 'Năm', type: 'number', required: true },
      { key: 'name', label: 'Tên trái bóng', type: 'text', required: true },
      { key: 'brand', label: 'Hãng sản xuất', type: 'text' },
      { key: 'tournament', label: 'Giải đấu', type: 'text' },
      { key: 'panels', label: 'Cấu trúc múi & công nghệ', type: 'text' },
      { key: 'weight', label: 'Thông số trọng lượng / chu vi', type: 'text' },
      { key: 'final_match', label: 'Trận chung kết gắn liền', type: 'text' },
      { key: 'img', label: 'Ảnh trái bóng (path/URL)', type: 'text' },
      { key: 'story', label: 'Tóm tắt dấu ấn lịch sử', type: 'textarea' },
      { key: 'detail', label: 'Chi tiết công nghệ & lịch sử', type: 'textarea' }
    ]
  },
  tournaments: {
    id: 'tournaments',
    label: 'Giải đấu, Lịch & BXH (111)',
    group: '4. Lịch đấu, BXH, Lịch sử & Giải thưởng',
    cachePrefixes: ['tournaments:'],
    publicInvalidate: '/api/tournaments',
    listColumns: ['id', 'name', 'short_name', 'category', 'region', 'status'],
    searchColumns: ['id', 'name', 'short_name', 'region'],
    filterColumn: 'category',
    filterOptions: ['dom-eu', 'cup-int', 'dom-cup', 'dom-world', 'nt'],
    orderBy: 'sort_order ASC, id ASC',
    fields: [
      { key: 'id', label: 'Mã giải đấu (vd: eng.1, vnm.1)', type: 'text', required: true },
      { key: 'name', label: 'Tên giải đấu', type: 'text', required: true },
      { key: 'short_name', label: 'Tên ngắn', type: 'text' },
      { key: 'category', label: 'Nhóm giải', type: 'text' },
      { key: 'region', label: 'Khu vực', type: 'text' },
      { key: 'status', label: 'Trạng thái mùa giải', type: 'text' },
      { key: 'logo', label: 'Logo giải (URL)', type: 'text' },
      { key: 'sort_order', label: 'Thứ tự hiển thị', type: 'number' },
      { key: 'groups', label: 'Bảng xếp hạng (JSON)', type: 'json' },
      { key: 'results', label: 'Kết quả gần đây (JSON)', type: 'json' },
      { key: 'fixtures', label: 'Lịch thi đấu sắp tới (JSON)', type: 'json' }
    ]
  },
  sports_snapshots: {
    id: 'sports_snapshots',
    label: 'Dữ liệu thể thao & Tỷ số trực tiếp',
    group: '4. Lịch đấu, BXH, Lịch sử & Giải thưởng',
    cachePrefixes: ['snapshot:'],
    publicInvalidate: '/api/',
    listColumns: ['id', 'label', 'synced_at'],
    searchColumns: ['id', 'label'],
    orderBy: 'id ASC',
    fields: [
      { key: 'id', label: 'Mã snapshot (fifa-rankings, live-scores, stats-leaders...)', type: 'text', required: true },
      { key: 'label', label: 'Mô tả gói dữ liệu', type: 'text', required: true },
      { key: 'payload', label: 'Nội dung dữ liệu (JSON)', type: 'json' }
    ]
  },
  champions_history: {
    id: 'champions_history',
    label: 'Lịch sử vô địch các giải',
    group: '4. Lịch đấu, BXH, Lịch sử & Giải thưởng',
    cachePrefixes: ['champions:', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'tournament_id', 'year', 'champ_vi', 'score', 'runner_vi', 'host'],
    searchColumns: ['id', 'tournament_id', 'tournament_name', 'champ_vi', 'champ_code', 'runner_vi', 'host'],
    filterColumn: 'tournament_id',
    filterOptions: ['worldcup', 'euro', 'copa', 'asian', 'afcon', 'concacaf', 'asean', 'ucl', 'uel', 'uecl', 'acl', 'libertadores', 'fcwc'],
    orderBy: 'year DESC, sort_order ASC',
    fields: [
      { key: 'id', label: 'Mã kỳ giải (vd: wc-2026, ucl-2025)', type: 'text', required: true },
      { key: 'tournament_id', label: 'Mã giải đấu (worldcup, euro, ucl...)', type: 'text', required: true },
      { key: 'tournament_name', label: 'Tên giải đấu', type: 'text' },
      { key: 'is_club', label: 'Giải cấp CLB', type: 'boolean' },
      { key: 'year', label: 'Năm', type: 'number', required: true },
      { key: 'season', label: 'Mùa giải / Nhãn năm', type: 'text' },
      { key: 'host', label: 'Chủ nhà / Sân chung kết', type: 'text' },
      { key: 'champ_code', label: 'Mã quốc gia đội vô địch', type: 'text' },
      { key: 'champ_vi', label: 'Đội vô địch', type: 'text', required: true },
      { key: 'runner_vi', label: 'Á quân', type: 'text' },
      { key: 'score', label: 'Tỷ số chung kết', type: 'text' },
      { key: 'title_no', label: 'Danh hiệu lần thứ', type: 'number' },
      { key: 'kit_id', label: 'Mã áo vô địch liên kết', type: 'text' },
      { key: 'highlight', label: 'Điểm nhấn lịch sử', type: 'textarea' },
      { key: 'finals_detail', label: 'Chi tiết trận chung kết CLB (JSON)', type: 'json' }
    ]
  },
  awards: {
    id: 'awards',
    label: 'Giải thưởng cá nhân',
    group: '4. Lịch đấu, BXH, Lịch sử & Giải thưởng',
    cachePrefixes: ['awards:', 'bootstrap:'],
    publicInvalidate: '/api/db/',
    listColumns: ['id', 'award_type', 'year', 'player_name', 'country_code', 'club', 'metric'],
    searchColumns: ['id', 'player_name', 'player_id', 'country_code', 'nation', 'club', 'note'],
    filterColumn: 'award_type',
    filterOptions: ['ballondor', 'puskas', 'golden_shoe', 'yashin', 'wc_glove', 'golden_boy'],
    orderBy: 'year DESC, award_type ASC',
    fields: [
      { key: 'id', label: 'Mã bản ghi (vd: ballondor-2026)', type: 'text', required: true },
      { key: 'award_type', label: 'Loại giải thưởng', type: 'select', required: true, options: ['ballondor', 'puskas', 'golden_shoe', 'yashin', 'wc_glove', 'golden_boy'] },
      { key: 'year', label: 'Năm trao giải', type: 'number', required: true },
      { key: 'season', label: 'Mùa giải (nếu có, vd: 2025–26)', type: 'text' },
      { key: 'player_id', label: 'Mã hồ sơ cầu thủ (slug)', type: 'text' },
      { key: 'player_name', label: 'Tên cầu thủ đoạt giải', type: 'text', required: true },
      { key: 'country_code', label: 'Mã FIFA', type: 'text' },
      { key: 'nation', label: 'Quốc gia', type: 'text' },
      { key: 'club', label: 'Câu lạc bộ', type: 'text' },
      { key: 'metric', label: 'Thông số (Bàn thắng / Tuổi / Bàn đẹp)', type: 'text' },
      { key: 'runner_up', label: 'Á quân / Quả bóng Bạc', type: 'text' },
      { key: 'third_place', label: 'Hạng ba / Quả bóng Đồng', type: 'text' },
      { key: 'note', label: 'Ghi chú dấu ấn', type: 'textarea' },
      { key: 'data', label: 'Dữ liệu gốc bổ sung (JSON)', type: 'json' }
    ]
  },
  feedback_reports: {
    id: 'feedback_reports',
    label: 'Báo lỗi & Góp ý',
    group: '1. Báo lỗi, Cộng đồng & Lượt xem',
    cachePrefixes: [],
    listColumns: ['id', 'category', 'status', 'message', 'url', 'created_at'],
    searchColumns: ['id', 'category', 'message', 'url', 'source'],
    filterColumn: 'status',
    filterOptions: ['new', 'active', 'done', 'archived'],
    orderBy: 'created_at DESC',
    fields: [
      { key: 'id', label: 'Mã phản hồi', type: 'text', required: true },
      { key: 'category', label: 'Danh mục', type: 'text', required: true },
      { key: 'status', label: 'Trạng thái', type: 'select', options: ['new', 'active', 'done', 'archived'] },
      { key: 'url', label: 'Trang gửi', type: 'text' },
      { key: 'source', label: 'Nguồn tham khảo', type: 'text' },
      { key: 'message', label: 'Nội dung góp ý', type: 'textarea', required: true }
    ]
  },
  community_ratings: {
    id: 'community_ratings',
    label: 'Đánh giá cộng đồng',
    group: '1. Báo lỗi, Cộng đồng & Lượt xem',
    cachePrefixes: ['community:'],
    listColumns: ['id', 'sum', 'cnt', 'top_tier', 'updated_at'],
    searchColumns: ['id', 'top_tier'],
    filterColumn: 'top_tier',
    filterOptions: ['S', 'A', 'B', 'C'],
    orderBy: 'cnt DESC, sum DESC',
    fields: [
      { key: 'id', label: 'Mã mẫu áo (kit_id)', type: 'text', required: true },
      { key: 'sum', label: 'Tổng điểm sao', type: 'number', required: true },
      { key: 'cnt', label: 'Số lượt đánh giá', type: 'number', required: true },
      { key: 'top_tier', label: 'Tier phổ biến (S/A/B/C)', type: 'select', options: ['', 'S', 'A', 'B', 'C'] },
      { key: 'tiers', label: 'Phân bố Tier (JSON)', type: 'json' }
    ]
  },
  community_closets: {
    id: 'community_closets',
    label: 'Tủ áo cộng đồng',
    group: '1. Báo lỗi, Cộng đồng & Lượt xem',
    cachePrefixes: ['community:'],
    listColumns: ['id', 'user_name', 'updated_at'],
    searchColumns: ['id', 'user_name'],
    orderBy: 'updated_at DESC',
    fields: [
      { key: 'id', label: 'Khóa định danh người dùng', type: 'text', required: true },
      { key: 'user_name', label: 'Tên hiển thị', type: 'text', required: true },
      { key: 'owned', label: 'Danh sách áo đã sở hữu (JSON)', type: 'json' },
      { key: 'wishlist', label: 'Danh sách áo muốn mua (JSON)', type: 'json' }
    ]
  },
  traffic_daily: {
    id: 'traffic_daily',
    label: 'Thống kê truy cập',
    group: '1. Báo lỗi, Cộng đồng & Lượt xem',
    cachePrefixes: ['traffic:'],
    listColumns: ['id', 'visit_date', 'view_name', 'views', 'updated_at'],
    searchColumns: ['id', 'visit_date', 'view_name'],
    orderBy: 'visit_date DESC, views DESC',
    fields: [
      { key: 'id', label: 'Khóa (YYYY-MM-DD|view)', type: 'text', required: true },
      { key: 'visit_date', label: 'Ngày (YYYY-MM-DD)', type: 'text', required: true },
      { key: 'view_name', label: 'Trang (gallery, timeline...)', type: 'text', required: true },
      { key: 'views', label: 'Lượt xem', type: 'number', required: true }
    ]
  },
  app_logs: {
    id: 'app_logs',
    label: 'Nhật ký hệ thống (App Logs)',
    group: '1. Báo lỗi, Cộng đồng & Lượt xem',
    cachePrefixes: [],
    listColumns: ['id', 'created_at', 'level', 'category', 'action', 'message', 'actor', 'status', 'duration_ms'],
    searchColumns: ['action', 'message', 'actor', 'path', 'ip'],
    filterColumn: 'level',
    filterOptions: ['info', 'warn', 'error'],
    orderBy: 'id DESC',
    fields: [
      { key: 'level', label: 'Mức độ (info/warn/error)', type: 'text', required: true },
      { key: 'category', label: 'Nhóm (auth/api/http/db/system)', type: 'text', required: true },
      { key: 'action', label: 'Hành động', type: 'text' },
      { key: 'message', label: 'Nội dung log', type: 'textarea' },
      { key: 'actor', label: 'Người thực hiện', type: 'text' },
      { key: 'method', label: 'HTTP Method', type: 'text' },
      { key: 'path', label: 'Đường dẫn', type: 'text' },
      { key: 'status', label: 'HTTP Status', type: 'number' },
      { key: 'duration_ms', label: 'Thời gian (ms)', type: 'number' },
      { key: 'ip', label: 'Địa chỉ IP', type: 'text' },
      { key: 'meta', label: 'Chi tiết (JSON)', type: 'json' }
    ]
  },
  managers: {
    id: 'managers',
    label: 'HLV vĩ đại & Đội hình Best XI (38)',
    group: '2. ĐTQG, CLB, Cầu thủ & Đội hình',
    cachePrefixes: ['managers:', 'bootstrap:'],
    publicInvalidate: '/api/db/managers',
    listColumns: ['id', 'name', 'country_code', 'scope', 'trophies', 'ucl_titles', 'world_cup_titles', 'formation'],
    searchColumns: ['id', 'name', 'full_name', 'nickname', 'country_vi', 'formation', 'style_tag'],
    filterColumn: 'scope',
    filterOptions: ['club', 'national', 'both'],
    orderBy: 'trophies DESC, sort_order ASC',
    fields: [
      { key: 'id', label: 'Mã HLV (slug, vd: alex-ferguson)', type: 'text', required: true },
      { key: 'name', label: 'Tên HLV', type: 'text', required: true },
      { key: 'full_name', label: 'Tên đầy đủ', type: 'text' },
      { key: 'nickname', label: 'Biệt danh', type: 'text' },
      { key: 'country_code', label: 'Mã FIFA', type: 'text' },
      { key: 'country_vi', label: 'Quốc tịch (Tiếng Việt)', type: 'text' },
      { key: 'scope', label: 'Phạm vi cầm quân', type: 'select', options: ['club', 'national', 'both'] },
      { key: 'era', label: 'Thời kỳ', type: 'text' },
      { key: 'born', label: 'Ngày sinh & Nơi sinh', type: 'text' },
      { key: 'active_years', label: 'Giai đoạn huấn luyện', type: 'text' },
      { key: 'trophies', label: 'Tổng danh hiệu chính thức', type: 'number' },
      { key: 'ucl_titles', label: 'Số Cúp C1 / Libertadores', type: 'number' },
      { key: 'league_titles', label: 'Số chức VĐQG', type: 'number' },
      { key: 'world_cup_titles', label: 'Số World Cup', type: 'number' },
      { key: 'continental_nt_titles', label: 'Cúp Châu lục ĐTQG', type: 'number' },
      { key: 'matches', label: 'Số trận cầm quân', type: 'number' },
      { key: 'win_rate', label: 'Tỷ lệ thắng', type: 'text' },
      { key: 'formation', label: 'Sơ đồ chiến thuật', type: 'text' },
      { key: 'style_tag', label: 'Trường phái chiến thuật', type: 'text' },
      { key: 'philosophy', label: 'Triết lý cầm quân', type: 'textarea' },
      { key: 'bio', label: 'Tiểu sử & Di sản', type: 'textarea' },
      { key: 'quote', label: 'Câu nói bất hủ', type: 'textarea' },
      { key: 'major_honors', label: 'Danh hiệu tiêu biểu (JSON mảng chuỗi)', type: 'json' },
      { key: 'teams', label: 'Hành trình CLB & ĐTQG (JSON)', type: 'json' },
      { key: 'best_xi', label: 'Đội hình mạnh nhất sự nghiệp Best XI (JSON)', type: 'json' }
    ]
  },
  market_team_values: {
    id: 'market_team_values',
    label: 'Định giá ĐTQG & CLB (16/12/2026)',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['market_values:'],
    publicInvalidate: '/api/db/market-values',
    listColumns: ['id', 'entity_type', 'rank_no', 'name', 'country_code', 'player_count', 'total_value_eur', 'top_player_name'],
    searchColumns: ['id', 'name', 'code', 'country_code', 'confed_or_league', 'top_player_name'],
    filterColumn: 'entity_type',
    filterOptions: ['nation', 'club'],
    orderBy: 'entity_type DESC, total_value_eur DESC, rank_no ASC',
    fields: [
      { key: 'id', label: 'Mã đội (vd: nt-ESP, club-86)', type: 'text', required: true },
      { key: 'entity_type', label: 'Loại đội', type: 'select', required: true, options: ['nation', 'club'] },
      { key: 'rank_no', label: 'Thứ hạng', type: 'number' },
      { key: 'code', label: 'Mã FIFA / Viết tắt', type: 'text' },
      { key: 'name', label: 'Tên ĐTQG / CLB', type: 'text', required: true },
      { key: 'confed_or_league', label: 'Liên đoàn / Giải đấu', type: 'text' },
      { key: 'country_code', label: 'Mã quốc gia', type: 'text' },
      { key: 'logo', label: 'Đường dẫn Cờ / Logo', type: 'text' },
      { key: 'player_count', label: 'Số cầu thủ', type: 'number' },
      { key: 'total_value_eur', label: 'Tổng giá trị đội hình (€)', type: 'number', required: true },
      { key: 'avg_value_eur', label: 'Giá trị TB / cầu thủ (€)', type: 'number' },
      { key: 'top_player_name', label: 'Cầu thủ đắt giá nhất', type: 'text' },
      { key: 'top_player_value_eur', label: 'Giá trị cầu thủ số 1 (€)', type: 'number' },
      { key: 'valuation_date', label: 'Thời điểm định giá', type: 'text' },
      { key: 'players', label: 'Danh sách cầu thủ & giá trị (JSON)', type: 'json' }
    ]
  },
  market_player_values: {
    id: 'market_player_values',
    label: 'Định giá Cầu thủ (16/12/2026)',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['market_values:'],
    publicInvalidate: '/api/db/market-values',
    listColumns: ['id', 'rank_no', 'name', 'pos', 'age', 'country_code', 'club_name', 'value_eur'],
    searchColumns: ['id', 'name', 'country_code', 'country_vi', 'club_name', 'pos'],
    filterColumn: 'pos_group',
    filterOptions: ['FW', 'MF', 'DF', 'GK'],
    orderBy: 'value_eur DESC, rank_no ASC',
    fields: [
      { key: 'id', label: 'Mã cầu thủ', type: 'text', required: true },
      { key: 'rank_no', label: 'Hạng thế giới', type: 'number' },
      { key: 'name', label: 'Tên cầu thủ', type: 'text', required: true },
      { key: 'pos', label: 'Vị trí chi tiết', type: 'text' },
      { key: 'pos_group', label: 'Tuyến (FW/MF/DF/GK)', type: 'select', options: ['FW', 'MF', 'DF', 'GK'] },
      { key: 'age', label: 'Tuổi (16/12/2026)', type: 'number' },
      { key: 'shirt_number', label: 'Số áo', type: 'text' },
      { key: 'country_code', label: 'Mã FIFA', type: 'text' },
      { key: 'country_vi', label: 'Quốc tịch', type: 'text' },
      { key: 'club_id', label: 'Mã CLB', type: 'text' },
      { key: 'club_name', label: 'Tên CLB', type: 'text' },
      { key: 'photo', label: 'Ảnh chân dung (URL)', type: 'text' },
      { key: 'value_eur', label: 'Giá trị thị trường (€)', type: 'number', required: true },
      { key: 'peak_value_eur', label: 'Giá trị đỉnh cao (€)', type: 'number' },
      { key: 'history_5y', label: 'Biến động giá trị 5 năm 2022–2026 (JSON)', type: 'json' },
      { key: 'valuation_date', label: 'Ngày định giá', type: 'text' }
    ]
  },
  football_superlatives: {
    id: 'football_superlatives',
    label: 'Những cái "Nhất" lịch sử bóng đá',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['superlatives:'],
    publicInvalidate: '/api/db/superlatives',
    listColumns: ['id', 'category', 'metric', 'title', 'holder', 'country_code', 'era'],
    searchColumns: ['id', 'title', 'holder', 'metric', 'team', 'era', 'summary'],
    filterColumn: 'category',
    filterOptions: ['player', 'club_nt', 'match', 'transfer_stadium', 'vietnam_asean'],
    orderBy: 'sort_order ASC, id ASC',
    fields: [
      { key: 'id', label: 'Mã kỷ lục (slug)', type: 'text', required: true },
      { key: 'category', label: 'Nhóm chuyên đề', type: 'select', options: ['player', 'club_nt', 'match', 'transfer_stadium', 'vietnam_asean'] },
      { key: 'icon', label: 'Biểu tượng Emoji', type: 'text' },
      { key: 'metric', label: 'Con số kỷ lục nổi bật', type: 'text', required: true },
      { key: 'title', label: 'Tiêu đề cái "Nhất"', type: 'text', required: true },
      { key: 'holder', label: 'Chủ nhân nắm giữ', type: 'text', required: true },
      { key: 'country_code', label: 'Mã quốc gia', type: 'text' },
      { key: 'team', label: 'Đội bóng / Giải đấu', type: 'text' },
      { key: 'era', label: 'Thời điểm / Giai đoạn', type: 'text' },
      { key: 'summary', label: 'Mô tả tóm tắt', type: 'textarea' },
      { key: 'stats', label: 'Thông số đối chứng (JSON mảng chuỗi)', type: 'json' },
      { key: 'sections', label: 'Các đoạn phân tích chi tiết (JSON)', type: 'json' }
    ]
  },
  football_scandals: {
    id: 'football_scandals',
    label: 'Bê bối & Scandal chấn động lịch sử',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['scandals:'],
    publicInvalidate: '/api/db/scandals',
    listColumns: ['id', 'year', 'category', 'severity', 'title', 'location', 'country_code'],
    searchColumns: ['id', 'title', 'parties', 'location', 'severity', 'summary'],
    filterColumn: 'category',
    filterOptions: ['match_fixing', 'governance', 'controversial_match', 'player_deception'],
    orderBy: 'sort_order ASC, year DESC',
    fields: [
      { key: 'id', label: 'Mã hồ sơ scandal (slug)', type: 'text', required: true },
      { key: 'year', label: 'Năm xảy ra', type: 'number', required: true },
      { key: 'era_label', label: 'Thời điểm chi tiết', type: 'text' },
      { key: 'category', label: 'Nhóm bê bối', type: 'select', options: ['match_fixing', 'governance', 'controversial_match', 'player_deception'] },
      { key: 'severity', label: 'Mức độ / Nhãn tác động', type: 'text' },
      { key: 'country_code', label: 'Mã quốc gia', type: 'text' },
      { key: 'location', label: 'Địa điểm / Giải đấu', type: 'text' },
      { key: 'title', label: 'Tiêu đề hồ sơ bê bối', type: 'text', required: true },
      { key: 'parties', label: 'Các bên liên quan', type: 'text' },
      { key: 'summary', label: 'Tóm tắt sự kiện', type: 'textarea' },
      { key: 'highlights', label: 'Các phán quyết & hệ quả chính (JSON mảng)', type: 'json' },
      { key: 'chronicle', label: 'Toàn văn biên niên sử 4 phần (JSON)', type: 'json' }
    ]
  },
  custom_kits: {
    id: 'custom_kits',
    label: 'Áo đấu tự thiết kế & Bình chọn tuần',
    group: '3. Áo đấu, SVĐ & Bóng',
    cachePrefixes: ['custom_kits:'],
    publicInvalidate: '/api/db/custom-kits',
    listColumns: ['id', 'title', 'creator_name', 'votes'],
    searchColumns: ['id', 'title', 'creator_name'],
    orderBy: 'votes DESC, created_at DESC',
    fields: [
      { key: 'id', label: 'Mã thiết kế', type: 'text', required: true },
      { key: 'title', label: 'Tên mẫu áo thiết kế', type: 'text', required: true },
      { key: 'creator_name', label: 'Tác giả', type: 'text' },
      { key: 'votes', label: 'Số lượt bình chọn', type: 'number' },
      { key: 'config', label: 'Cấu hình thiết kế SVG (JSON)', type: 'json' }
    ]
  },
  football_transfers: {
    id: 'football_transfers',
    label: 'Kỷ lục Chuyển nhượng & Bom tấn/Bom xịt',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['transfers:'],
    publicInvalidate: '/api/db/transfers',
    listColumns: ['id', 'rank_no', 'player', 'from_club', 'to_club', 'year', 'fee_m', 'verdict'],
    searchColumns: ['id', 'player', 'from_club', 'to_club', 'headline', 'summary'],
    filterColumn: 'verdict',
    filterOptions: ['masterpiece', 'hit', 'mixed', 'flop'],
    orderBy: 'fee_m DESC, rank_no ASC',
    fields: [
      { key: 'id', label: 'Mã thương vụ', type: 'text', required: true },
      { key: 'rank_no', label: 'Thứ hạng', type: 'number' },
      { key: 'player', label: 'Tên cầu thủ', type: 'text', required: true },
      { key: 'country_code', label: 'Mã quốc tịch', type: 'text' },
      { key: 'pos', label: 'Vị trí (FW/MF/DF/GK)', type: 'text' },
      { key: 'year', label: 'Năm chuyển nhượng', type: 'number' },
      { key: 'from_club', label: 'CLB bán', type: 'text' },
      { key: 'to_club', label: 'CLB mua', type: 'text' },
      { key: 'fee_m', label: 'Phí gốc (Triệu €)', type: 'number' },
      { key: 'inflation_2026_m', label: 'Quy đổi 2026 (Triệu €)', type: 'number' },
      { key: 'impact_score', label: 'Điểm hiệu quả (1–10)', type: 'number' },
      { key: 'verdict', label: 'Đánh giá', type: 'select', options: ['masterpiece', 'hit', 'mixed', 'flop'] },
      { key: 'stats_at_club', label: 'Thống kê tại CLB mua', type: 'text' },
      { key: 'headline', label: 'Tiêu đề nhấn mạnh', type: 'text' },
      { key: 'summary', label: 'Tóm tắt thương vụ', type: 'textarea' },
      { key: 'analysis', label: 'Phân tích chuyên sâu', type: 'textarea' }
    ]
  },
  classic_matches: {
    id: 'classic_matches',
    label: 'Trận cầu Kinh điển & Sa bàn Chiến thuật',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['classic_matches:'],
    publicInvalidate: '/api/db/classic-matches',
    listColumns: ['id', 'year', 'category', 'title', 'competition', 'stadium'],
    searchColumns: ['id', 'title', 'competition', 'stadium', 'tactical_style', 'summary'],
    filterColumn: 'category',
    filterOptions: ['worldcup', 'ucl', 'vietnam', 'tactics'],
    orderBy: 'sort_order ASC, year DESC',
    fields: [
      { key: 'id', label: 'Mã trận kinh điển', type: 'text', required: true },
      { key: 'title', label: 'Tiêu đề trận đấu', type: 'text', required: true },
      { key: 'competition', label: 'Giải đấu', type: 'text' },
      { key: 'match_date', label: 'Ngày diễn ra', type: 'text' },
      { key: 'year', label: 'Năm', type: 'number' },
      { key: 'category', label: 'Nhóm trận', type: 'select', options: ['worldcup', 'ucl', 'vietnam', 'tactics'] },
      { key: 'stadium', label: 'Sân vận động', type: 'text' },
      { key: 'tactical_style', label: 'Trường phái chiến thuật', type: 'text' },
      { key: 'summary', label: 'Tổng quan trận đấu', type: 'textarea' },
      { key: 'home_team', label: 'Đội hình & HLV Đội nhà (JSON)', type: 'json' },
      { key: 'away_team', label: 'Đội hình & HLV Đội khách (JSON)', type: 'json' },
      { key: 'timeline', label: 'Diễn biến theo phút (JSON)', type: 'json' }
    ]
  },
  football_on_this_day: {
    id: 'football_on_this_day',
    label: 'Ngày Này Năm Xưa (Lịch 366 Ngày)',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['otd:'],
    publicInvalidate: '/api/db/on-this-day',
    listColumns: ['id', 'month_day', 'year', 'category', 'country_code', 'title'],
    searchColumns: ['id', 'month_day', 'title', 'description'],
    filterColumn: 'category',
    filterOptions: ['finals', 'vietnam', 'matches', 'clubs', 'birthdays'],
    orderBy: 'month_day ASC, sort_order ASC',
    fields: [
      { key: 'id', label: 'Mã sự kiện', type: 'text', required: true },
      { key: 'month_day', label: 'Tháng-Ngày (MM-DD)', type: 'text', required: true },
      { key: 'year', label: 'Năm lịch sử', type: 'number' },
      { key: 'category', label: 'Phân loại', type: 'select', options: ['finals', 'vietnam', 'matches', 'clubs', 'birthdays'] },
      { key: 'country_code', label: 'Mã FIFA', type: 'text' },
      { key: 'title', label: 'Tiêu đề sự kiện', type: 'text', required: true },
      { key: 'description', label: 'Mô tả chi tiết', type: 'textarea' },
      { key: 'match_detail', label: 'Chi tiết trận đấu (JSON)', type: 'json' },
      { key: 'club_logo', label: 'Logo CLB (nếu có)', type: 'text' }
    ]
  },
  studio_photo_map: {
    id: 'studio_photo_map',
    label: 'Bản đồ ảnh áo đấu Studio (Cutouts)',
    group: '3. Áo đấu, SVĐ & Bóng',
    cachePrefixes: ['studio_photos:', 'kits:'],
    publicInvalidate: '/api/db/studio-photos',
    listColumns: ['id', 'cutout_path', 'updated_at'],
    searchColumns: ['id', 'cutout_path'],
    orderBy: 'id ASC',
    fields: [
      { key: 'id', label: 'Khóa nguồn ảnh (path gốc hoặc id:<kitId>)', type: 'text', required: true },
      { key: 'cutout_path', label: 'Đường dẫn ảnh cắt nền WebP (?v=...)', type: 'text', required: true }
    ]
  },
  kit_sponsors: {
    id: 'kit_sponsors',
    label: 'Bách khoa Nhà tài trợ & Hãng áo đấu',
    group: '3. Áo đấu, SVĐ & Bóng',
    cachePrefixes: ['kit_sponsors:'],
    publicInvalidate: '/api/db/sponsors',
    listColumns: ['id', 'name', 'category', 'country', 'founded', 'founder'],
    searchColumns: ['id', 'name', 'country', 'founder', 'tagline', 'iconic'],
    filterColumn: 'category',
    filterOptions: ['global', 'europe', 'asia', 'regional', 'vietnam'],
    orderBy: 'sort_order ASC, founded ASC',
    fields: [
      { key: 'id', label: 'Mã hãng (slug, vd: adidas)', type: 'text', required: true },
      { key: 'name', label: 'Tên thương hiệu', type: 'text', required: true },
      { key: 'aliases', label: 'Tên gọi khác (JSON mảng)', type: 'json' },
      { key: 'category', label: 'Phân nhóm', type: 'select', options: ['global', 'europe', 'asia', 'regional', 'vietnam'] },
      { key: 'country', label: 'Quốc gia', type: 'text' },
      { key: 'country_code', label: 'Mã quốc gia', type: 'text' },
      { key: 'founded', label: 'Năm thành lập', type: 'number' },
      { key: 'founder', label: 'Nhà sáng lập', type: 'text' },
      { key: 'hq', label: 'Trụ sở chính', type: 'text' },
      { key: 'tagline', label: 'Khẩu hiệu / Điểm nhấn', type: 'text' },
      { key: 'accent', label: 'Màu nhận diện (#HEX)', type: 'text' },
      { key: 'origin', label: 'Lịch sử ra đời', type: 'textarea' },
      { key: 'evolution', label: 'Quá trình phát triển', type: 'textarea' },
      { key: 'iconic', label: 'Đội bóng & Dấu ấn tiêu biểu', type: 'textarea' },
      { key: 'milestones', label: 'Cột mốc lịch sử (JSON)', type: 'json' }
    ]
  },
  defunct_nations: {
    id: 'defunct_nations',
    label: 'Các ĐTQG Đã Giải Thể Lịch Sử (22)',
    group: '5. Định giá 16/12/2026 & Hồ sơ Lịch sử',
    cachePrefixes: ['defunct_nations:'],
    publicInvalidate: '/api/db/defunct-nations',
    listColumns: ['id', 'code', 'name', 'years', 'category', 'dissolution_date', 'confed'],
    searchColumns: ['id', 'code', 'name', 'name_en', 'region', 'dissolution_cause', 'story'],
    filterColumn: 'category',
    filterOptions: ['breakup', 'reunification', 'regime', 'transition'],
    orderBy: 'sort_order ASC, id ASC',
    fields: [
      { key: 'id', label: 'Mã ĐTQG (slug, vd: ussr, yugoslavia)', type: 'text', required: true },
      { key: 'name', label: 'Tên đội tuyển (Tiếng Việt)', type: 'text', required: true },
      { key: 'name_en', label: 'Tên tiếng Anh', type: 'text' },
      { key: 'code', label: 'Mã FIFA cũ', type: 'text' },
      { key: 'years', label: 'Giai đoạn tồn tại', type: 'text' },
      { key: 'confed', label: 'Liên đoàn châu lục', type: 'text' },
      { key: 'region', label: 'Khu vực', type: 'text' },
      { key: 'category', label: 'Nhóm lịch sử', type: 'select', options: ['breakup', 'reunification', 'regime', 'transition'] },
      { key: 'category_label', label: 'Nhãn phân loại', type: 'text' },
      { key: 'dissolution_date', label: 'Mốc giải thể / chuyển đổi', type: 'text' },
      { key: 'dissolution_cause', label: 'Nguyên nhân giải thể', type: 'textarea' },
      { key: 'crest', label: 'Đường dẫn logo ĐTQG (.webp)', type: 'text' },
      { key: 'flag_badge', label: 'Biểu tượng / Quốc kỳ cũ', type: 'text' },
      { key: 'accent_color', label: 'Màu nhận diện (#HEX)', type: 'text' },
      { key: 'fifa_successor', label: 'Đội kế thừa FIFA (JSON)', type: 'json' },
      { key: 'stats', label: 'Thống kê thành tích (JSON)', type: 'json' },
      { key: 'highlights', label: 'Dấu ấn nổi bật (JSON mảng)', type: 'json' },
      { key: 'legends', label: 'Huyền thoại tiêu biểu (JSON mảng)', type: 'json' },
      { key: 'kits', label: 'Bộ sưu tập áo đấu lịch sử (JSON)', type: 'json' },
      { key: 'successors', label: 'Các quốc gia tách ra / kế thừa (JSON)', type: 'json' },
      { key: 'story', label: 'Bài viết lịch sử chi tiết', type: 'textarea' }
    ]
  }
};

async function invalidateSpecCaches(spec) {
  if (!spec) return;
  if (spec.cachePrefixes?.length) {
    await redisCache.delPrefix(...spec.cachePrefixes);
  }
  if (spec.publicInvalidate) {
    publicCache.invalidate(spec.publicInvalidate);
  }
}

// ============================================================================
// STEP 1 QUERIES: FEEDBACK, COMMUNITY & TRAFFIC
// ============================================================================
async function addFeedback(entry, sender = '') {
  await query(
    `INSERT INTO feedback_reports (id, category, url, message, source, sender, status, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, 'new', $7)
     ON CONFLICT (id) DO NOTHING`,
    [entry.id, entry.category, entry.url, entry.message, entry.source || '', sender || '', entry.createdAt || new Date().toISOString()]
  );
  return entry;
}

async function listFeedbackReports() {
  const { rows } = await query(
    `SELECT id, category, url, message, source, status, completed_at, created_at
     FROM feedback_reports
     ORDER BY created_at DESC
     LIMIT 500`
  );
  return rows.map((r) => ({
    id: r.id,
    category: r.category,
    url: r.url,
    message: r.message,
    source: r.source,
    status: r.status || 'new',
    completedAt: r.completed_at ? Number(r.completed_at) : null,
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at)
  }));
}

async function updateFeedbackStatus(id, status) {
  if (!['new', 'active', 'done', 'archived'].includes(status)) throw new Error('Invalid status');
  const now = Date.now();
  const { rowCount } = await query(
    `UPDATE feedback_reports
     SET status = $2,
         completed_at = CASE
           WHEN $2 = 'done' THEN COALESCE(completed_at, $3)
           WHEN $2 IN ('new', 'active') THEN NULL
           ELSE completed_at
         END
     WHERE id = $1`,
    [id, status, now]
  );
  return rowCount > 0;
}

async function getFeedbackNotifications(sender) {
  if (!sender) return { items: [], pending: false };
  await ensureReady();
  const [fbRes, prRes] = await Promise.all([
    query(
      `SELECT id, category, completed_at, created_at
       FROM feedback_reports
       WHERE sender = $1
       ORDER BY created_at DESC`,
      [sender]
    ),
    query(
      `SELECT id, kit_id, kit_title, collection_type, photo_url, status, admin_note, reviewed_at, created_at
       FROM photo_approval_requests
       WHERE sender = $1
       ORDER BY created_at DESC`,
      [sender]
    )
  ]);
  const fbItems = fbRes.rows
    .filter((r) => r.completed_at)
    .map((r) => ({
      id: r.id,
      kind: 'feedback',
      category: r.category,
      time: Number(r.completed_at),
      createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at)
    }));
  const prItems = prRes.rows
    .filter((r) => (r.status === 'approved' || r.status === 'rejected') && r.reviewed_at)
    .map((r) => ({
      id: r.id,
      kind: 'photo-request',
      decision: r.status,
      kitId: r.kit_id,
      kitTitle: r.kit_title || r.kit_id,
      collectionType: r.collection_type || 'nations',
      photoUrl: r.photo_url,
      adminNote: r.admin_note || '',
      time: Number(r.reviewed_at),
      createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at)
    }));
  const items = [...fbItems, ...prItems].sort((a, b) => b.time - a.time);
  const hasPendingFb = fbRes.rows.length > fbItems.length;
  const hasPendingPr = prRes.rows.some((r) => r.status === 'pending');
  return { items, pending: hasPendingFb || hasPendingPr };
}

async function addPhotoApprovalRequest(entry, sender) {
  await ensureReady();
  await query(
    `INSERT INTO photo_approval_requests
      (id, kit_id, kit_title, collection_type, photo_url, current_photo, sender, guest_code, status, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending', $9)`,
    [
      entry.id,
      entry.kitId,
      entry.kitTitle || '',
      entry.collectionType || 'nations',
      entry.photoUrl,
      entry.currentPhoto || '',
      sender || '',
      entry.guestCode || '',
      entry.createdAt || new Date().toISOString()
    ]
  );
  return entry;
}

async function listPhotoApprovalRequests() {
  await ensureReady();
  const { rows } = await query(
    `SELECT id, kit_id, kit_title, collection_type, photo_url, current_photo, sender, guest_code, status, admin_note, reviewed_at, created_at
     FROM photo_approval_requests
     ORDER BY CASE WHEN status = 'pending' THEN 0 ELSE 1 END, created_at DESC
     LIMIT 300`
  );
  return rows.map((r) => ({
    id: r.id,
    kitId: r.kit_id,
    kitTitle: r.kit_title || r.kit_id,
    collectionType: r.collection_type || 'nations',
    photoUrl: r.photo_url,
    currentPhoto: r.current_photo || '',
    senderShort: (r.sender || '').slice(0, 8),
    guestCode: r.guest_code || '',
    status: r.status || 'pending',
    adminNote: r.admin_note || '',
    reviewedAt: r.reviewed_at ? Number(r.reviewed_at) : null,
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at)
  }));
}

async function getPendingPhotoRequestsForSender(sender) {
  if (!sender) return {};
  await ensureReady();
  const { rows } = await query(
    `SELECT id, kit_id, photo_url, created_at
     FROM photo_approval_requests
     WHERE sender = $1 AND status = 'pending'
     ORDER BY created_at DESC`,
    [sender]
  );
  const out = {};
  for (const r of rows) {
    if (!out[r.kit_id]) {
      out[r.kit_id] = {
        id: r.id,
        photoUrl: r.photo_url,
        createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at)
      };
    }
  }
  return out;
}

async function reviewPhotoApprovalRequest(id, status, adminNote = '') {
  if (!['approved', 'rejected'].includes(status)) throw new Error('Invalid review status');
  await ensureReady();
  const now = Date.now();
  const note = String(adminNote || '').trim().slice(0, 500);
  const { rows } = await query(
    `UPDATE photo_approval_requests
     SET status = $2, admin_note = $3, reviewed_at = $4
     WHERE id = $1
     RETURNING id, kit_id, kit_title, collection_type, photo_url, sender, status, admin_note, reviewed_at, created_at`,
    [id, status, note, now]
  );
  const row = rows[0];
  if (!row) return null;
  if (status === 'approved') {
    await setKitCustomPhoto(row.kit_id, row.photo_url, {
      collectionType: row.collection_type || 'nations',
      requestId: row.id
    });
  }
  return {
    id: row.id,
    kitId: row.kit_id,
    kitTitle: row.kit_title || row.kit_id,
    collectionType: row.collection_type || 'nations',
    photoUrl: row.photo_url,
    status: row.status,
    adminNote: row.admin_note || '',
    reviewedAt: Number(row.reviewed_at),
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at)
  };
}

async function getCommunityState(userKey, userName) {
  const summary = await redisCache.remember('community:ratings_summary', 600, async () => {
    const { rows } = await query(`SELECT id, sum, cnt, tiers, top_tier FROM community_ratings`);
    const map = {};
    for (const r of rows) {
      map[r.id] = { sum: r.sum, cnt: r.cnt, tiers: r.tiers || {}, topTier: r.top_tier || '' };
    }
    return map;
  });
  const [votesRes, closetRes] = await Promise.all([
    userKey ? query(`SELECT kit_id FROM community_votes WHERE user_key = $1`, [userKey]) : { rows: [] },
    userKey ? query(`SELECT owned, wishlist FROM community_closets WHERE id = $1`, [userKey]) : { rows: [] }
  ]);
  const mineSet = new Set(votesRes.rows.map((r) => r.kit_id));
  const ratings = Object.create(null);
  for (const [kitId, item] of Object.entries(summary || {})) {
    ratings[kitId] = { ...item, hasMine: mineSet.has(kitId) };
  }
  const closetRow = closetRes.rows[0];
  const closets = closetRow ? { [userName]: { owned: closetRow.owned || [], wishlist: closetRow.wishlist || [] } } : {};
  return { ratings, closets };
}

async function rateCommunityKit(kitId, userKey, stars, tier) {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const prevRes = await client.query(
      `SELECT stars, tier FROM community_votes WHERE kit_id = $1 AND user_key = $2 FOR UPDATE`,
      [kitId, userKey]
    );
    const prev = prevRes.rows[0];
    await client.query(
      `INSERT INTO community_votes (kit_id, user_key, stars, tier, updated_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (kit_id, user_key)
       DO UPDATE SET stars = EXCLUDED.stars, tier = EXCLUDED.tier, updated_at = NOW()`,
      [kitId, userKey, stars, tier || '']
    );
    const curRes = await client.query(`SELECT sum, cnt, tiers FROM community_ratings WHERE id = $1 FOR UPDATE`, [kitId]);
    let sum = curRes.rows[0]?.sum || 0;
    let cnt = curRes.rows[0]?.cnt || 0;
    const tiers = { ...(curRes.rows[0]?.tiers || {}) };
    if (prev?.stars) {
      sum = Math.max(0, sum - prev.stars);
      cnt = Math.max(0, cnt - 1);
    }
    if (prev?.tier && tiers[prev.tier]) {
      tiers[prev.tier] = Math.max(0, tiers[prev.tier] - 1);
      if (!tiers[prev.tier]) delete tiers[prev.tier];
    }
    if (stars > 0) {
      sum += stars;
      cnt += 1;
    }
    if (tier) tiers[tier] = (tiers[tier] || 0) + 1;
    const topTier = Object.entries(tiers).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
    await client.query(
      `INSERT INTO community_ratings (id, sum, cnt, tiers, top_tier, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, $5, NOW())
       ON CONFLICT (id)
       DO UPDATE SET sum = EXCLUDED.sum, cnt = EXCLUDED.cnt, tiers = EXCLUDED.tiers, top_tier = EXCLUDED.top_tier, updated_at = NOW()`,
      [kitId, sum, cnt, JSON.stringify(tiers), topTier]
    );
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
  await redisCache.delPrefix('community:');
}

async function saveCommunityCloset(userKey, userName, owned, wishlist) {
  await query(
    `INSERT INTO community_closets (id, user_name, owned, wishlist, updated_at)
     VALUES ($1, $2, $3::jsonb, $4::jsonb, NOW())
     ON CONFLICT (id)
     DO UPDATE SET user_name = EXCLUDED.user_name, owned = EXCLUDED.owned, wishlist = EXCLUDED.wishlist, updated_at = NOW()`,
    [userKey, userName, JSON.stringify(owned), JSON.stringify(wishlist)]
  );
  await redisCache.delPrefix('community:');
}

async function recordTrafficVisit(visitDate, viewName, delta = 1) {
  const id = `${visitDate}|${viewName}`;
  await query(
    `INSERT INTO traffic_daily (id, visit_date, view_name, views, updated_at)
     VALUES ($1, $2, $3, $4, NOW())
     ON CONFLICT (visit_date, view_name)
     DO UPDATE SET views = traffic_daily.views + $4, updated_at = NOW()`,
    [id, visitDate, viewName, delta]
  );
  // Keep 90-day retention clean
  await redisCache.del('traffic:summary');
}

async function getTrafficMap() {
  return redisCache.remember('traffic:summary', 600, async () => {
    const { rows } = await query(
      `SELECT visit_date, view_name, views
       FROM traffic_daily
       WHERE visit_date >= TO_CHAR(NOW() - INTERVAL '90 days', 'YYYY-MM-DD')
       ORDER BY visit_date ASC`
    );
    const map = {};
    for (const r of rows) {
      if (!map[r.visit_date]) map[r.visit_date] = {};
      map[r.visit_date][r.view_name] = Number(r.views);
    }
    return map;
  });
}

// ============================================================================
// STEP 2, 3, 4 PAGINATED & REDIS-CACHED QUERIES
// ============================================================================
async function getPaginatedKits({ page = 1, limit = 24, country = '', confed = '', era = '', q = '', ids = '' } = {}) {
  if (ids) {
    const list = ids.split(',').map((s) => s.trim()).filter(Boolean).slice(0, 120);
    if (!list.length) return { total: 0, items: [] };
    const cacheKey = 'kits:ids:' + list.sort().join(',');
    return redisCache.remember(cacheKey, 1800, async () => {
      const { rows } = await query(`SELECT * FROM kits WHERE (status <> 'hidden' OR custom_photo <> '') AND id = ANY($1::text[])`, [list]);
      return { total: rows.length, items: rows.map((r) => formatKitRow(r, false)) };
    });
  }
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(100, parseInt(limit, 10) || 24));
  const offset = (p - 1) * l;
  const key = `kits:page:${p}:${l}:${country}:${confed}:${era}:${q.trim().toLowerCase()}`;
  return redisCache.remember(key, 1800, async () => {
    const conds = ["(status <> 'hidden' OR custom_photo <> '')"];
    const args = [];
    if (country && country !== 'ALL') {
      args.push(country, country.toUpperCase());
      conds.push(`(country_id = $${args.length - 1} OR fifa_code = $${args.length})`);
    }
    if (confed && confed !== 'ALL') {
      args.push(confed.toUpperCase());
      conds.push(`confed = $${args.length}`);
    }
    if (era && era !== 'ALL' && /^\d{4}-\d{4}$/.test(era)) {
      const [y1, y2] = era.split('-').map(Number);
      args.push(y1, y2);
      conds.push(`year BETWEEN $${args.length - 1} AND $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      const idx = args.length;
      conds.push(`(title ILIKE $${idx} OR country_name ILIKE $${idx} OR brand_name ILIKE $${idx} OR fifa_code ILIKE $${idx} OR CAST(year AS TEXT) ILIKE $${idx} OR story ILIKE $${idx})`);
    }
    const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM kits ${where}`, args);
    const dataRes = await query(
      `SELECT * FROM kits ${where} ORDER BY year DESC, fifa_code ASC, id ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return {
      page: p,
      limit: l,
      total: countRes.rows[0]?.total || 0,
      items: dataRes.rows.map((r) => formatKitRow(r, false))
    };
  });
}

function formatKitRow(r, compact = false) {
  const extra = r.data || {};
  const kitStatus = r.status || (extra.qualityHidden ? 'hidden' : 'active');
  const base = {
    ...extra,
    id: r.id,
    status: kitStatus,
    countryId: r.country_id,
    fifaCode: r.fifa_code,
    countryName: r.country_name,
    confed: r.confed,
    year: r.year,
    title: r.title,
    type: r.kit_type,
    tournament: r.tournament,
    brandName: r.brand_name,
    primary: r.primary_color,
    secondary: r.secondary_color,
    accent: r.accent_color,
    shorts: r.shorts_color,
    legendName: r.legend_name,
    legendNumber: r.legend_number,
    realPhoto: r.real_photo,
    studioPhoto: r.studio_photo || undefined,
    customPhoto: r.custom_photo || undefined,
    isChampionKit: r.is_champion || undefined,
    championEditionId: r.champion_edition_id || undefined
  };
  if (kitStatus === 'hidden') base.qualityHidden = true;
  else delete base.qualityHidden;
  if (compact) {
    // Keep concise 140-char snippet in compact catalog; full story loads via /api/db/kits
    base.story = r.story && r.story.length > 145 ? r.story.slice(0, 142) + '…' : (r.story || '');
    base._compact = Boolean(r.story && r.story.length > 145);
  } else {
    base.story = r.story || '';
  }
  return base;
}

async function getKitById(id) {
  return redisCache.remember(`kits:item:${id}`, 3600, async () => {
    const { rows } = await query(`SELECT * FROM kits WHERE (status <> 'hidden' OR custom_photo <> '') AND id = $1`, [id]);
    return rows[0] ? formatKitRow(rows[0], false) : null;
  });
}

async function getCustomPhotosMap() {
  await ensureReady();
  return redisCache.remember('kits:custom_photos', 3600, async () => {
    const [kitsRes, globalRes] = await Promise.all([
      query(`SELECT id, custom_photo FROM kits WHERE custom_photo <> ''`),
      query(`SELECT kit_id, photo_url FROM global_kit_photos WHERE photo_url <> ''`)
    ]);
    const out = {};
    for (const r of kitsRes.rows) out[r.id] = r.custom_photo;
    for (const r of globalRes.rows) out[r.kit_id] = r.photo_url;
    return out;
  });
}

async function setKitCustomPhoto(kitId, photoUrl, meta = {}) {
  await ensureReady();
  const cleanUrl = String(photoUrl || '').trim();
  await query(
    `UPDATE kits SET custom_photo = $2, status = CASE WHEN $2 <> '' THEN 'active' ELSE status END, updated_at = NOW() WHERE id = $1`,
    [kitId, cleanUrl]
  );
  if (cleanUrl) {
    await query(
      `INSERT INTO global_kit_photos (kit_id, photo_url, collection_type, request_id, updated_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (kit_id) DO UPDATE SET
         photo_url = EXCLUDED.photo_url,
         collection_type = EXCLUDED.collection_type,
         request_id = EXCLUDED.request_id,
         updated_at = NOW()`,
      [kitId, cleanUrl, meta.collectionType || (String(kitId).startsWith('club-') ? 'clubs' : 'nations'), meta.requestId || '']
    );
  } else {
    await query(`DELETE FROM global_kit_photos WHERE kit_id = $1`, [kitId]);
  }
  await redisCache.delPrefix('kits:', 'bootstrap:');
  publicCache.invalidate('/api/db/');
}

async function getPaginatedNations({ page = 1, limit = 50, confed = '', q = '' } = {}) {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(250, parseInt(limit, 10) || 50));
  const offset = (p - 1) * l;
  const key = `nations:page:${p}:${l}:${confed}:${q.trim().toLowerCase()}`;
  return redisCache.remember(key, 3600, async () => {
    const conds = [];
    const args = [];
    if (confed && confed !== 'ALL') {
      args.push(confed.toUpperCase());
      conds.push(`confed = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      const i = args.length;
      conds.push(`(name ILIKE $${i} OR name_en ILIKE $${i} OR fifa_code ILIKE $${i} OR federation_name ILIKE $${i})`);
    }
    const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM nations ${where}`, args);
    const { rows } = await query(
      `SELECT id, fifa_code, name, name_en, flag, confed, fifa_rank, federation_code, federation_name, federation_crest, nickname, honors, brand_2026, featured, description
       FROM nations ${where} ORDER BY fifa_rank ASC, fifa_code ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return { page: p, limit: l, total: countRes.rows[0]?.total || 0, items: rows };
  });
}

async function getClubAtlasByCountry(code) {
  const c = String(code || '').toUpperCase().trim();
  if (!/^[A-Z]{3}$/.test(c)) return null;
  const key = `clubs:atlas:v2:${c}`;
  return redisCache.remember(key, 3600, async () => {
    const atlasPath = path.join(__dirname, 'assets', 'data', 'club-atlas', `${c}.json`);
    if (!fs.existsSync(atlasPath)) return null;
    const base = JSON.parse(fs.readFileSync(atlasPath, 'utf8'));
    const normAtlasLogo = (u) => {
      if (!u || typeof u !== 'string') return u;
      return u
        .replace(/^assets\/club-crests\//, 'assets/clubs/crests/')
        .replace(/^assets\/club-logos\//, 'assets/clubs/logos/')
        .replace(/^assets\/clubs\/([^/]+)\.png$/i, 'assets/clubs/badges/$1.webp');
    };
    try {
      const { rows } = await query(`SELECT * FROM clubs WHERE country_code = $1`, [c]);
      if (rows.length) {
        const dbById = new Map(rows.map((r) => [String(r.id), r]));
        for (const lg of base.leagues || []) {
          for (const t of lg.teams || []) {
            const dbRow = dbById.get(String(t.teamId));
            if (!dbRow) continue;
            if (dbRow.name) t.name = dbRow.name;
            if (dbRow.logo) t.logo = normAtlasLogo(dbRow.logo);
            if (dbRow.ground) t.ground = dbRow.ground;
            if (dbRow.founded) t.founded = dbRow.founded;
            if (Array.isArray(dbRow.extra?.ll) && dbRow.extra.ll.length === 2) t.ll = dbRow.extra.ll;
            if (dbRow.extra?.region) t.region = dbRow.extra.region;
            if (dbRow.city && (!t.city || !dbRow.city.endsWith('· ' + t.region))) t.city = dbRow.city;
            if (Array.isArray(dbRow.trophies) && dbRow.trophies.length) t.trophies = dbRow.trophies;
            if (dbRow.extra?.season && Number(dbRow.extra.season.played) >= 1) t.season = dbRow.extra.season;
          }
        }
      }
    } catch {}
    return base;
  });
}

async function getPaginatedClubs({ page = 1, limit = 50, country = '', q = '' } = {}) {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(250, parseInt(limit, 10) || 50));
  const offset = (p - 1) * l;
  const key = `clubs:page:${p}:${l}:${country}:${q.trim().toLowerCase()}`;
  return redisCache.remember(key, 3600, async () => {
    const conds = [];
    const args = [];
    if (country && country !== 'ALL') {
      args.push(country.toUpperCase());
      conds.push(`country_code = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      const i = args.length;
      conds.push(`(name ILIKE $${i} OR city ILIKE $${i} OR ground ILIKE $${i} OR id ILIKE $${i})`);
    }
    const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM clubs ${where}`, args);
    const { rows } = await query(
      `SELECT * FROM clubs ${where} ORDER BY name ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return { page: p, limit: l, total: countRes.rows[0]?.total || 0, items: rows };
  });
}

async function getPaginatedPlayers({ page = 1, limit = 24, category = '', pos = '', country = '', q = '' } = {}) {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(200, parseInt(limit, 10) || 24));
  const offset = (p - 1) * l;
  const key = `players:page:${p}:${l}:${category}:${pos}:${country}:${q.trim().toLowerCase()}`;
  return redisCache.remember(key, 3600, async () => {
    const conds = [];
    const args = [];
    if (category && category !== 'ALL') {
      args.push(category);
      conds.push(`category = $${args.length}`);
    }
    if (pos && pos !== 'ALL') {
      args.push(pos.toUpperCase());
      conds.push(`pos = $${args.length}`);
    }
    if (country && country !== 'ALL') {
      args.push(country.toUpperCase());
      conds.push(`country_code = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      const i = args.length;
      conds.push(`(name ILIKE $${i} OR full_name ILIKE $${i} OR country_vi ILIKE $${i} OR club_summary ILIKE $${i})`);
    }
    const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM players ${where}`, args);
    const { rows } = await query(
      `SELECT * FROM players ${where} ORDER BY sort_order ASC, ballon_dor DESC, name ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return {
      page: p,
      limit: l,
      total: countRes.rows[0]?.total || 0,
      items: rows.map((r) => ({ ...r.data, id: r.id, name: r.name, fullName: r.full_name, countryCode: r.country_code, countryVi: r.country_vi, pos: r.pos, posVi: r.pos_vi, era: r.era, shirtNumber: r.shirt_number, ballonDor: r.ballon_dor, _category: r.category }))
    };
  });
}

async function getClubSquads({ ids = '', page = 1, limit = 25, q = '' } = {}) {
  if (ids) {
    const list = ids.split(',').map((s) => s.trim().replace(/^c/, '')).filter(Boolean).slice(0, 80);
    if (!list.length) return { clubs: {} };
    const cacheKey = 'squads:club:batch:' + list.sort().join(',');
    return redisCache.remember(cacheKey, 3600, async () => {
      const { rows } = await query(`SELECT id, club_name, stadium, form, players, tournament_players FROM club_squads WHERE id = ANY($1::text[])`, [list]);
      const clubs = {};
      for (const r of rows) {
        clubs[r.id] = { clubName: r.club_name, stadium: r.stadium, form: r.form, players: r.players, tournamentPlayers: r.tournament_players };
      }
      return { clubs };
    });
  }
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(100, parseInt(limit, 10) || 25));
  const offset = (p - 1) * l;
  const key = `squads:club:page:${p}:${l}:${q.trim().toLowerCase()}`;
  return redisCache.remember(key, 3600, async () => {
    const args = [];
    let where = '';
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      where = `WHERE id ILIKE $1 OR club_name ILIKE $1 OR stadium ILIKE $1`;
    }
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM club_squads ${where}`, args);
    const { rows } = await query(
      `SELECT id, club_name, stadium, player_count, players FROM club_squads ${where} ORDER BY player_count DESC, id ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return { page: p, limit: l, total: countRes.rows[0]?.total || 0, items: rows };
  });
}

async function getNationalSquads({ code = '', codes = '', year = 0, kind = 'career', page = 1, limit = 25 } = {}) {
  if (code && year) {
    const id = kind === 'career' ? `${code.toUpperCase()}${year}` : `${kind}-${code.toUpperCase()}-${year}`;
    return redisCache.remember(`squads:national:one:${id}`, 3600, async () => {
      const { rows } = await query(
        `SELECT id, fifa_code, year, source_url, players FROM national_squads WHERE fifa_code = $1 AND year = $2 AND kind = $3 LIMIT 1`,
        [code.toUpperCase(), Number(year), kind]
      );
      if (!rows[0]) return null;
      return { url: rows[0].source_url, players: rows[0].players };
    });
  }
  if (codes || code) {
    const list = (codes || code).split(',').map((s) => s.trim().toUpperCase()).filter(Boolean).slice(0, 24);
    const cacheKey = `squads:national:codes:${kind}:${list.sort().join(',')}`;
    return redisCache.remember(cacheKey, 3600, async () => {
      const { rows } = await query(
        `SELECT id, source_url, players FROM national_squads WHERE kind = $1 AND fifa_code = ANY($2::text[]) ORDER BY year DESC`,
        [kind, list]
      );
      const map = {};
      for (const r of rows) map[r.id] = { url: r.source_url, players: r.players };
      return { squads: map };
    });
  }
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(100, parseInt(limit, 10) || 25));
  const offset = (p - 1) * l;
  return redisCache.remember(`squads:national:page:${kind}:${p}:${l}`, 3600, async () => {
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM national_squads WHERE kind = $1`, [kind]);
    const { rows } = await query(
      `SELECT id, fifa_code, year, kind, player_count, players FROM national_squads WHERE kind = $1 ORDER BY year DESC, fifa_code ASC LIMIT $2 OFFSET $3`,
      [kind, l, offset]
    );
    return { page: p, limit: l, total: countRes.rows[0]?.total || 0, items: rows };
  });
}

async function getNationH2H({ pair = '', team = '', page = 1, limit = 25 } = {}) {
  const meta = await redisCache.remember('h2h:meta', 3600, async () => {
    const { rows } = await query(`SELECT first_date, last_date, total, tournaments FROM nation_h2h_meta WHERE id = 'meta'`);
    return rows[0] || { first_date: '1872-11-30', last_date: '2026-11-17', total: 0, tournaments: [] };
  });
  if (pair) {
    const parts = pair.toUpperCase().split('|').map((s) => s.trim()).filter(Boolean).sort();
    if (parts.length !== 2) return { meta, pair: '', matches: [] };
    const key = parts.join('|');
    const matches = await redisCache.remember(`h2h:pair:${key}`, 3600, async () => {
      const { rows } = await query(`SELECT matches FROM nation_h2h_pairs WHERE id = $1`, [key]);
      return rows[0]?.matches || [];
    });
    return {
      first: meta.first_date,
      last: meta.last_date,
      total: meta.total,
      tournaments: meta.tournaments,
      pair: key,
      matches
    };
  }
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(100, parseInt(limit, 10) || 25));
  const offset = (p - 1) * l;
  const code = team.trim().toUpperCase();
  const cacheKey = `h2h:page:${code}:${p}:${l}`;
  return redisCache.remember(cacheKey, 3600, async () => {
    const args = code ? [code] : [];
    const where = code ? `WHERE team_a = $1 OR team_b = $1` : '';
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM nation_h2h_pairs ${where}`, args);
    const { rows } = await query(
      `SELECT id, team_a, team_b, match_count, last_date FROM nation_h2h_pairs ${where} ORDER BY match_count DESC, id ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return {
      first: meta.first_date,
      last: meta.last_date,
      totalMatches: meta.total,
      page: p,
      limit: l,
      total: countRes.rows[0]?.total || 0,
      items: rows
    };
  });
}

function formatStadiumRow(r) {
  return {
    id: r.id,
    name: r.name,
    city: r.city,
    code: r.country_code,
    confed: r.confed || '',
    opened: r.opened,
    renovated: r.renovated,
    capacityNum: r.capacity_num || 0,
    capacity: r.capacity,
    recordAttendance: r.record_attendance || '',
    homeTeams: r.home_teams,
    pitchSize: r.pitch_size,
    architect: r.architect || '',
    lat: r.lat !== null && r.lat !== undefined ? Number(r.lat) : undefined,
    lon: r.lon !== null && r.lon !== undefined ? Number(r.lon) : undefined,
    img: r.img,
    finals: r.finals || [],
    detail: r.detail
  };
}

function formatBallRow(r) {
  return {
    id: r.id,
    year: r.year,
    name: r.name,
    brand: r.brand,
    tour: r.tournament,
    panels: r.panels,
    weight: r.weight,
    finalMatch: r.final_match,
    img: r.img,
    story: r.story,
    detail: r.detail
  };
}

async function getStadiums() {
  return redisCache.remember('heritage:stadiums', 3600, async () => {
    const { rows } = await query(`SELECT * FROM stadiums ORDER BY sort_order ASC, opened ASC`);
    return rows.map(formatStadiumRow);
  });
}

async function getMatchBalls() {
  return redisCache.remember('heritage:balls', 3600, async () => {
    const { rows } = await query(`SELECT * FROM match_balls ORDER BY year DESC`);
    return rows.map(formatBallRow);
  });
}

async function getAwards({ type = '', page = 1, limit = 100, q = '' } = {}) {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(300, parseInt(limit, 10) || 100));
  const offset = (p - 1) * l;
  const key = `awards:list:${type}:${p}:${l}:${q.trim().toLowerCase()}`;
  return redisCache.remember(key, 3600, async () => {
    const conds = [];
    const args = [];
    if (type && type !== 'ALL') {
      args.push(type);
      conds.push(`award_type = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      const i = args.length;
      conds.push(`(player_name ILIKE $${i} OR club ILIKE $${i} OR nation ILIKE $${i} OR note ILIKE $${i})`);
    }
    const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM awards ${where}`, args);
    const { rows } = await query(
      `SELECT * FROM awards ${where} ORDER BY year DESC, sort_order ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return { page: p, limit: l, total: countRes.rows[0]?.total || 0, items: rows };
  });
}

async function getChampions({ tour = '', scope = '', page = 1, limit = 100, q = '' } = {}) {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, Math.min(2000, parseInt(limit, 10) || 100));
  const offset = (p - 1) * l;
  const key = `champions:list:${tour}:${scope}:${p}:${l}:${q.trim().toLowerCase()}`;
  return redisCache.remember(key, 3600, async () => {
    const conds = [];
    const args = [];
    if (tour && tour !== 'ALL') {
      args.push(tour);
      conds.push(`tournament_id = $${args.length}`);
    }
    if (scope === 'club') conds.push(`is_club = TRUE`);
    else if (scope === 'national') conds.push(`is_club = FALSE`);
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      const i = args.length;
      conds.push(`(champ_vi ILIKE $${i} OR runner_vi ILIKE $${i} OR host ILIKE $${i} OR CAST(year AS TEXT) ILIKE $${i})`);
    }
    const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
    const countRes = await query(`SELECT COUNT(*)::int AS total FROM champions_history ${where}`, args);
    const { rows } = await query(
      `SELECT * FROM champions_history ${where} ORDER BY year DESC, sort_order ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, l, offset]
    );
    return { page: p, limit: l, total: countRes.rows[0]?.total || 0, items: rows };
  });
}

async function getTournamentsSnapshot({ page = 0, limit = 30, category = '', q = '' } = {}) {
  if (page > 0 || category || q) {
    const p = Math.max(1, parseInt(page, 10) || 1);
    const l = Math.max(1, Math.min(120, parseInt(limit, 10) || 30));
    const offset = (p - 1) * l;
    const key = `tournaments:page:${p}:${l}:${category}:${q.trim().toLowerCase()}`;
    return redisCache.remember(key, 900, async () => {
      const conds = [];
      const args = [];
      if (category && category !== 'ALL') {
        args.push(category);
        conds.push(`category = $${args.length}`);
      }
      if (q && q.trim()) {
        args.push(`%${q.trim()}%`);
        const i = args.length;
        conds.push(`(name ILIKE $${i} OR short_name ILIKE $${i} OR region ILIKE $${i})`);
      }
      const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
      const countRes = await query(`SELECT COUNT(*)::int AS total FROM tournaments ${where}`, args);
      const { rows } = await query(
        `SELECT * FROM tournaments ${where} ORDER BY sort_order ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
        [...args, l, offset]
      );
      return {
        page: p,
        limit: l,
        total: countRes.rows[0]?.total || 0,
        items: rows.map(formatTournamentRow)
      };
    });
  }
  return redisCache.remember('tournaments:snapshot', 900, async () => {
    const [{ rows }, extraRes] = await Promise.all([
      query(`SELECT * FROM tournaments ORDER BY sort_order ASC`),
      query(`SELECT payload FROM sports_snapshots WHERE id = 'tournaments-extra-standings'`).catch(() => ({ rows: [] }))
    ]);
    if (!rows.length) return null;
    const latest = rows.reduce((acc, r) => (r.synced_at > acc ? r.synced_at : acc), rows[0].synced_at);
    const out = {
      syncedAt: latest instanceof Date ? latest.toISOString() : String(latest),
      totalLeagues: rows.length,
      leagues: rows.map(formatTournamentRow)
    };
    if (extraRes.rows[0]?.payload) out.extraStandings = extraRes.rows[0].payload;
    return out;
  });
}

function formatTournamentRow(r) {
  return {
    id: r.id,
    name: r.name,
    short: r.short_name,
    cat: r.category,
    region: r.region,
    status: r.status,
    logo: r.logo,
    groups: r.groups || [],
    results: r.results || [],
    fixtures: r.fixtures || []
  };
}

async function saveTournamentsSnapshot(data) {
  if (!data?.leagues?.length || !isConfigured()) return;
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const syncedAt = data.syncedAt || new Date().toISOString();
    for (let i = 0; i < data.leagues.length; i++) {
      const lg = data.leagues[i];
      await client.query(
        `INSERT INTO tournaments (id, name, short_name, category, region, status, logo, sort_order, groups, results, fixtures, synced_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11::jsonb, $12)
         ON CONFLICT (id) DO UPDATE SET
           name = EXCLUDED.name, short_name = EXCLUDED.short_name, category = EXCLUDED.category,
           region = EXCLUDED.region, status = EXCLUDED.status, logo = EXCLUDED.logo,
           sort_order = EXCLUDED.sort_order, groups = EXCLUDED.groups,
           results = EXCLUDED.results, fixtures = EXCLUDED.fixtures, synced_at = EXCLUDED.synced_at`,
        [
          lg.id, lg.name || lg.id, lg.short || '', lg.cat || '', lg.region || '',
          lg.status || '', lg.logo || '', i,
          JSON.stringify(lg.groups || []), JSON.stringify(lg.results || []),
          JSON.stringify(lg.fixtures || []), syncedAt
        ]
      );
    }
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
  let finalSnap = data;
  if (data.extraStandings && Object.keys(data.extraStandings).length) {
    await query(
      `INSERT INTO sports_snapshots (id, label, payload, synced_at)
       VALUES ('tournaments-extra-standings', 'BXH bổ sung hạng dưới cho Lịch & BXH', $1::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET payload = EXCLUDED.payload, synced_at = NOW()`,
      [JSON.stringify(data.extraStandings)]
    ).catch(() => {});
  } else {
    const extraRes = await query(`SELECT payload FROM sports_snapshots WHERE id = 'tournaments-extra-standings'`).catch(() => ({ rows: [] }));
    if (extraRes.rows[0]?.payload) finalSnap = { ...data, extraStandings: extraRes.rows[0].payload };
  }
  await redisCache.delPrefix('tournaments:');
  await redisCache.setJson('tournaments:snapshot', finalSnap, 900);
}

async function saveSportsSnapshot(id, label, payload, ttlSec = 1800) {
  if (!isConfigured() || !payload) return;
  await query(
    `INSERT INTO sports_snapshots (id, label, payload, synced_at)
     VALUES ($1, $2, $3::jsonb, NOW())
     ON CONFLICT (id) DO UPDATE SET label = EXCLUDED.label, payload = EXCLUDED.payload, synced_at = NOW()`,
    [id, label, JSON.stringify(payload)]
  );
  await redisCache.setJson(`snapshot:${id}`, payload, ttlSec);
}

async function getSportsSnapshot(id, ttlSec = 1800) {
  return redisCache.remember(`snapshot:${id}`, ttlSec, async () => {
    const { rows } = await query(`SELECT payload FROM sports_snapshots WHERE id = $1`, [id]);
    return rows[0]?.payload || null;
  });
}

// ============================================================================
// LIVE FRONTEND BUNDLES (REPLACES 2.71 MB WORLD-KITS-DATA.JS + SYNC OVERRIDES)
// ============================================================================
async function buildLiveKitsCatalogJs() {
  return redisCache.remember('kits:live_catalog_js', 3600, async () => {
    const [nationsRes, kitsRes] = await Promise.all([
      query(`SELECT id, fifa_code, name, name_en, flag, confed, fifa_rank, federation_code, federation_name, federation_crest, nickname, honors, brand_2026, featured, description, sort_order FROM nations ORDER BY sort_order ASC, fifa_rank ASC, fifa_code ASC`),
      query(`SELECT * FROM kits WHERE (status <> 'hidden' OR custom_photo <> '') AND country_id NOT LIKE 'club-%' AND country_id NOT LIKE 'vn-club-%' ORDER BY year DESC, sort_order ASC, id ASC`)
    ]);
    if (!nationsRes.rows.length || !kitsRes.rows.length) return null;
    const kitsByCountry = new Map();
    for (const r of kitsRes.rows) {
      if (!kitsByCountry.has(r.country_id)) kitsByCountry.set(r.country_id, []);
      kitsByCountry.get(r.country_id).push(formatKitRow(r, true));
    }
    const countries = nationsRes.rows.map((n) => {
      const kits = kitsByCountry.get(n.id) || [];
      kits.sort((a, b) => {
        const aw = a.gender === 'women' ? 1 : 0;
        const bw = b.gender === 'women' ? 1 : 0;
        if (b.year !== a.year) return b.year - a.year;
        if (aw !== bw) return aw - bw;
        const rankType = (t) => (t === 'Sân nhà' ? 0 : t === 'Sân khách' ? 1 : t === 'Áo thứ ba' ? 2 : 3);
        return rankType(a.type) - rankType(b.type);
      });
      return {
        id: n.id,
        fifaCode: n.fifa_code,
        fifaRank: n.fifa_rank,
        name: n.name,
        nameEn: n.name_en,
        flag: n.flag,
        confed: n.confed,
        federationCode: n.federation_code,
        federationName: n.federation_name,
        federationCrest: n.federation_crest,
        nickname: n.nickname,
        honors: n.honors,
        brand2026: n.brand_2026,
        featured: n.featured,
        desc: n.description,
        kits
      };
    });
    return `(function(){'use strict';if(typeof COUNTRIES_DATA==='undefined'||typeof ALL_KITS==='undefined')return;var C=${JSON.stringify(countries)};COUNTRIES_DATA.length=0;ALL_KITS.length=0;for(var i=0;i<C.length;i++){var c=C[i];COUNTRIES_DATA.push(c);for(var j=0;j<c.kits.length;j++){var k=c.kits[j];ALL_KITS.push(Object.assign({},k,{countryId:c.id,countryName:c.name,countryFlag:c.flag,confed:c.confed,federationCode:c.federationCode,federationName:c.federationName,federationCrest:c.federationCrest,countryNickname:c.nickname}));}}window.__FH_PG_CATALOG=true;})();`;
  });
}

async function buildLiveHeritageBootstrap() {
  return redisCache.remember('bootstrap:heritage_data', 3600, async () => {
    const [balls, stadiums, legendsRes, awardsRes, champsRes, clubsRes] = await Promise.all([
      getMatchBalls(),
      getStadiums(),
      query(`SELECT * FROM players WHERE category = 'legend' ORDER BY sort_order ASC, ballon_dor DESC, name ASC`),
      query(`SELECT * FROM awards ORDER BY year DESC, sort_order ASC`),
      query(`SELECT * FROM champions_history ORDER BY sort_order ASC, year DESC`),
      query(`SELECT id, name, city, ground, founded, original_name, trophies FROM clubs`)
    ]);
    const legends = legendsRes.rows.map((r) => ({
      ...r.data,
      id: r.id,
      name: r.name,
      fullName: r.full_name || r.data?.fullName || r.name,
      countryCode: r.country_code,
      countryVi: r.country_vi,
      pos: r.pos,
      posVi: r.pos_vi,
      era: r.era,
      shirtNumber: r.shirt_number,
      ballonDor: r.ballon_dor
    }));
    const awards = { ballondor: [], puskas: [], golden_shoe: [], yashin: [], wc_glove: [], golden_boy: [] };
    for (const r of awardsRes.rows) {
      if (!awards[r.award_type]) continue;
      if (r.award_type === 'ballondor') {
        awards.ballondor.push({
          ...r.data,
          year: r.year,
          id: r.player_id,
          name: r.player_name,
          code: r.country_code,
          club: r.club,
          runnerUp: r.runner_up,
          third: r.third_place,
          note: r.note
        });
      } else if (r.award_type === 'puskas') {
        awards.puskas.push({
          ...r.data,
          year: r.year,
          playerId: r.player_id,
          playerName: r.player_name,
          code: r.country_code,
          countryVi: r.nation,
          club: r.club,
          goalType: r.metric || r.data?.goalType || '',
          goalDesc: r.note || r.data?.goalDesc || ''
        });
      } else {
        awards[r.award_type].push({
          ...r.data,
          year: r.year,
          season: r.season || r.data?.season,
          id: r.player_id,
          name: r.player_name,
          code: r.country_code,
          nation: r.nation,
          club: r.club,
          runner: r.runner_up || r.data?.runner,
          note: r.note
        });
      }
    }
    const championsRows = [];
    const clubFinals = {};
    for (const r of champsRes.rows) {
      if (r.data_origin !== 'extra_only') {
        championsRows.push([
          r.id, r.tournament_id, r.year, r.host, r.champ_code,
          r.champ_vi, r.runner_vi, r.score, r.title_no, r.highlight
        ]);
      }
      if (Array.isArray(r.finals_detail) && r.finals_detail.length) {
        clubFinals[r.id] = r.finals_detail;
      }
    }
    const mapClubs = {};
    const clubCities = {};
    for (const c of clubsRes.rows) {
      if (c.ground || (c.trophies && c.trophies.length)) {
        mapClubs[c.id] = {
          title: c.name,
          ground: c.ground,
          start: c.founded,
          original: c.original_name || undefined,
          trophies: c.trophies || []
        };
      }
      if (c.city) clubCities[c.id] = c.city;
    }
    return { balls, stadiums, legends, awards, championsRows, clubFinals, mapClubs, clubCities };
  });
}

// ============================================================================
// WARM REDIS CACHE WITH EXPLICIT TTLS (STEP 6 + USER REDIS VIEWER REQUEST)
// ============================================================================
async function warmRedisCache(ttlSeconds = 3600) {
  if (!isConfigured()) return { warmed: 0, keys: [] };
  await ensureReady();
  const warmedKeys = [];
  const tasks = [
    ['kits:summary', ttlSeconds, async () => {
      const { rows } = await query(`SELECT COUNT(*)::int AS total_kits, COUNT(DISTINCT country_id)::int AS total_nations, MIN(year)::int AS min_year, MAX(year)::int AS max_year FROM kits WHERE (status <> 'hidden' OR custom_photo <> '')`);
      return { ...rows[0], warmedAt: new Date().toISOString() };
    }],
    ['kits:page:1:24::::', Math.min(ttlSeconds, 1800), async () => {
      const { rows } = await query(`SELECT * FROM kits WHERE (status <> 'hidden' OR custom_photo <> '') ORDER BY year DESC, fifa_code ASC, id ASC LIMIT 24`);
      const c = await query(`SELECT COUNT(*)::int AS total FROM kits WHERE (status <> 'hidden' OR custom_photo <> '')`);
      return { page: 1, limit: 24, total: c.rows[0].total, items: rows.map((r) => formatKitRow(r, false)) };
    }],
    ['nations:all_summary', ttlSeconds, async () => {
      const { rows } = await query(`SELECT id, fifa_code, name, name_en, confed, fifa_rank, brand_2026 FROM nations ORDER BY fifa_rank ASC, fifa_code ASC`);
      return { total: rows.length, items: rows };
    }],
    ['clubs:top_summary', ttlSeconds, async () => {
      const { rows } = await query(`SELECT id, name, country_code, city, ground, founded FROM clubs ORDER BY name ASC LIMIT 120`);
      const c = await query(`SELECT COUNT(*)::int AS total FROM clubs`);
      return { total: c.rows[0].total, sample: rows };
    }],
    ['clubs:atlas:VIE', ttlSeconds, async () => {
      const p = path.join(__dirname, 'assets', 'data', 'club-atlas', 'VIE.json');
      return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null;
    }],
    ['players:legends', ttlSeconds, async () => {
      const { rows } = await query(`SELECT id, name, country_code, pos, era, shirt_number, ballon_dor FROM players WHERE category = 'legend' ORDER BY sort_order ASC`);
      return { total: rows.length, items: rows };
    }],
    ['heritage:balls', ttlSeconds, async () => {
      const { rows } = await query(`SELECT * FROM match_balls ORDER BY year DESC`);
      return rows.map(formatBallRow);
    }],
    ['heritage:stadiums', ttlSeconds, async () => {
      const { rows } = await query(`SELECT * FROM stadiums ORDER BY sort_order ASC, opened ASC`);
      return rows.map(formatStadiumRow);
    }],
    ['champions:recent', ttlSeconds, async () => {
      const { rows } = await query(`SELECT id, tournament_id, year, host, champ_code, champ_vi, runner_vi, score, title_no FROM champions_history ORDER BY year DESC LIMIT 100`);
      return { count: rows.length, items: rows };
    }],
    ['awards:all_summary', ttlSeconds, async () => {
      const { rows } = await query(`SELECT id, award_type, year, player_name, country_code, club, metric FROM awards ORDER BY year DESC`);
      return { total: rows.length, items: rows };
    }],
    ['tournaments:snapshot', Math.min(ttlSeconds, 900), async () => {
      const { rows } = await query(`SELECT * FROM tournaments ORDER BY sort_order ASC`);
      return {
        syncedAt: new Date().toISOString(),
        totalLeagues: rows.length,
        leagues: rows.map(formatTournamentRow)
      };
    }],
    ['traffic:summary', Math.min(ttlSeconds, 900), async () => {
      const { rows } = await query(`SELECT visit_date, view_name, views FROM traffic_daily ORDER BY visit_date DESC LIMIT 200`);
      const map = {};
      for (const r of rows) {
        if (!map[r.visit_date]) map[r.visit_date] = {};
        map[r.visit_date][r.view_name] = Number(r.views);
      }
      return map;
    }],
    ['community:ratings_summary', Math.min(ttlSeconds, 1200), async () => {
      const { rows } = await query(`SELECT id, sum, cnt, tiers, top_tier FROM community_ratings`);
      const map = {};
      for (const r of rows) map[r.id] = { sum: r.sum, cnt: r.cnt, tiers: r.tiers, topTier: r.top_tier };
      return map;
    }],
    ['managers:all', ttlSeconds, async () => getManagers({})],
    ['market_values:top_summary', ttlSeconds, async () => {
      const [ntRes, clRes, plRes] = await Promise.all([
        query(`SELECT id, rank_no, code, name, confed_or_league, player_count, total_value_eur, top_player_name FROM market_team_values WHERE entity_type = 'nation' ORDER BY total_value_eur DESC LIMIT 25`),
        query(`SELECT id, rank_no, name, country_code, confed_or_league, player_count, total_value_eur, top_player_name FROM market_team_values WHERE entity_type = 'club' ORDER BY total_value_eur DESC LIMIT 25`),
        query(`SELECT id, rank_no, name, pos, age, country_code, club_name, value_eur FROM market_player_values ORDER BY value_eur DESC LIMIT 25`)
      ]);
      return { asOf: '16/12/2026', topNations: ntRes.rows, topClubs: clRes.rows, topPlayers: plRes.rows };
    }],
    ['superlatives:all', ttlSeconds, async () => getSuperlatives({})],
    ['scandals:all', ttlSeconds, async () => getScandals({})],
    ['studio_photos:map', ttlSeconds, async () => getStudioPhotoMap()],
    ['kit_sponsors:all', ttlSeconds, async () => getKitSponsors({})],
    ['defunct_nations:all', ttlSeconds, async () => getDefunctNations({})]
  ];

  for (const [key, ttl, loader] of tasks) {
    try {
      const payload = await loader();
      const ok = await redisCache.setJson(key, payload, ttl);
      if (ok) warmedKeys.push({ key: redisCache.fullKey(key), ttl });
    } catch {}
  }
  // Also pre-warm live catalog JS
  try {
    await redisCache.del('kits:live_catalog_js', 'bootstrap:heritage_data');
    await buildLiveKitsCatalogJs();
    await buildLiveHeritageBootstrap();
    warmedKeys.push(
      { key: redisCache.fullKey('kits:live_catalog_js'), ttl: 3600 },
      { key: redisCache.fullKey('bootstrap:heritage_data'), ttl: 3600 }
    );
  } catch {}

  return { warmed: warmedKeys.length, keys: warmedKeys };
}

// ============================================================================
// STEP 5: GENERIC ADMIN CRUD ENGINE (WHITELISTED & PARAMETERIZED)
// ============================================================================
async function getAdminTablesOverview() {
  await ensureReady();
  const entries = Object.values(TABLE_SPECS);
  const counts = await Promise.all(
    entries.map(async (spec) => {
      const { rows } = await query(`SELECT COUNT(*)::int AS c FROM ${spec.id}`);
      return [spec.id, rows[0]?.c || 0];
    })
  );
  const countMap = Object.fromEntries(counts);
  return entries.map((spec) => ({
    id: spec.id,
    label: spec.label,
    group: spec.group,
    count: countMap[spec.id] || 0,
    listColumns: spec.listColumns,
    filterColumn: spec.filterColumn || '',
    filterOptions: spec.filterOptions || [],
    fields: spec.fields
  }));
}

async function adminListRows(tableId, { q = '', filter = '', offset = 0, limit = 25 } = {}) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error('Bảng không hợp lệ');
  const off = Math.max(0, Math.min(1000000, parseInt(offset, 10) || 0));
  const lim = Math.max(1, Math.min(100, parseInt(limit, 10) || 25));
  const conds = [];
  const args = [];
  if (filter && spec.filterColumn) {
    args.push(filter);
    conds.push(`${spec.filterColumn} = $${args.length}`);
  }
  if (q && q.trim()) {
    args.push(`%${q.trim()}%`);
    const idx = args.length;
    conds.push('(' + spec.searchColumns.map((col) => `CAST(${col} AS TEXT) ILIKE $${idx}`).join(' OR ') + ')');
  }
  const where = conds.length ? 'WHERE ' + conds.join(' AND ') : '';
  const cols = spec.listColumns.join(', ');
  const [countRes, dataRes] = await Promise.all([
    query(`SELECT COUNT(*)::int AS total FROM ${spec.id} ${where}`, args),
    query(`SELECT ${cols} FROM ${spec.id} ${where} ORDER BY ${spec.orderBy} LIMIT $${args.length + 1} OFFSET $${args.length + 2}`, [...args, lim, off])
  ]);
  return {
    table: spec.id,
    total: countRes.rows[0]?.total || 0,
    offset: off,
    limit: lim,
    columns: spec.listColumns,
    rows: dataRes.rows
  };
}

async function adminGetRow(tableId, rowId) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error('Bảng không hợp lệ');
  const { rows } = await query(`SELECT * FROM ${spec.id} WHERE id = $1`, [String(rowId)]);
  return rows[0] || null;
}

function coerceFieldValue(field, raw) {
  if (field.type === 'number') {
    const n = Number(raw);
    return Number.isFinite(n) ? Math.trunc(n) : 0;
  }
  if (field.type === 'boolean') {
    return raw === true || raw === 'true' || raw === 1 || raw === '1';
  }
  if (field.type === 'json') {
    const arrayKeys = new Set(['players', 'tournament_players', 'matches', 'owned', 'wishlist', 'finals', 'finals_detail', 'trophies', 'groups', 'results', 'fixtures', 'major_honors', 'teams', 'stats', 'sections', 'highlights', 'chronicle', 'aliases', 'milestones', 'legends', 'kits', 'successors']);
    if (raw === undefined || raw === null || raw === '') return arrayKeys.has(field.key) ? [] : {};
    if (typeof raw === 'string') return JSON.parse(raw);
    return raw;
  }
  return String(raw ?? '').trim();
}

async function adminUpsertRow(tableId, payload) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error('Bảng không hợp lệ');
  const record = {};
  for (const field of spec.fields) {
    if (Object.hasOwn(payload, field.key)) {
      record[field.key] = coerceFieldValue(field, payload[field.key]);
    }
  }
  if (!record.id) throw new Error('Thiếu mã định danh (id)');
  for (const field of spec.fields) {
    if (field.required && (record[field.key] === undefined || record[field.key] === '')) {
      throw new Error(`Thiếu trường bắt buộc: ${field.label}`);
    }
  }
  // Auto-compute derived fields for specific tables
  if (tableId === 'kits') {
    if (record.status === 'hidden') {
      record.data = { ...(record.data && typeof record.data === 'object' ? record.data : {}), qualityHidden: true };
    } else if (record.status === 'active') {
      if (record.data && typeof record.data === 'object') {
        const nextData = { ...record.data };
        delete nextData.qualityHidden;
        record.data = nextData;
      }
    } else if (record.data && typeof record.data === 'object' && record.data.qualityHidden) {
      record.status = 'hidden';
    }
  }
  if (tableId === 'club_squads' && Array.isArray(record.players)) {
    record.player_count = record.players.length || (Array.isArray(record.tournament_players) ? record.tournament_players.length : 0);
  }
  if (tableId === 'national_squads' && Array.isArray(record.players)) {
    record.player_count = record.players.length;
  }
  if (tableId === 'nation_h2h_pairs' && Array.isArray(record.matches)) {
    record.match_count = record.matches.length;
    if (!record.last_date && record.matches[0]?.[0]) record.last_date = String(record.matches[0][0]);
  }
  if (tableId === 'traffic_daily' && record.visit_date && record.view_name) {
    record.id = `${record.visit_date}|${record.view_name}`;
  }

  const keys = Object.keys(record);
  const cols = keys.join(', ');
  const placeholders = keys.map((k, idx) => {
    const f = spec.fields.find((x) => x.key === k);
    return f?.type === 'json' ? `$${idx + 1}::jsonb` : `$${idx + 1}`;
  }).join(', ');
  const values = keys.map((k) => {
    const f = spec.fields.find((x) => x.key === k);
    return f?.type === 'json' ? JSON.stringify(record[k]) : record[k];
  });
  const updates = keys
    .filter((k) => k !== 'id')
    .map((k) => `${k} = EXCLUDED.${k}`);
  const timeCol = ['tournaments', 'sports_snapshots'].includes(tableId) ? 'synced_at' : tableId === 'feedback_reports' ? null : 'updated_at';
  if (timeCol) updates.push(`${timeCol} = NOW()`);

  const sql = updates.length
    ? `INSERT INTO ${spec.id} (${cols}) VALUES (${placeholders}) ON CONFLICT (id) DO UPDATE SET ${updates.join(', ')} RETURNING *`
    : `INSERT INTO ${spec.id} (${cols}) VALUES (${placeholders}) ON CONFLICT (id) DO NOTHING RETURNING *`;

  const { rows } = await query(sql, values);
  await invalidateSpecCaches(spec);
  return rows[0] || record;
}

async function adminDeleteRow(tableId, rowId) {
  const spec = TABLE_SPECS[tableId];
  if (!spec) throw new Error('Bảng không hợp lệ');
  const { rowCount } = await query(`DELETE FROM ${spec.id} WHERE id = $1`, [String(rowId)]);
  await invalidateSpecCaches(spec);
  return rowCount > 0;
}

async function getDatabaseStatus() {
  if (!isConfigured()) return { enabled: false, connected: false };
  await ensureReady();
  const tables = await getAdminTablesOverview();
  const totalRows = tables.reduce((s, t) => s + t.count, 0);
  const counts = Object.fromEntries(tables.map((t) => [t.id, t.count]));
  return {
    enabled: true,
    connected: true,
    totalTables: tables.length,
    totalRows,
    tables: counts,
    counts
  };
}

async function getManagers({ scope = '', q = '', id = '' } = {}) {
  if (id) {
    const { rows } = await query(`SELECT * FROM managers WHERE id = $1`, [String(id)]);
    return { total: rows.length, items: rows };
  }
  const cacheKey = `managers:list:${scope}:${q}`;
  return redisCache.remember(cacheKey, 1800, async () => {
    const conds = [];
    const args = [];
    if (scope) {
      args.push(scope);
      conds.push(`scope = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      conds.push(`(name ILIKE $${args.length} OR full_name ILIKE $${args.length} OR country_vi ILIKE $${args.length} OR style_tag ILIKE $${args.length})`);
    }
    const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
    const { rows } = await query(`SELECT * FROM managers ${where} ORDER BY trophies DESC, sort_order ASC`, args);
    return { total: rows.length, items: rows };
  });
}

async function getMarketValues({ tab = 'nations', page = 1, limit = 50, confed = '', country = '', pos = '', q = '', id = '', sortBy = '', sortDir = 'desc' } = {}) {
  const pg = Math.max(1, parseInt(page, 10) || 1);
  const lim = Math.max(1, Math.min(250, parseInt(limit, 10) || 50));
  const off = (pg - 1) * lim;
  const dirSql = String(sortDir).toLowerCase() === 'asc' ? 'ASC' : 'DESC';

  if (id) {
    if (tab === 'players') {
      const { rows } = await query(`SELECT * FROM market_player_values WHERE id = $1`, [String(id)]);
      return { asOf: '16/12/2026', item: rows[0] || null };
    }
    const { rows } = await query(`SELECT * FROM market_team_values WHERE id = $1 OR code = $2`, [String(id), String(id).toUpperCase()]);
    return { asOf: '16/12/2026', item: rows[0] || null };
  }

  const cacheKey = `market_values:${tab}:${pg}:${lim}:${confed}:${country}:${pos}:${sortBy}:${dirSql}:${q}`;
  return redisCache.remember(cacheKey, 1800, async () => {
    if (tab === 'players') {
      const conds = [];
      const args = [];
      if (pos) { args.push(pos.toUpperCase()); conds.push(`pos_group = $${args.length}`); }
      if (country) { args.push(country.toUpperCase()); conds.push(`country_code = $${args.length}`); }
      if (q && q.trim()) {
        args.push(`%${q.trim()}%`);
        conds.push(`(name ILIKE $${args.length} OR club_name ILIKE $${args.length} OR country_vi ILIKE $${args.length})`);
      }
      const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
      const orderCol = sortBy === 'age' ? 'age' : sortBy === 'peak' ? 'peak_value_eur' : 'value_eur';
      const [cRes, dRes] = await Promise.all([
        query(`SELECT COUNT(*)::int AS total FROM market_player_values ${where}`, args),
        query(`SELECT * FROM market_player_values ${where} ORDER BY ${orderCol} ${dirSql}, rank_no ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`, [...args, lim, off])
      ]);
      return { asOf: '16/12/2026', tab, page: pg, limit: lim, total: cRes.rows[0]?.total || 0, items: dRes.rows };
    }

    const entityType = tab === 'clubs' ? 'club' : 'nation';
    const conds = ['entity_type = $1'];
    const args = [entityType];
    if (confed && entityType === 'nation') {
      args.push(confed.toUpperCase());
      conds.push(`confed_or_league = $${args.length}`);
    }
    if (country && entityType === 'club') {
      args.push(country.toUpperCase());
      conds.push(`country_code = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      conds.push(`(name ILIKE $${args.length} OR code ILIKE $${args.length} OR confed_or_league ILIKE $${args.length} OR top_player_name ILIKE $${args.length})`);
    }
    const where = `WHERE ${conds.join(' AND ')}`;
    const teamOrderCol = sortBy === 'avg' ? 'avg_value_eur' : 'total_value_eur';
    const [cRes, dRes] = await Promise.all([
      query(`SELECT COUNT(*)::int AS total FROM market_team_values ${where}`, args),
      query(`SELECT id, entity_type, rank_no, code, name, confed_or_league, country_code, logo, player_count, total_value_eur, avg_value_eur, top_player_name, top_player_value_eur, valuation_date FROM market_team_values ${where} ORDER BY ${teamOrderCol} ${dirSql}, rank_no ASC LIMIT $${args.length + 1} OFFSET $${args.length + 2}`, [...args, lim, off])
    ]);
    return { asOf: '16/12/2026', tab, page: pg, limit: lim, total: cRes.rows[0]?.total || 0, items: dRes.rows };
  });
}

async function getSuperlatives({ category = '', q = '', id = '' } = {}) {
  if (id) {
    const { rows } = await query(`SELECT * FROM football_superlatives WHERE id = $1`, [String(id)]);
    return { total: rows.length, items: rows };
  }
  const cacheKey = `superlatives:list:${category}:${q}`;
  return redisCache.remember(cacheKey, 1800, async () => {
    const conds = [];
    const args = [];
    if (category && category !== 'ALL') {
      args.push(category);
      conds.push(`category = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      conds.push(`(title ILIKE $${args.length} OR holder ILIKE $${args.length} OR metric ILIKE $${args.length} OR summary ILIKE $${args.length})`);
    }
    const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
    const { rows } = await query(`SELECT * FROM football_superlatives ${where} ORDER BY sort_order ASC, id ASC`, args);
    return { total: rows.length, items: rows };
  });
}

async function getScandals({ category = '', q = '', id = '' } = {}) {
  if (id) {
    const { rows } = await query(`SELECT * FROM football_scandals WHERE id = $1`, [String(id)]);
    return { total: rows.length, items: rows };
  }
  const cacheKey = `scandals:list:${category}:${q}`;
  return redisCache.remember(cacheKey, 1800, async () => {
    const conds = [];
    const args = [];
    if (category && category !== 'ALL') {
      args.push(category);
      conds.push(`category = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      conds.push(`(title ILIKE $${args.length} OR parties ILIKE $${args.length} OR location ILIKE $${args.length} OR summary ILIKE $${args.length})`);
    }
    const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
    const { rows } = await query(`SELECT * FROM football_scandals ${where} ORDER BY sort_order ASC, year DESC`, args);
    return { total: rows.length, items: rows };
  });
}

async function getCustomKits() {
  await ensureReady();
  const { rows } = await query(`SELECT id, title, creator_name, votes, config, created_at FROM custom_kits ORDER BY votes DESC, created_at DESC LIMIT 60`);
  return rows;
}

async function publishCustomKit({ id, title, creatorName, config }) {
  await ensureReady();
  const kitId = id || ('ck-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6));
  const { rows } = await query(
    `INSERT INTO custom_kits (id, title, creator_name, votes, config) VALUES ($1, $2, $3, 1, $4::jsonb) RETURNING id, title, creator_name, votes, config, created_at`,
    [kitId, String(title).slice(0, 64), String(creatorName || 'Nhà sưu tầm FH').slice(0, 32), JSON.stringify(config || {})]
  );
  await redisCache.delPrefix('custom_kits:');
  return rows[0];
}

async function voteCustomKit(id, delta = 1) {
  await ensureReady();
  const step = delta < 0 ? -1 : 1;
  await query(`UPDATE custom_kits SET votes = GREATEST(0, votes + $2) WHERE id = $1`, [String(id), step]);
  await redisCache.delPrefix('custom_kits:');
  return getCustomKits();
}

async function getTransfers({ pos = '', verdict = '', decade = '', q = '', id = '' } = {}) {
  await ensureReady();
  if (id) {
    const { rows } = await query(`SELECT * FROM football_transfers WHERE id = $1`, [String(id)]);
    return { total: rows.length, items: rows };
  }
  const conds = [];
  const args = [];
  if (pos && pos !== 'ALL') { args.push(pos); conds.push(`pos = $${args.length}`); }
  if (verdict && verdict !== 'ALL') { args.push(verdict); conds.push(`verdict = $${args.length}`); }
  if (decade && decade !== 'ALL') { args.push(decade); conds.push(`decade = $${args.length}`); }
  if (q && q.trim()) {
    args.push(`%${q.trim()}%`);
    conds.push(`(player ILIKE $${args.length} OR from_club ILIKE $${args.length} OR to_club ILIKE $${args.length} OR headline ILIKE $${args.length})`);
  }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  const { rows } = await query(`SELECT * FROM football_transfers ${where} ORDER BY fee_m DESC, rank_no ASC`, args);
  return { total: rows.length, items: rows };
}

async function getClassicMatches({ category = '', q = '', id = '' } = {}) {
  await ensureReady();
  if (id) {
    const { rows } = await query(`SELECT * FROM classic_matches WHERE id = $1`, [String(id)]);
    return { total: rows.length, items: rows };
  }
  const conds = [];
  const args = [];
  if (category && category !== 'ALL') { args.push(category); conds.push(`category = $${args.length}`); }
  if (q && q.trim()) {
    args.push(`%${q.trim()}%`);
    conds.push(`(title ILIKE $${args.length} OR competition ILIKE $${args.length} OR tactical_style ILIKE $${args.length})`);
  }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  const { rows } = await query(`SELECT * FROM classic_matches ${where} ORDER BY sort_order ASC, year DESC`, args);
  return { total: rows.length, items: rows };
}

async function getOnThisDay({ day = '', category = '', q = '' } = {}) {
  await ensureReady();
  const conds = [];
  const args = [];
  if (day) { args.push(day); conds.push(`month_day = $${args.length}`); }
  if (category && category !== 'ALL') { args.push(category); conds.push(`category = $${args.length}`); }
  if (q && q.trim()) {
    args.push(`%${q.trim()}%`);
    conds.push(`(title ILIKE $${args.length} OR description ILIKE $${args.length})`);
  }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  const { rows } = await query(`SELECT * FROM football_on_this_day ${where} ORDER BY month_day ASC, sort_order ASC LIMIT 200`, args);
  return { total: rows.length, items: rows };
}

async function getStudioPhotoMap() {
  await ensureReady();
  return redisCache.remember('studio_photos:map', 1800, async () => {
    const { rows } = await query(`SELECT id, cutout_path FROM studio_photo_map ORDER BY id ASC`);
    const map = {};
    for (const r of rows) map[r.id] = r.cutout_path;
    return map;
  });
}

async function getKitSponsors({ category = '', q = '', id = '' } = {}) {
  await ensureReady();
  if (id) {
    const { rows } = await query(`SELECT * FROM kit_sponsors WHERE id = $1`, [String(id)]);
    return { total: rows.length, items: rows };
  }
  const cacheKey = `kit_sponsors:list:${category}:${q}`;
  return redisCache.remember(cacheKey, 1800, async () => {
    const conds = [];
    const args = [];
    if (category && category !== 'ALL') {
      args.push(category);
      conds.push(`category = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      conds.push(`(name ILIKE $${args.length} OR country ILIKE $${args.length} OR founder ILIKE $${args.length} OR tagline ILIKE $${args.length} OR iconic ILIKE $${args.length})`);
    }
    const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
    const { rows } = await query(`SELECT * FROM kit_sponsors ${where} ORDER BY sort_order ASC, founded ASC`, args);
    return { total: rows.length, items: rows };
  });
}

async function getDefunctNations({ category = '', q = '', id = '' } = {}) {
  await ensureReady();
  if (id) {
    const { rows } = await query(`SELECT * FROM defunct_nations WHERE id = $1`, [String(id)]);
    return { total: rows.length, items: rows };
  }
  const cacheKey = `defunct_nations:list:${category}:${q}`;
  return redisCache.remember(cacheKey, 1800, async () => {
    const conds = [];
    const args = [];
    if (category && category !== 'ALL') {
      args.push(category);
      conds.push(`category = $${args.length}`);
    }
    if (q && q.trim()) {
      args.push(`%${q.trim()}%`);
      conds.push(`(name ILIKE $${args.length} OR name_en ILIKE $${args.length} OR code ILIKE $${args.length} OR region ILIKE $${args.length} OR dissolution_cause ILIKE $${args.length} OR story ILIKE $${args.length})`);
    }
    const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
    const { rows } = await query(`SELECT * FROM defunct_nations ${where} ORDER BY sort_order ASC, id ASC`, args);
    return { total: rows.length, items: rows };
  });
}

const SENSITIVE_LOG_KEYS = /pass|secret|token|otp|cookie|credential|authorization|key/i;
function sanitizeLogMeta(value, depth = 0) {
  if (value == null || depth > 3) return value ?? null;
  if (typeof value === 'string') return value.slice(0, 500);
  if (typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.slice(0, 20).map((v) => sanitizeLogMeta(v, depth + 1));
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (SENSITIVE_LOG_KEYS.test(k)) {
      out[k] = '[redacted]';
    } else {
      out[k] = sanitizeLogMeta(v, depth + 1);
    }
  }
  return out;
}

let logWriteCount = 0;
async function addLog(entry = {}) {
  if (!isConfigured()) return false;
  try {
    await ensureReady();
    const level = ['info', 'warn', 'error'].includes(String(entry.level || '').toLowerCase())
      ? String(entry.level).toLowerCase()
      : 'info';
    const category = String(entry.category || 'system').slice(0, 40);
    const action = String(entry.action || '').slice(0, 80);
    const message = String(entry.message || '').slice(0, 1000);
    const actor = String(entry.actor || '').slice(0, 160);
    const method = String(entry.method || '').toUpperCase().slice(0, 12);
    const reqPath = String(entry.path || '').slice(0, 300);
    const status = Number.isFinite(Number(entry.status)) ? Number(entry.status) : null;
    const durationMs = Number.isFinite(Number(entry.durationMs ?? entry.duration_ms))
      ? Math.max(0, Math.round(Number(entry.durationMs ?? entry.duration_ms)))
      : null;
    const ip = String(entry.ip || '').slice(0, 80);
    const meta = sanitizeLogMeta(entry.meta && typeof entry.meta === 'object' ? entry.meta : {});
    await query(
      `INSERT INTO app_logs (level, category, action, message, actor, method, path, status, duration_ms, ip, meta)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb)`,
      [level, category, action, message, actor, method, reqPath, status, durationMs, ip, JSON.stringify(meta)]
    );
    logWriteCount++;
    if (logWriteCount % 250 === 0) {
      pruneLogs(5000).catch(() => {});
    }
    return true;
  } catch {
    return false;
  }
}

async function pruneLogs(maxRows = 5000) {
  if (!isConfigured()) return 0;
  await ensureReady();
  const keep = Math.max(100, Math.min(50000, Number(maxRows) || 5000));
  const r = await query(
    `DELETE FROM app_logs WHERE id NOT IN (SELECT id FROM app_logs ORDER BY id DESC LIMIT $1)`,
    [keep]
  );
  return r.rowCount || 0;
}

async function getLogs({ page = 1, limit = 50, level = '', category = '', q = '' } = {}) {
  await ensureReady();
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.max(1, Math.min(200, Number(limit) || 50));
  const offset = (safePage - 1) * safeLimit;
  const conds = [];
  const args = [];
  if (level && level !== 'all') {
    args.push(String(level).toLowerCase());
    conds.push(`level = $${args.length}`);
  }
  if (category && category !== 'all') {
    args.push(String(category).toLowerCase());
    conds.push(`category = $${args.length}`);
  }
  if (q && String(q).trim()) {
    args.push(`%${String(q).trim()}%`);
    const p = `$${args.length}`;
    conds.push(`(action ILIKE ${p} OR message ILIKE ${p} OR actor ILIKE ${p} OR path ILIKE ${p} OR ip ILIKE ${p})`);
  }
  const where = conds.length ? `WHERE ${conds.join(' AND ')}` : '';
  const [countRes, itemsRes, summaryRes] = await Promise.all([
    query(`SELECT COUNT(*)::int AS total FROM app_logs ${where}`, args),
    query(
      `SELECT id, level, category, action, message, actor, method, path, status, duration_ms, ip, meta, created_at
       FROM app_logs ${where}
       ORDER BY id DESC
       LIMIT $${args.length + 1} OFFSET $${args.length + 2}`,
      [...args, safeLimit, offset]
    ),
    query(
      `SELECT
         COUNT(*)::int AS total,
         COUNT(*) FILTER (WHERE level = 'error')::int AS errors,
         COUNT(*) FILTER (WHERE level = 'warn')::int AS warns,
         COUNT(*) FILTER (WHERE level = 'info')::int AS infos,
         COUNT(*) FILTER (WHERE category = 'auth')::int AS auth_events,
         COUNT(*) FILTER (WHERE category = 'api' OR category = 'http')::int AS http_events
       FROM app_logs`
    )
  ]);
  return {
    page: safePage,
    limit: safeLimit,
    total: countRes.rows[0]?.total || 0,
    summary: summaryRes.rows[0] || { total: 0, errors: 0, warns: 0, infos: 0, auth_events: 0, http_events: 0 },
    items: itemsRes.rows
  };
}

async function close() {
  if (pool) {
    const p = pool;
    pool = null;
    initPromise = null;
    try { await p.end(); } catch {}
  }
}

module.exports = {
  SCHEMA,
  TABLE_SPECS,
  isConfigured,
  ensureReady,
  query,
  getPool,
  // Step 1
  addFeedback,
  listFeedbackReports,
  updateFeedbackStatus,
  getFeedbackNotifications,
  addPhotoApprovalRequest,
  listPhotoApprovalRequests,
  getPendingPhotoRequestsForSender,
  reviewPhotoApprovalRequest,
  getCommunityState,
  rateCommunityKit,
  saveCommunityCloset,
  recordTrafficVisit,
  getTrafficMap,
  addLog,
  getLogs,
  pruneLogs,
  // Step 2, 3, 4
  getPaginatedKits,
  getKitById,
  getCustomPhotosMap,
  setKitCustomPhoto,
  getPaginatedNations,
  getPaginatedClubs,
  getClubAtlasByCountry,
  getPaginatedPlayers,
  getClubSquads,
  getNationalSquads,
  getNationH2H,
  getStadiums,
  getMatchBalls,
  getAwards,
  getChampions,
  getManagers,
  getMarketValues,
  getSuperlatives,
  getScandals,
  getCustomKits,
  publishCustomKit,
  voteCustomKit,
  getTransfers,
  getClassicMatches,
  getOnThisDay,
  getStudioPhotoMap,
  getKitSponsors,
  getDefunctNations,
  getTournamentsSnapshot,
  saveTournamentsSnapshot,
  saveSportsSnapshot,
  getSportsSnapshot,
  buildLiveKitsCatalogJs,
  buildLiveHeritageBootstrap,
  // Step 5 & 6
  warmRedisCache,
  getAdminTablesOverview,
  adminListRows,
  adminGetRow,
  adminUpsertRow,
  adminDeleteRow,
  getDatabaseStatus,
  close
};

-- FRAME — initial schema (run in Supabase SQL editor or supabase db push)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE photographer_profile (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT,
  location TEXT,
  thesis TEXT,
  career_background TEXT,
  current_rating TEXT,
  market_position TEXT,
  career_stage TEXT,
  influences JSONB,
  gear JSONB,
  known_issues JSONB,
  bodies_of_work JSONB,
  competition_targets JSONB,
  website_status TEXT,
  total_negotiations INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE bodies_of_work (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  location TEXT,
  status TEXT DEFAULT 'active',
  description TEXT,
  thesis_alignment INTEGER,
  technical_rating INTEGER,
  market_readiness INTEGER,
  editorial_potential INTEGER,
  competition_fit INTEGER,
  image_count INTEGER DEFAULT 0,
  project_statement TEXT,
  target_venues JSONB,
  submission_history JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES bodies_of_work(id),
  filename TEXT,
  storage_path TEXT,
  storage_url TEXT,
  title TEXT,
  location TEXT,
  date_taken DATE,
  camera TEXT,
  technical_score INTEGER,
  composition_score INTEGER,
  thesis_alignment INTEGER,
  emotional_impact INTEGER,
  editorial_potential INTEGER,
  competition_fit INTEGER,
  street_project_fit INTEGER,
  pure_quality_score INTEGER,
  overall_score INTEGER,
  tier TEXT,
  evaluation_track TEXT,
  ai_evaluation TEXT,
  teal_cast_detected BOOLEAN DEFAULT FALSE,
  teal_cast_notes TEXT,
  over_processing_detected BOOLEAN DEFAULT FALSE,
  over_processing_notes TEXT,
  website_candidate BOOLEAN DEFAULT FALSE,
  website_order INTEGER,
  tags JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  image_ids JSONB,
  project_id UUID REFERENCES bodies_of_work(id),
  venue TEXT,
  venue_type TEXT,
  submission_date DATE,
  deadline DATE,
  status TEXT DEFAULT 'planning',
  result TEXT,
  feedback TEXT,
  fee DECIMAL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  organization TEXT,
  role TEXT,
  email TEXT,
  last_contact DATE,
  relationship_status TEXT DEFAULT 'neutral',
  interaction_history JSONB,
  next_action TEXT,
  next_action_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  category TEXT,
  priority INTEGER DEFAULT 3,
  due_date DATE,
  completed BOOLEAN DEFAULT FALSE,
  completed_date DATE,
  linked_project UUID REFERENCES bodies_of_work(id),
  linked_contact UUID REFERENCES contacts(id),
  ai_generated BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE city_shoots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  city TEXT NOT NULL,
  country TEXT,
  visit_from DATE,
  visit_to DATE,
  days_available INTEGER,
  focus_areas JSONB,
  schedule JSONB,
  locations JSONB,
  exhibitions JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE locations_500 (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  rank INTEGER UNIQUE NOT NULL,
  city TEXT NOT NULL,
  country TEXT,
  region TEXT,
  categories JSONB,
  thesis_alignment INTEGER,
  street_potential INTEGER,
  photographic_legacy INTEGER,
  visual_uniqueness INTEGER,
  time_sensitivity TEXT,
  difficulty TEXT,
  why_shoot_here TEXT,
  what_to_shoot JSONB,
  photographer_references JSONB,
  best_season TEXT,
  permit_notes TEXT,
  status TEXT DEFAULT 'unvisited',
  visit_dates JSONB,
  notes TEXT,
  return_prompt_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE editions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  image_id UUID REFERENCES images(id),
  title TEXT,
  edition_size INTEGER,
  artist_proofs INTEGER DEFAULT 2,
  sizes JSONB,
  paper TEXT,
  lab TEXT,
  sales JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE reading_list (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  author TEXT,
  category TEXT,
  status TEXT DEFAULT 'unread',
  completed_date DATE,
  priority INTEGER DEFAULT 3,
  relevance_note TEXT,
  must_read_flag BOOLEAN DEFAULT FALSE,
  notes TEXT,
  added_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE films_list (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  year INTEGER,
  director TEXT,
  subject TEXT,
  platform TEXT,
  runtime TEXT,
  category TEXT,
  relevance_note TEXT,
  status TEXT DEFAULT 'unwatched',
  completed_date DATE,
  must_watch_flag BOOLEAN DEFAULT FALSE,
  added_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE podcasts_list (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  host TEXT,
  platform TEXT,
  category TEXT,
  relevance_note TEXT,
  status TEXT DEFAULT 'active',
  added_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE financial_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL,
  category TEXT,
  amount DECIMAL,
  date DATE,
  description TEXT,
  deductible BOOLEAN DEFAULT FALSE,
  deduction_category TEXT,
  receipt_note TEXT,
  linked_project UUID REFERENCES bodies_of_work(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_name TEXT,
  client_email TEXT,
  service_type TEXT,
  line_items JSONB,
  total DECIMAL,
  status TEXT DEFAULT 'unpaid',
  issue_date DATE,
  due_date DATE,
  paid_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE shooting_debriefs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date DATE NOT NULL,
  location TEXT,
  project_id UUID REFERENCES bodies_of_work(id),
  intent TEXT,
  actual_capture TEXT,
  missed TEXT,
  weather TEXT,
  light TEXT,
  energy_level INTEGER,
  gear_used TEXT,
  ai_insights TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE gear_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product TEXT NOT NULL,
  brand TEXT,
  type TEXT,
  status TEXT,
  price TEXT,
  announced_date DATE,
  available_date DATE,
  ai_verdict TEXT,
  verdict_reason TEXT,
  relevance_to_kit TEXT,
  seen BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE journal_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES bodies_of_work(id),
  date DATE NOT NULL,
  type TEXT,
  content TEXT,
  ai_insights TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE career_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  week_of DATE NOT NULL,
  overall_score INTEGER,
  business_score INTEGER,
  creative_score INTEGER,
  market_score INTEGER,
  financial_score INTEGER,
  learning_score INTEGER,
  ai_narrative TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE constraints_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  constraint_text TEXT NOT NULL,
  type TEXT,
  difficulty TEXT,
  influences TEXT
);

CREATE TABLE game_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  label TEXT,
  score INTEGER,
  meta JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

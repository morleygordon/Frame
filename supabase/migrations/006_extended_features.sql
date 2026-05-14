-- Phase 4–12 support tables (run after 005)

CREATE TABLE museums_galleries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  city TEXT,
  country TEXT,
  venue_type TEXT,
  focus TEXT,
  url TEXT,
  thesis_relevance INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE festivals_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  city TEXT,
  country TEXT,
  start_date DATE,
  end_date DATE,
  submission_deadline DATE,
  url TEXT,
  category TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE grants_opportunities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  organization TEXT,
  deadline DATE,
  amount_notes TEXT,
  url TEXT,
  status TEXT DEFAULT 'researching',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE collectives_network (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  region TEXT,
  focus TEXT,
  url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE residency_opportunities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  location TEXT,
  deadline DATE,
  url TEXT,
  status TEXT DEFAULT 'watching',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE career_milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  target_date DATE,
  status TEXT DEFAULT 'planned',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE develop_presets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  use_case TEXT,
  notes TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE email_campaign_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slot TEXT NOT NULL,
  subject TEXT,
  body TEXT,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE portfolio_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organizer TEXT,
  event_date DATE,
  outcome TEXT,
  fee_notes TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE museums_galleries DISABLE ROW LEVEL SECURITY;
ALTER TABLE festivals_events DISABLE ROW LEVEL SECURITY;
ALTER TABLE grants_opportunities DISABLE ROW LEVEL SECURITY;
ALTER TABLE collectives_network DISABLE ROW LEVEL SECURITY;
ALTER TABLE residency_opportunities DISABLE ROW LEVEL SECURITY;
ALTER TABLE career_milestones DISABLE ROW LEVEL SECURITY;
ALTER TABLE develop_presets DISABLE ROW LEVEL SECURITY;
ALTER TABLE email_campaign_templates DISABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_reviews DISABLE ROW LEVEL SECURITY;

INSERT INTO museums_galleries (name, city, country, venue_type, focus, thesis_relevance, url) VALUES
('Metropolitan Museum of Art','New York','USA','museum','Civic + sacred collections',9,'https://www.metmuseum.org'),
('National Gallery of Art','Washington','USA','museum','American + European monumental',8,'https://www.nga.gov'),
('Victoria and Albert Museum','London','UK','museum','Design + photography archives',8,'https://www.vam.ac.uk'),
('SFMOMA','San Francisco','USA','museum','West coast documentary lineage',8,'https://www.sfmoma.org'),
('Rencontres d''Arles (year-round programming)','Arles','France','gallery','Festival city — thesis pilgrimage',10,'https://www.rencontres-arles.com'),
('Howard Greenberg Gallery','New York','USA','gallery','Classic + modern documentary market',9,'https://www.howardgreenberg.com'),
('Magnum Gallery','Paris','France','gallery','Magnum print culture',9,'https://www.magnumphotos.com');

INSERT INTO festivals_events (name, city, country, start_date, submission_deadline, category, url) VALUES
('Rencontres d''Arles','Arles','France','2026-07-01','2026-02-15','Festival','https://www.rencontres-arles.com'),
('Paris Photo','Paris','France','2026-11-01','2026-06-01','Fair','https://www.parisphoto.com'),
('AIPAD Photography Show','New York','USA','2026-04-01','2025-12-01','Fair','https://www.aipad.com'),
('FORMAT International','Derby','UK','2026-03-01','2025-09-30','Festival','https://formatfestival.com'),
('Photo London','London','UK','2026-05-01','2025-11-01','Fair','https://photolondon.org'),
('Les Rencontres de la photographie','Arles','France','2027-07-01','2027-02-01','Festival','https://www.rencontres-arles.com');

INSERT INTO grants_opportunities (title, organization, deadline, amount_notes, status, url) VALUES
('Guggenheim Fellowship','John Simon Guggenheim Memorial Foundation','2026-09-15','Fellowship stipend','researching','https://www.gf.org'),
('Aaron Siskind Foundation','Individual photographers','2026-05-01','Grant award','researching','https://www.aaronsiskind.org'),
('NYSCA Individual Artists','New York State','2026-01-15','Project grant','researching','https://arts.ny.gov'),
('Getty Images Creative Grants','Getty','2026-03-01','Varies','researching','https://www.gettyimages.com'),
('Magnum Foundation','Magnum Foundation','2026-04-01','Project support','researching','https://www.magnumfoundation.org'),
('Leica Oskar Barnack Award','Leica Camera','2026-02-28','Cash + gear','researching','https://www.leica-camera.com');

INSERT INTO collectives_network (name, region, focus, url) VALUES
('MAPLE','North America','Documentary + art intersection','https://maple.studio'),
('Women Photograph','Global','Editorial access + community','https://www.womenphotograph.org'),
('Diversify Photo','Global','Representation + assignments','https://www.diversify.photo'),
('Native Agency','Global','Indigenous visual sovereignty','https://nativeagency.org'),
('NOOR','Netherlands','Documentary collective','https://www.noorimages.com');

INSERT INTO residency_opportunities (name, location, deadline, status, url) VALUES
('Light Work Artist-in-Residence','Syracuse, NY','2026-07-01','watching','https://www.lightwork.org'),
('Visiting Artist — Headlands','Marin County, CA','2026-09-01','watching','https://headlands.org'),
('MacDowell Fellowship','Peterborough, NH','2026-09-15','watching','https://www.macdowell.org'),
('Banff Visual Arts','Banff, Canada','2026-03-01','watching','https://www.banffcentre.ca');

INSERT INTO career_milestones (title, target_date, status, notes) VALUES
('Squarespace 5-section launch','2026-08-01','planned','Single most urgent career unlock'),
('LensCulture portfolio submission','2026-06-15','planned','Align sequence to thesis arc'),
('Howrah Foundry second trip','2027-01-01','planned','Industrial labor arc completion');

INSERT INTO develop_presets (name, use_case, sort_order, notes) VALUES
('Base — Leica Q3', 'Import default', 1, 'Neutral WB, mild contrast'),
('Sacred interior — warm', 'Churches, temples', 2, 'Shadow detail priority'),
('Industrial — cool structure', 'Foundry / civic brutalism', 3, 'Teal watch in shadows'),
('Street — high acutance', 'Street project', 4, 'Clarity cap discipline'),
('Fan Ho diffuse', 'Fog, rain, soft light', 5, 'Lift shadows gently'),
('Salgado industrial', 'Labor + scale', 6, 'Existing light only'),
('Webb color tension', 'Complex color street', 7, 'Saturation discipline'),
('Web export — sRGB', 'IG / site', 8, '2400px long edge'),
('Competition — sRGB tight', 'Juries', 9, 'Check org limits'),
('Print — inkjet AdobeRGB', 'Fine art inkjet', 10, 'Soft proof'),
('Print — chromogenic', 'C-prints', 11, 'sRGB pipeline'),
('B&W split tone subtle', 'Monochrome thesis', 12, 'Avoid crushed blacks'),
('Archive salvage — X100F', 'Pre-Leica', 13, 'Noise + resolution honest'),
('Client delivery — neutral', 'Editorial clients', 14, 'Conservative processing');

INSERT INTO email_campaign_templates (slot, subject, body, category) VALUES
('Day 1','Why this work now','Open with thesis in one sentence. No flattery. Link to 3 strongest frames.', 'launch'),
('Day 2','The edit logic','Explain sequencing arc in 5 bullets. Mention one influence explicitly.', 'launch'),
('Day 3','Invitation to see the full project','Offer PDF or private gallery. One clear CTA.', 'launch'),
('Day 4','Behind one frame','Pick one image — technical + thesis rationale.', 'story'),
('Day 5','What I am not photographing','Define boundaries — builds trust with serious viewers.', 'story'),
('Day 6','Prints and editions','Edition size, paper, lab. Pricing psychology note.', 'sales'),
('Day 7','Press kit link','Single page: bio, thesis, selected bibliography.', 'sales'),
('Day 8','Competition alignment','Which venue fits thesis — not generic list.', 'outreach'),
('Day 9','Reading list overlap','Connect one book to current edit decisions.', 'learning'),
('Day 10','Work-in-progress honesty','What is unfinished and why that matters.', 'story'),
('Day 11','Studio visit offer','Local collectors — warm, no pressure.', 'sales'),
('Day 12','Industrial arc update','Howrah / labor thesis — progress truthfully.', 'story'),
('Day 13','Sacred spaces ethics','Access, permission, refusal stories.', 'story'),
('Day 14','Street project parallel','Found language — 3 examples or abstain.', 'story'),
('Day 15','Upcoming travel','Cities without revealing exact dates if sensitive.', 'launch'),
('Day 16','Lab proof milestone','Laumont / Bay Photo — process transparency.', 'sales'),
('Day 17','Grant or residency status','Application discipline — no desperation tone.', 'outreach'),
('Day 18','Collector FAQ','Shipping, certificate, framing options.', 'sales'),
('Day 19','What changed this month','Career velocity — blunt.', 'story'),
('Day 20','Close with one ask','Single action: book, print, reply, or pass.', 'launch');

INSERT INTO portfolio_reviews (organizer, event_date, outcome, notes) VALUES
('Photolucida Critical Mass','2025-10-01','Submitted','Track results when released'),
('Local museum curator coffee','2026-02-15','Scheduled','Bring Japan sequence PDF');

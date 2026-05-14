-- Core reference data
INSERT INTO photographer_profile (
  name, location, thesis, career_background, current_rating, market_position, career_stage,
  influences, gear, known_issues, bodies_of_work, competition_targets, website_status
) VALUES (
  'Morley',
  'Reston, Virginia',
  'Private human interiority within monumental civic, sacred, and industrial spaces',
  'Former Corbis stock photography — established professional history for IRS and credibility',
  '7/10 against Aperture/Magnum standard, 8/10 potential',
  'Publishable at boutique press level (Kehrer Verlag, Dewi Lewis)',
  'Established emerging',
  '["Josef Koudelka","Fan Ho","Sebastião Salgado","Sergio Larrain","Graciela Iturbide","Alex Webb"]'::jsonb,
  '{"primary":"Leica Q3 43","considering":"Leica SL3 + 28mm APO-Summicron-SL + 75mm APO-Summicron-SL","archive":"Fuji X100F (multiple countries — salvage project pending)"}'::jsonb,
  '{"tealCast":"Teal cast in shadow areas — HSL Cyan Hue +15 Sat -30 Lum +10, Aqua Hue +10 Sat -25","overProcessing":"Tendency to over-process — flag Clarity above 25, Texture above 30, crushed shadows"}'::jsonb,
  '[
    {"title":"Los Sueños de Poetas","location":"Mexico City","status":"complete"},
    {"title":"Wolves at Bay","location":"San Francisco","status":"complete"},
    {"title":"Before It Fades","location":"Hong Kong","status":"complete"},
    {"title":"The Snake That Swallowed the Elephant","location":"Central America","status":"complete"},
    {"title":"Japan Series","location":"Osaka, Koyasan, Nara, Fukuoka, Kyoto, Tokyo","status":"active"},
    {"title":"Nashville","status":"recent","imageCount":"43, 4 A+ anchors"},
    {"title":"Manhattan / Mid-Atlantic","status":"recent","imageCount":"~29 A/A-"},
    {"title":"Howrah Foundry","location":"Kolkata","status":"in development"},
    {"title":"Street Project","description":"Found language, irony, human indifference","status":"ongoing parallel"}
  ]'::jsonb,
  '["LensCulture","Sony World Photography Awards","POYi","Istanbul Photo Awards","Leica Oskar Barnack Award"]'::jsonb,
  '5-section Squarespace site — launch is single most urgent career unlock'
);

INSERT INTO bodies_of_work (title, location, status, description, image_count) VALUES
('Los Sueños de Poetas','Mexico City','complete','Photobook via Artifact Uprising',0),
('Wolves at Bay','San Francisco','complete','40–50 images',0),
('Before It Fades','Hong Kong','complete','24 images + cover',0),
('The Snake That Swallowed the Elephant','Central America','complete',NULL,0),
('Japan Series','Osaka, Koyasan, Nara, Fukuoka, Kyoto, Tokyo','active',NULL,0),
('Nashville',NULL,'recent','43 images, 4 A+ anchors',43),
('Manhattan / Mid-Atlantic',NULL,'recent','~29 A/A-',29),
('Howrah Foundry','Kolkata','in development','Industrial labor arc',0),
('Street Project',NULL,'ongoing parallel','Found language, irony, human indifference',0);

INSERT INTO reading_list (title, author, category, status, priority, must_read_flag, relevance_note) VALUES
('The Decisive Moment','Henri Cartier-Bresson','History','unread',1,true,'Geometry + humanism baseline for sacred-space positioning'),
('Exiles','Josef Koudelka','Monograph','unread',1,true,'Interiority at the edge of belonging'),
('Workers','Sebastião Salgado','Monograph','unread',1,true,'Direct lineage for Howrah / industrial humanism'),
('The Americans','Robert Frank','History','unread',2,false,'American civic psychology — contrarian sequencing'),
('Camera Lucida','Roland Barthes','Theory','unread',2,false,'Punctum/stadium language for edit discipline'),
('On Photography','Susan Sontag','Theory','unread',3,false,'Ethics guardrails for documentary ambition'),
('The Ongoing Moment','Geoff Dyer','Essays','unread',2,false,'Influences in conversation — sequencing IQ'),
('Ways of Seeing','John Berger','Theory','unread',3,false,'Power in civic and sacred display'),
('Understanding a Photograph','John Berger','Theory','unread',3,false,'Short, sharp calibration prompts'),
('The Nature of Photographs','Stephen Shore','Craft','unread',2,false,'Precision for exhibition printing mindset');

INSERT INTO films_list (title, year, director, subject, platform, category, status, must_watch_flag, relevance_note) VALUES
('City of God',2002,'Fernando Meirelles','Civic violence + density','Criterion','Narrative','unwatched',true,'Pacing chaos + structure — street density psychology'),
('Baraka',1992,'Ron Fricke','Sacred/monumental montage','Apple TV','Nonfiction','unwatched',true,'Sacred scale without dialogue — sequencing gravity'),
('The Salt of the Earth',2014,'Wim Wenders / Juliano Ribeiro Salgado','Salgado','Netflix','Documentary','unwatched',true,'Industrial thesis DNA'),
('Visages Villages',2017,'Agnès Varda / JR','Portrait + place','Kanopy','Documentary','unwatched',false,'Warmth without sentimentality'),
('Manufactured Landscapes',2006,'Jennifer Baichwal','Industrial civic','Tubi','Documentary','unwatched',true,'Industrial civic thesis adjacent'),
('Honeyland',2019,'Tamara Kotevska / Ljubomir Stefanov','Human interiority vs landscape','Apple TV','Documentary','unwatched',false,'Interior human dignity'),
('Fire at Sea',2016,'Gianfranco Rosi','Migration + civic','Kanopy','Documentary','unwatched',false,'Moral scale without sloganeering'),
('Koudelka Shooting Holy Land',2015,'Gilad Baram','Koudelka','Amazon','Documentary','unwatched',true,'Sacred friction on the ground');

INSERT INTO podcasts_list (name, host, platform, category, status, relevance_note) VALUES
('A Small Voice','Ben Smith','Apple Podcasts','Interviews','active','Long-form career arcs — boutique press adjacent'),
('The Candid Frame','Ibarionex Perello','Apple Podcasts','Practice','active','Editing + discipline for serious projects'),
('Photography Matters','Alexandra Dean','Spotify','Culture','active','Contemporary documentary ethics'),
('Vision of Photography','Various','Apple Podcasts','Business','active','Grants, festivals, competitions'),
('The Art of Photography','Ted Forbes','YouTube','History','active','Gear + visual literacy — keep grounded');

INSERT INTO constraints_library (constraint_text, type, difficulty, influences) VALUES
('Shoot only thresholds today — doors, gates, windows, passages, edges between inside and out','thesis','easy','Koudelka'),
('No humans in frame — only evidence of human presence','thesis','medium','Fan Ho'),
('Every frame must contain both the monumental and the intimate simultaneously','thesis','hard','Salgado'),
('Shoot only what will be unrecognizable in 20 years','thesis','medium','Fan Ho'),
('Expose for shadows only — let highlights go','any','medium','Koudelka'),
('Shoot in sequences of three — beginning, middle, end','thesis','medium','Larrain'),
('Only vertical frames today','any','easy','any'),
('Shoot only what you would not normally photograph','any','hard','Arbus'),
('Every frame must contain a light source — window, lamp, candle, opening','thesis','medium','Fan Ho'),
('Shoot at maximum depth of field — f/8 or higher, everything in focus','any','easy','Evans'),
('No post-processing — output as shot, evaluate the capture','any','hard','documentary tradition'),
('Shoot only the periphery — never the obvious subject','street','hard','Winogrand'),
('Every frame must contain ironic text or signage against contrary reality','street','medium','your street project'),
('Shoot only in the first and last 30 minutes of available light','any','medium','Fan Ho'),
('Find one location and shoot it for two full hours without moving','thesis','hard','Koudelka'),
('Shoot only backs — no faces, no fronts','any','medium','any'),
('Every frame must contain both fire and stone or both water and stone','thesis','hard','Salgado'),
('Shoot only what is sacred being treated as ordinary','street','medium','your street project'),
('Never raise the camera above your shoulder','street','easy','street tradition'),
('Shoot only interiors — no exterior frames today','thesis','medium','your thesis'),
('Every frame must contain a figure at the extreme edge of frame','any','medium','Larrain'),
('Shoot only found portraits — people who do not know you are photographing','street','hard','Maier'),
('Every frame must contain at least three planes of depth','any','hard','Webb'),
('Shoot only decay adjacent to grandeur','thesis','medium','your thesis'),
('No color today — convert to monochrome in camera, see only in tone','any','medium','Koudelka'),
('Shoot only what is being used for a purpose other than its design intent','street','medium','your street project'),
('Every frame must contain both old and new — the collision of eras','thesis','easy','documentary tradition'),
('Shoot only from eye level of a seated person','any','easy','any'),
('Find the one frame that summarizes an entire project in a single image','thesis','hard','Larrain'),
('Shoot only what moves — nothing static in any frame','street','medium','Winogrand'),
('Hold a single focal length for the entire walk — no cropping mindset','any','medium','HCB'),
('One shutter release every 10 minutes — patience over hunting','thesis','hard','Koudelka'),
('Photograph only hands — tools, prayer, labor, gesture','thesis','medium','Salgado'),
('No center-weighted compositions — subject must sit off structural center','any','hard','Webb'),
('Every frame must include a written word or glyph in the environment','street','medium','your street project'),
('Shoot only reflected spaces — mirrors, glass, water, polish','thesis','medium','Fan Ho'),
('Maximum four frames per location — force decision','any','hard','Larrain'),
('Shoot only corridors — long axial compression','thesis','medium','Koudelka'),
('Every frame must show weather entering architecture — rain, fog, snow, heat shimmer','any','medium','Fan Ho'),
('No people facing camera — only profiles and backs','street','easy','any'),
('Shoot only the moment after the decisive moment — aftermath','street','hard','Winogrand'),
('Every frame must contain scaffolding, construction, or repair','civic','medium','documentary tradition'),
('Shoot only at the legal boundary of access — doors, ropes, guards visible','thesis','hard','your thesis'),
('One roll-equivalent discipline — 36 frames max for the day','any','hard','film tradition'),
('Photograph only families in public civic space — no isolation trope','thesis','medium','Salgado'),
('Shoot only identical focal plane — zone focus, no AF hunting','any','medium','HCB'),
('Every frame must contain a triangle formed by architecture or shadow','any','hard','Fan Ho'),
('No sky — work under roofs, canopies, vaults','thesis','medium','sacred interiors'),
('Shoot only workers at rest — not heroic labor postures','industrial','medium','Salgado'),
('Every frame must include public transport as civic interior','civic','medium','Larrain'),
('Photograph only the smallest room in the largest building you can access','thesis','hard','your thesis'),
('Shoot only signage that contradicts the scene''s emotional truth','street','medium','your street project'),
('One composition repeated at 15 different locations — typology day','thesis','hard','Becher school'),
('Shoot only through obstacles — fence, window grime, rain-streaked glass','any','medium','Koudelka'),
('Every frame must show two conflicting eras of materials in contact','thesis','medium','your thesis'),
('No eye contact with subjects — prefocus and wait','street','medium','HCB');

INSERT INTO gear_alerts (product, brand, type, status, price, seen, ai_verdict, verdict_reason) VALUES
('Leica SL3', 'Leica', 'body', 'shipping', 'Premium', false, NULL, NULL),
('Hasselblad X2D 100C', 'Hasselblad', 'body', 'available', 'Premium', false, NULL, NULL);

INSERT INTO tasks (title, category, priority, due_date, completed) VALUES
('Ship Squarespace v1 with five sections', 'WEBSITE', 1, CURRENT_DATE, false),
('Select 12 website sequence anchors from Japan Series', 'EDITING', 1, CURRENT_DATE + 3, false),
('LensCulture submission shortlist review', 'SUBMISSION', 2, CURRENT_DATE + 7, false),
('Follow up: lab test print from Laumont', 'BUSINESS', 2, CURRENT_DATE + 5, false),
('Weekly financial reconciliation', 'FINANCIAL', 3, CURRENT_DATE + 2, false);

INSERT INTO submissions (venue, venue_type, deadline, status, fee) VALUES
('LensCulture', 'competition', CURRENT_DATE + 10, 'planning', 35),
('Istanbul Photo Awards', 'competition', CURRENT_DATE + 20, 'planning', 0);

INSERT INTO career_scores (week_of, overall_score, business_score, creative_score, market_score, financial_score, learning_score, ai_narrative)
VALUES (CURRENT_DATE, 72, 68, 74, 70, 65, 73, 'Seed row — replace with weekly AI assessment from FRAME.');

-- Run after curated top 25 insert. Fills ranks 26–500 with placeholders you can edit later.
INSERT INTO locations_500 (
  rank,
  city,
  country,
  region,
  categories,
  thesis_alignment,
  street_potential,
  photographic_legacy,
  visual_uniqueness,
  time_sensitivity,
  difficulty,
  why_shoot_here,
  what_to_shoot,
  photographer_references,
  best_season,
  permit_notes
)
SELECT
  g.n,
  'Location ' || g.n,
  CASE (g.n % 11)
    WHEN 0 THEN 'USA'
    WHEN 1 THEN 'India'
    WHEN 2 THEN 'France'
    WHEN 3 THEN 'Japan'
    WHEN 4 THEN 'Italy'
    WHEN 5 THEN 'Germany'
    WHEN 6 THEN 'UK'
    WHEN 7 THEN 'Spain'
    WHEN 8 THEN 'Brazil'
    WHEN 9 THEN 'Mexico'
    ELSE 'Canada'
  END,
  CASE (g.n % 7)
    WHEN 0 THEN 'South Asia'
    WHEN 1 THEN 'Europe'
    WHEN 2 THEN 'North America'
    WHEN 3 THEN 'South America'
    WHEN 4 THEN 'Middle East'
    WHEN 5 THEN 'Africa'
    ELSE 'Oceania'
  END,
  '["civic","street","sacred"]'::jsonb,
  5 + (g.n % 6),
  5 + ((g.n * 3) % 6),
  5 + ((g.n * 5) % 6),
  5 + ((g.n * 7) % 6),
  CASE (g.n % 4) WHEN 0 THEN 'low' WHEN 1 THEN 'medium' WHEN 2 THEN 'high' ELSE 'critical' END,
  CASE (g.n % 3) WHEN 0 THEN 'low' WHEN 1 THEN 'medium' ELSE 'high' END,
  'Auto-generated planning row. Replace with your curated rationale as you refine The 500.',
  '["Monumental civic spaces","Sacred interiors (permitted)","Industrial edges with human scale"]'::jsonb,
  '["Raghu Rai","Sebastião Salgado","Josef Koudelka"]'::jsonb,
  'Year round — verify seasonality locally',
  'Verify access and permits before travel'
FROM generate_series(26, 500) AS g(n)
ON CONFLICT (rank) DO NOTHING;

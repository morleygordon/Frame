import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = join(__dirname, '..', 'supabase')
mkdirSync(outDir, { recursive: true })
const out = join(outDir, 'seed_locations_26_500.sql')

const regions = [
  'South Asia',
  'Balkans',
  'Caribbean',
  'Caucasus',
  'Eastern Europe',
  'Mediterranean',
  'North America',
  'South America',
  'North Africa',
  'East Africa',
  'Southeast Asia',
  'Western Europe',
  'Northern Europe',
  'Middle East',
  'Oceania'
]

const cities = [
  'Mumbai',
  'Delhi',
  'Lisbon',
  'Porto',
  'Madrid',
  'Barcelona',
  'Lyon',
  'Marseille',
  'Berlin',
  'Hamburg',
  'Warsaw',
  'Krakow',
  'Prague',
  'Budapest',
  'Athens',
  'Thessaloniki',
  'Copenhagen',
  'Stockholm',
  'Oslo',
  'Reykjavik',
  'Dublin',
  'Manchester',
  'Liverpool',
  'Edinburgh',
  'Mexico City',
  'Oaxaca',
  'Bogotá',
  'Lima',
  'Santiago',
  'Buenos Aires',
  'Montevideo',
  'Rio de Janeiro',
  'São Paulo',
  'Tokyo',
  'Kyoto',
  'Seoul',
  'Taipei',
  'Singapore',
  'Bangkok',
  'Hanoi',
  'Sydney',
  'Melbourne',
  'Auckland',
  'Vancouver',
  'Montreal',
  'Toronto',
  'Chicago',
  'New Orleans',
  'Memphis',
  'Santa Fe',
  'Santa Fe',
  'Albuquerque',
  'Denver',
  'Seattle',
  'Portland',
  'Los Angeles',
  'Miami',
  'Boston',
  'Philadelphia',
  'Cleveland',
  'Buffalo',
  'Cincinnati',
  'Minneapolis',
  'Kansas City',
  'St Louis',
  'Dallas',
  'Houston',
  'Austin',
  'Phoenix',
  'Las Vegas',
  'Salt Lake City',
  'Anchorage',
  'Honolulu',
  'Tel Aviv',
  'Jerusalem',
  'Amman',
  'Muscat',
  'Dubai',
  'Abu Dhabi',
  'Doha',
  'Riyadh',
  'Kuwait City',
  'Tehran',
  'Baghdad',
  'Erbil',
  'Casablanca',
  'Marrakesh',
  'Tunis',
  'Algiers',
  'Cape Town',
  'Johannesburg',
  'Nairobi',
  'Lagos',
  'Accra',
  'Dakar',
  'Reykjavik',
  'Reykjavik'
]

function pick(arr, i) {
  return arr[i % arr.length]
}

const rows = []
for (let rank = 26; rank <= 500; rank++) {
  const city = `${pick(cities, rank)} ${rank > 200 ? 'Corridor' : ''}`.trim()
  const country = pick(
    ['USA', 'India', 'France', 'Japan', 'Italy', 'Germany', 'UK', 'Spain', 'Brazil', 'Mexico', 'Canada', 'Australia'],
    rank + 3
  )
  const region = pick(regions, rank + 7)
  const thesis = 5 + (rank % 6)
  const street = 5 + ((rank * 3) % 6)
  const legacy = 5 + ((rank * 5) % 6)
  const visual = 5 + ((rank * 7) % 6)
  const sens = pick(['low', 'medium', 'high', 'critical'], rank)
  const diff = pick(['low', 'medium', 'high'], rank + 1)
  rows.push(
    `(${rank}, '${city.replace(/'/g, "''")}', '${country}', '${region}', '["civic","street"]'::jsonb, ${thesis}, ${street}, ${legacy}, ${visual}, '${sens}', '${diff}', 'Generated seed row for planning filters and mobile testing. Replace with your curated entry when ready.', '["Monumental civic spaces at dawn","Markets and passages","Sacred interiors with permission"]'::jsonb, '["Your thesis references"]'::jsonb, 'Year round', 'Verify permits locally')`
  )
}

const sql = `-- Auto-generated ranks 26–500 (curated placeholders). Re-run: npm run generate:locations
INSERT INTO locations_500 (rank, city, country, region, categories, thesis_alignment, street_potential, photographic_legacy, visual_uniqueness, time_sensitivity, difficulty, why_shoot_here, what_to_shoot, photographer_references, best_season, permit_notes) VALUES
${rows.join(',\n')};
`

writeFileSync(out, sql)
console.log('Wrote', out)

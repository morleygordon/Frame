export const COLLECTOR_TYPES = [
  {
    type: 'Private Collector',
    profile:
      'Affluent professional (40–65), gallery-literate, may own 5–20 prints. Taste-led, not purely investment-led.',
    howTheyFind: ['Instagram (most common at your stage)', 'Gallery shows', 'Collector referrals', 'Reviews', 'AIPAD / Paris Photo'],
    whatTheyNeed: 'Emotional conviction + seriousness signals (press, awards, consistent thesis).',
    averageSpend: '$800–$4,000 at your stage',
    howToApproach: 'Never pitch. Warm DM → full project PDF → studio visit if local.'
  },
  {
    type: 'Institutional Collector',
    profile: 'Museum/university committees — long cycles, below-market checks that compound prestige.',
    howTheyFind: ['Gallery relationships', 'Curators tracking competitions', 'Critical press'],
    whatTheyNeed: 'Clear thesis fit + acquisition justification narrative.',
    averageSpend: '$500–$2,000 cash, high reputational upside',
    howToApproach: 'Gallery or curator introduction — avoid cold asks.'
  },
  {
    type: 'Corporate Collection',
    profile: 'Advisor-led committees — civic-positive narrative preference.',
    howTheyFind: ['Major advisors', 'Galleries', 'art consultants'],
    whatTheyNeed: 'Thesis framed as humanistic civic values — less abrasive edges.',
    averageSpend: '$2,000–$10,000 depending on company scale',
    howToApproach: 'Almost always via gallery representation.'
  }
]

export const MARKET_BENCHMARKS = {
  established_emerging: {
    small: { range: '$600–$1,200', size: '8x10 to 11x14' },
    medium: { range: '$1,200–$2,800', size: '16x20 to 20x24' },
    large: { range: '$2,800–$5,000', size: '24x30 to 30x40' }
  },
  mid_career: {
    small: { range: '$1,500–$3,500' },
    medium: { range: '$3,500–$8,000' },
    large: { range: '$8,000–$18,000' }
  },
  reference_salgado: {
    recent_editions: '$5,000–$25,000',
    vintage_prints: '$15,000–$80,000'
  },
  reference_koudelka: {
    vintage_prints: '$20,000–$150,000'
  }
}

export const calculateEditionPricing = (basePrice, editionSize) => {
  const schedule = []
  for (let i = 1; i <= editionSize; i++) {
    let multiplier = 1
    if (i <= Math.floor(editionSize * 0.4)) multiplier = 1
    else if (i <= Math.floor(editionSize * 0.8)) multiplier = 1.35
    else multiplier = 1.85
    schedule.push({ print: i, price: Math.round((basePrice * multiplier) / 100) * 100 })
  }
  return schedule
}

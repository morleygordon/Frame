export const PHOTOGRAPHER_TIERS = {
  1: [
    {
      id: 'hcb',
      tier: 1,
      name: 'Henri Cartier-Bresson',
      years: '1908–2004',
      nationality: 'French',
      thesis: 'The decisive moment — geometry, humanism, the fraction of a second that makes an image',
      knownFor: 'Cofounded Magnum Photos. Defined street photography as an art form.',
      bestWork: ['The Decisive Moment (1952)', 'Behind the Gare Saint-Lazare', 'The Americans as influence chain'],
      relevanceToYourWork:
        'Geometry coinciding with human presence underpins your sacred-space positioning — study how he anchors figures within monumental rooms.',
      studyPriority: 'essential'
    },
    {
      id: 'salgado',
      tier: 1,
      name: 'Sebastião Salgado',
      nationality: 'Brazilian',
      thesis: 'Industrial labor, migration, and moral argument at planetary scale',
      knownFor: 'Workers, Migrations, Genesis — social documentary as fine art ceiling.',
      bestWork: ['Workers', 'Migrations', 'Genesis', 'Kuwait oil fields'],
      relevanceToYourWork: 'Howrah Foundry descends from Workers — study existing light in industrial interiors.',
      studyPriority: 'essential'
    },
    {
      id: 'koudelka',
      tier: 1,
      name: 'Josef Koudelka',
      nationality: 'Czech / French',
      thesis: 'Exile, edges, ritual time — bodies against impossible histories',
      knownFor: 'Gypsies, Exiles, Chaos, wall-divided landscapes',
      bestWork: ['Exiles', 'Gypsies', 'Invasion 68'],
      relevanceToYourWork: 'Threshold language — doors, walls, ruins — maps directly onto civic/sacred collisions.',
      studyPriority: 'essential'
    },
    {
      id: 'fan-ho',
      tier: 1,
      name: 'Fan Ho',
      nationality: 'Chinese',
      thesis: 'Hong Kong as noir theater — chiaroscuro modernism',
      knownFor: 'Approaching Shadow, Hong Kong Yesterday',
      bestWork: ['The Living Theatre', 'Hong Kong Memoir'],
      relevanceToYourWork: 'Diffuse light discipline for your interior tonal control — antidote to over-processing.',
      studyPriority: 'essential'
    },
    {
      id: 'larrain',
      tier: 1,
      name: 'Sergio Larrain',
      nationality: 'Chilean',
      thesis: 'Psychological street — strangeness as moral fact',
      knownFor: 'Valparaíso, London, religious intuition without spectacle',
      bestWork: ['Valparaíso', 'El rectángulo en la mano'],
      relevanceToYourWork: 'Edges of the sacred without cliché — compressive framing for your street parallel.',
      studyPriority: 'important'
    },
    {
      id: 'iturbide',
      tier: 1,
      name: 'Graciela Iturbide',
      nationality: 'Mexican',
      thesis: 'Ritual lives — indigenous modernity as poetry',
      knownFor: 'Juchitán, birds, funerals as cosmology',
      bestWork: ['Juchitán de las mujeres', 'Los que viven en la arena'],
      relevanceToYourWork: 'Los Sueños de Poetas shares this lineage — ritual interiority without exploitation.',
      studyPriority: 'important'
    },
    {
      id: 'webb',
      tier: 1,
      name: 'Alex Webb',
      nationality: 'American',
      thesis: 'Heat, color, and tension as narrative pressure',
      knownFor: 'The Suffering of Light, cross-border Americas',
      bestWork: ['Istanbul: City of a Hundred Names', 'The Suffering of Light'],
      relevanceToYourWork: 'Color street that still respects thesis — use sparingly as counterweight, not default.',
      studyPriority: 'important'
    },
    {
      id: 'evans',
      tier: 1,
      name: 'Walker Evans',
      nationality: 'American',
      thesis: 'American vernacular as sober fact',
      knownFor: 'FSA work, Let Us Now Praise Famous Men',
      bestWork: ['American Photographs', 'Subway Portraits'],
      relevanceToYourWork: 'Civic interior factuality — calibration against melodrama in industrial frames.',
      studyPriority: 'worth knowing'
    }
  ],
  2: [
    {
      id: 'grannan',
      tier: 2,
      name: 'Katy Grannan',
      nationality: 'American',
      thesis: 'Portrait as social document under harsh western light',
      studyPriority: 'important'
    },
    {
      id: 'dijkstra',
      tier: 2,
      name: 'Rineke Dijkstra',
      nationality: 'Dutch',
      thesis: 'Vulnerable frontality — time in a single posture',
      studyPriority: 'important'
    },
    {
      id: 'gursky',
      tier: 2,
      name: 'Andreas Gursky',
      nationality: 'German',
      thesis: 'Global systems as abstract civic sublime',
      studyPriority: 'worth knowing'
    }
  ],
  3: [
    {
      id: 'tier3-a',
      tier: 3,
      name: 'Contemporary documentary cohort',
      nationality: 'Various',
      thesis: 'Long-form book makers testing boutique press edges',
      studyPriority: 'worth knowing'
    }
  ],
  4: [
    {
      id: 'tier4-a',
      tier: 4,
      name: 'Emerging thesis photographers',
      nationality: 'Various',
      thesis: 'Sacred/industrial hybrids in festival circuits',
      studyPriority: 'worth knowing'
    }
  ]
}

export const allPhotographers = () =>
  [...PHOTOGRAPHER_TIERS[1], ...PHOTOGRAPHER_TIERS[2], ...PHOTOGRAPHER_TIERS[3], ...PHOTOGRAPHER_TIERS[4]]

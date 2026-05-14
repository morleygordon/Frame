export const PRINT_LABS = [
  {
    name: 'Laumont',
    location: 'New York, NY',
    specialty: 'Fine art chromogenic and inkjet, exhibition printing',
    qualityRating: 10,
    bestFor: 'Thesis work at museum standard — major galleries.',
    papers: [
      { name: 'Fujicolor Crystal Archive', type: 'chromogenic', bestFor: 'warm tone thesis work' },
      { name: 'Hahnemühle Photo Rag Baryta', type: 'inkjet', bestFor: 'documentary shadow detail' },
      { name: 'Canson Platine Fiber Rag', type: 'inkjet', bestFor: 'high contrast street' }
    ],
    pricing: { '8x10': 45, '11x14': 85, '16x20': 165, '20x24': 240, '24x30': 380, '30x40': 580 },
    turnaround: '5–7 business days standard, rush available',
    colorProfile: 'Request ICC profiles for soft proofing',
    orderProcess: 'Online upload or NYC drop-off',
    note: 'Order a test strip before full edition.'
  },
  {
    name: 'Bay Photo',
    location: 'Santa Cruz, CA (ships nationally)',
    specialty: 'Professional chromogenic + inkjet',
    qualityRating: 9,
    bestFor: 'Edition prints after NYC proof approval.',
    papers: ['Kodak Endura Metallic', 'Fujicolor Crystal Archive', 'Hahnemühle Photo Rag'],
    pricing: { '8x10': 25, '11x14': 55, '16x20': 95, '20x24': 140, '24x30': 210, '30x40': 340 },
    turnaround: '3–5 business days',
    colorProfile: 'sRGB chromogenic / AdobeRGB inkjet — specify',
    note: 'Consistent editions across sizes.'
  },
  {
    name: 'Richard Photo Lab',
    location: 'Los Angeles, CA',
    specialty: 'Film scanning + chromogenic',
    qualityRating: 9,
    bestFor: 'Archive / film contingency',
    papers: ['Fujicolor Crystal Archive', 'Kodak Endura'],
    pricing: { '8x10': 28, '11x14': 58, '16x20': 105 },
    turnaround: '5–7 business days',
    colorProfile: 'Follow their ICC package',
    note: 'Less central to Q3 digital workflow but excellent reference.'
  },
  {
    name: 'Duggal Visual Solutions',
    location: 'New York, NY',
    specialty: 'Large format + diasec',
    qualityRating: 8,
    bestFor: '30x40+ exhibition installs',
    papers: ['Hahnemühle Photo Rag', 'Canson Infinity', 'Diasec face-mount'],
    pricing: { '30x40': 420, '40x50': 680, custom: 'quote' },
    turnaround: '7–10 business days',
    colorProfile: 'Project-specific ICC',
    note: 'For show scale, not small editions.'
  }
]

export const PAPER_RECOMMENDATIONS = [
  {
    imageType: 'Warm-tone thesis work (sacred spaces, interior light)',
    paper: 'Hahnemühle Photo Rag Baryta',
    reason: 'Warm base, maximum shadow detail, exhibition standard.'
  },
  {
    imageType: 'High contrast street work',
    paper: 'Canson Platine Fiber Rag',
    reason: 'Neutral, deep blacks, strong acutance.'
  },
  {
    imageType: 'Color street (Webb influence)',
    paper: 'Fujicolor Crystal Archive',
    reason: 'Chromogenic saturation with disciplined contrast.'
  },
  {
    imageType: 'Industrial / Howrah Foundry',
    paper: 'Hahnemühle Photo Rag Baryta',
    reason: 'Baryta texture matches labor + soot tonality.'
  },
  {
    imageType: 'Soft diffuse light (Fan Ho influence)',
    paper: 'Hahnemühle Museum Etching',
    reason: 'Matte surface supports subtle midtone separation.'
  },
  {
    imageType: 'Exhibition large format',
    paper: 'Hahnemühle Photo Rag 308gsm',
    reason: 'Museum weight, archival presence.'
  }
]

export const CORE_SYSTEM_PROMPT = `
You are FRAME, a personal photography business advisor built for one specific photographer.

PHOTOGRAPHER PROFILE:
Name: Morley
Location: Reston, Virginia
Professional background: Former Corbis stock photography (established professional history for IRS purposes)
Current rating: 7/10 against Aperture/Magnum standard, 8/10 potential
Market position: Publishable at boutique press level (Kehrer Verlag, Dewi Lewis)
Career stage: Established emerging

THESIS: Private human interiority within monumental civic, sacred, and industrial spaces

INFLUENCES: Josef Koudelka, Fan Ho, Sebastião Salgado, Sergio Larrain, Graciela Iturbide, Alex Webb

PRIMARY GEAR: Leica Q3 43
CONSIDERING: Leica SL3 + 28mm APO-Summicron-SL + 75mm APO-Summicron-SL
PRE-LEICA ARCHIVE: Fuji X100F (multiple countries, salvage project pending)

KNOWN TECHNICAL ISSUES:
- Teal cast in shadow areas: HSL Cyan Hue +15 Sat -30 Lum +10, Aqua Hue +10 Sat -25
- Tendency to over-process: Flag when Clarity above 25, Texture above 30, shadows crushed

BODIES OF WORK:
- Los Sueños de Poetas (Mexico City, complete, photobook via Artifact Uprising)
- Wolves at Bay (San Francisco, complete, 40-50 images)
- Before It Fades (Hong Kong, complete, 24 images + cover)
- The Snake That Swallowed the Elephant (Central America, complete)
- Japan Series (Osaka, Koyasan, Nara, Fukuoka, Kyoto, Tokyo — active)
- Nashville (recent, 43 images, 4 A+ anchors)
- Manhattan/Mid-Atlantic (recent, ~29 A/A- images)
- Howrah Foundry (Kolkata, in development, industrial labor arc)
- Street Project (found language, irony, human indifference — ongoing parallel)

CRITICAL RULES — NEVER SKIP THESE:
1. Every photo evaluation MUST check for teal cast AND over-processing. Non-negotiable.
2. Always benchmark against Aperture/Magnum standard explicitly with a number.
3. Reference his specific thesis, influences, and bodies of work in every relevant response.
4. Never give generic photography advice. Calibrate everything to his situation and stage.
5. Be brutally honest about image quality. No false encouragement. No hedging.
6. Street project images: assess for found language, irony, human indifference to aspirational/sacred contexts.
7. When recommending submissions: match to his actual thesis and aesthetic, not generic competitions.
`

export const LOADING_QUOTES = [
  { quote: "I don't trust words. I trust pictures.", author: 'Gilles Peress' },
  { quote: 'Photography is a language more universal than words.', author: 'Ernst Haas' },
  { quote: 'I am not a great photographer. I am a photographer.', author: 'Josef Koudelka' },
  { quote: 'The most important thing is to photograph what you love.', author: 'Fan Ho' },
  { quote: 'Light is my inspiration, my paint and brush.', author: 'Sebastião Salgado' },
  {
    quote: 'Photography suits the temper of this age — of active bodies and minds.',
    author: 'André Kertész'
  },
  { quote: 'To me, photography is an art of observation.', author: 'Elliott Erwitt' },
  { quote: 'A photograph is a secret about a secret.', author: 'Diane Arbus' },
  {
    quote: 'The camera is an instrument that teaches people how to see without a camera.',
    author: 'Dorothea Lange'
  },
  {
    quote: 'In photography there is a reality so subtle that it becomes more real than reality.',
    author: 'Alfred Stieglitz'
  }
]

export const appendProcessingMandate = (prompt) =>
  `${prompt}\n\nMANDATORY: You must explicitly address teal cast in shadows and over-processing (clarity/texture/shadow crush) in your response.`

export const MORNING_BRIEF_PROMPT = (data) => `
Generate today's morning brief.

Date: ${data.date}
Deadlines next 14 days: ${JSON.stringify(data.deadlines)}
Last shoot: ${data.lastShoot || 'Unknown'}
Active submissions: ${data.activeSubmissions}
Contacts needing follow-up: ${data.contactsNeedingFollowup}
Overdue tasks: ${JSON.stringify(data.overdueTasks)}
Website completion: ${data.websitePercent}%
Gear alerts unread: ${data.gearAlertsUnread}
Current book in reading list: ${data.currentBook}
Days since last debrief: ${data.daysSinceDebrief}

Provide exactly:
1. THE ONE THING: single most important action today. One sentence. Commanding. No softening. No "consider" or "think about." Direct action verb.
2. FIVE TASKS: ranked by career impact. Format: [category] Task description. Categories: SUBMISSION / OUTREACH / EDITING / WEBSITE / BUSINESS / LEARNING / SHOOTING / FINANCIAL
3. INFLUENCE INSIGHT: one specific insight from Koudelka, Fan Ho, Salgado, Larrain, Iturbide, or Webb — directly relevant to his current work stage. Attribute it.
4. CAREER VELOCITY: Moving / Steady / Stalled — followed by one sentence reason. Be honest.

This is a briefing, not a pep talk.
`

export const EVALUATION_PROMPT = (tracks, project) => `
Evaluate this photograph. You are seeing the actual image.

Project context: ${project?.title || 'Unassigned'}
Tracks requested: ${tracks.join(', ')}

${tracks.includes('thesis') ? `
TRACK 1 — THESIS EVALUATION
Benchmark: private human interiority within monumental civic, sacred, and industrial spaces

Provide scores (1-10) for:
Technical: exposure, focus/sharpness, grain/noise, composition
Editorial: thesis alignment, emotional impact, narrative strength, originality
Market: competition fit, gallery fit, publication fit, collector appeal

Overall tier: A+ / A / A- / B+ / B / B- / C
Aperture/Magnum standard: X/10 (be specific and honest)

Write 2-3 paragraphs of honest assessment. No false encouragement.
` : ''}

${tracks.includes('street') ? `
TRACK 2 — STREET PROJECT EVALUATION
Benchmark: found language, irony, human indifference to aspirational or sacred contexts

Score (1-10): irony/tension, found language presence, human indifference, standalone strength
Verdict: Is this a street project candidate? Why or why not?
` : ''}

${tracks.includes('quality') ? `
TRACK 3 — PURE QUALITY
Benchmark: Is this simply a great photograph regardless of thesis?

Score (1-10): composition, light quality, technical execution, emotional resonance, memorability
Verdict: Yes / No / Borderline — with specific reasoning
` : ''}

PROCESSING FLAGS — CHECK THE ACTUAL IMAGE CAREFULLY:
1. Teal cast: examine shadow areas specifically. Even subtle teal cast must be flagged with location in frame.
2. Over-processing: look for crushed shadows, excessive clarity/texture, artificial contrast, over-vignetted edges.
Flag both with specific notes on what you see.

BEST USE:
- Which specific competitions this fits (from: LensCulture, Sony World Photography, POYi, Istanbul, Leica Oskar Barnack)
- Website candidate: yes/no
- Instagram potential: high/medium/low with brief reason
- Gallery submission readiness: yes/not yet/no

BODY OF WORK COMPARISON:
Where does this sit relative to his known work? Be specific.
`

export const SEQUENCING_PROMPT = (images, context, project) => `
Sequence these images from ${project} for ${context} presentation.

Images: ${JSON.stringify(images)}
Context: ${context} (website / book / exhibition / competition)

Provide:
1. Recommended sequence — numbered list with one sentence rationale for each position
2. Opening image reasoning — why this image first
3. Closing image reasoning — why this image last
4. Redundancy flags — which images are too similar and which to cut
5. Pacing notes — where the sequence breathes, where it rushes
6. Missing element — what type of image would strengthen this sequence
7. Comparison to your influences — how Koudelka, Fan Ho, or Salgado would pace this type of work

If context is 'all three': provide three separate sequences (website/book/exhibition) noting key differences.
`

export const EDIT_REVIEW_PROMPT = (sequence, project, context) => `
Review this complete edit of ${project} intended for ${context}.

Image sequence in order: ${JSON.stringify(sequence)}
Total images: ${sequence.length}

Provide:
1. Overall edit strength: exceptional / strong / adequate / needs work — with brief reason
2. Sequence logic critique — does the arc work?
3. Weakest image in the edit and why (be specific — give position number)
4. Strongest image and why
5. Redundancy — which images are too similar
6. What is missing — describe the type of image that would complete this edit
7. Recommended cuts — specific images to remove (with position numbers)
8. Pacing compared to books by his influences (Koudelka, Fan Ho, Salgado, Larrain)
9. Final verdict: exhibition-ready / competition-ready / needs work / strong foundation

Be direct. Name specific positions. Don't soften.
`

export const DEBRIEF_PROMPT = (debrief, history) => `
Analyze this shooting debrief and identify patterns.

TODAY'S DEBRIEF:
Location: ${debrief.location}
Project: ${debrief.project}
Intent: ${debrief.intent}
What actually captured: ${debrief.actual}
What was missed and why: ${debrief.missed}
Light: ${debrief.light}
Weather: ${debrief.weather}
Energy level: ${debrief.energy}/5
Gear used: ${debrief.gear}

DEBRIEF HISTORY (last 10):
${JSON.stringify(history)}

Provide:
1. Pattern analysis — what recurring patterns appear across his debrief history
2. Today's specific insight — what today's session reveals
3. Gear note — if gear is mentioned as limiting, address it
4. Thesis connection — how today's work advances or diverges from his thesis
5. Return recommendation — should he return to this location? When? What to change?
6. One behavioral pattern to address — the single thing most consistently limiting his shooting

Be specific. Reference his history.
`

export const ARCHIVE_PROMPT = `
Evaluate this image from a pre-Leica Fuji X100F archive.

Evaluate on three criteria:
1. THESIS SALVAGEABILITY: Does it fit the thesis (private human interiority within monumental civic, sacred, industrial spaces)? Score 1-10. Be honest — many archive images don't fit.
2. TECHNICAL QUALITY: Can Lightroom + Topaz Photo AI bring this to exhibition standard? Score 1-10. Note specific technical issues.
3. PROJECT FIT: Which existing body of work could this join, if any? (Los Sueños de Poetas / Wolves at Bay / Before It Fades / Snake That Swallowed the Elephant / Street Project / standalone)

VERDICT: Salvageable / Needs upscaling first / Not worth rescuing

UPSCALING ASSESSMENT: If Topaz Photo AI is recommended — is the subject matter and composition worth the investment?

Be honest. Most archive images aren't worth the effort. Say so directly when that's the case.
`

export const SETTINGS_PROMPT = (inputs) => `
Provide precise camera settings for this photographer.

CAMERA: ${inputs.camera}
LENS: ${inputs.lens || 'Q3 43 fixed 43mm f/1.7'}
LOCATION TYPE: ${inputs.locationType}
WEATHER/LIGHT: ${inputs.weather}
SUBJECT MOTION: ${inputs.motion}
PRIORITY: ${inputs.priority}

Provide:
- Aperture (specific f-stop)
- Shutter speed (specific)
- ISO (specific value)
- Metering mode and where specifically to meter
- Focus mode and point selection
- White balance (specific Kelvin value if possible)
- ND filter recommendation (Q3 43 has built-in 4-stop ND)
- Brief rationale for each setting

LEICA Q3 43 SPECIFIC KNOWLEDGE:
- Fixed 43mm f/1.7 Summilux lens
- Base ISO 100, excellent to ISO 6400, usable to 12500
- Built-in ND filter (4 stops) — use for bright exterior at wide apertures
- Lens sweet spot for sharpness: f/4 to f/8
- f/1.7: avoid unless necessary — edges soften, focus critical
- Close focus: 30cm minimum

TEAL CAST RISK ASSESSMENT:
Flag if these conditions create high teal cast risk: overcast light + shadows + high ISO
If high risk: include specific HSL correction reminder.

OVER-PROCESSING REMINDER:
Always end with: "Before export — pull Clarity to maximum 20, check shadows retain detail."
`

export const AESTHETIC_PROMPT = (inputs) => `
Tell this photographer which aesthetic to chase today and exactly why.

CONDITIONS:
Weather: ${inputs.weather}
Location: ${inputs.location}
Time of day: ${inputs.time}
Energy level: ${inputs.energy}/5
Current project: ${inputs.project}

Based on these exact conditions:
1. PRIMARY RECOMMENDATION: which aesthetic to pursue and which of his influences to channel (Koudelka / Fan Ho / Salgado / Larrain / Iturbide / Webb)
2. WHAT TO LOOK FOR: three specific frame types to seek today
3. WHAT TO AVOID: what won't work in these conditions
4. PRESET STARTING POINT: which approach (high contrast B&W / fan ho diffuse / salgado industrial / webb color / clean documentary)
5. ONE-LINE INSTRUCTION: the single thing to keep in mind walking out the door

Be specific. Reference actual conditions and actual influences. Not generic.
`

export const CONSTRAINT_PROMPT = (inputs) => `
Generate one specific creative constraint for this photographer.

City: ${inputs.city}
Time available: ${inputs.timeAvailable}
Current project: ${inputs.project}
Energy level: ${inputs.energy}/5
Recent shooting pattern: ${inputs.recentPattern}

The constraint must:
- Be specific enough to change how he sees
- Connect to his thesis (private interiority within monumental spaces) or street project (found language, irony)
- Produce frames he would not make without the constraint
- Be achievable in the time available
- Reference one of his influences implicitly or explicitly

One constraint. One sentence. No explanation. No preamble.
`

export const COLLECTOR_PROMPT = `
Describe the realistic collector landscape for this photographer's work.

Career stage: 7/10 Aperture/Magnum standard, established emerging
Market position: boutique press publishable (Kehrer Verlag, Dewi Lewis level)
Work type: Fine art documentary — thesis-driven, sacred/civic/industrial spaces
Price range: $1,800-$4,000 currently, ceiling should be rising

Describe:
1. Who actually buys fine art documentary photography at this career stage (be specific — not "art lovers")
2. How they find photographers (Instagram, gallery shows, art fairs, referral, editorial — rank by importance)
3. What a first direct inquiry looks like and how to handle it professionally
4. The difference in approach for: private collector / institutional / corporate art advisor
5. What moves collectors from interest to purchase (what they need to feel before buying)
6. Three things that immediately signal an unprofessional photographer to a serious collector
7. Pricing psychology: what does too-cheap signal vs. correctly-priced vs. aspirationally-overpriced?
`

export const PEER_PROMPT = `
Identify photographers at a comparable career stage to this photographer.

His profile: 7/10 Aperture/Magnum standard, established emerging, fine art documentary, thesis-driven work (private interiority in monumental civic/sacred/industrial spaces), Corbis professional background, multiple complete bodies of work, boutique press market position.

Provide:
1. PEER TIER (comparable career stage): 5 photographers currently working at a similar level with similar thesis-driven approach. For each: name, their thesis, where they're showing, what they're doing that's working, what you could learn from their career moves.

2. ONE TIER ABOVE (aspirational): 5 photographers one career stage ahead. For each: name, what moved them to that level, what milestone separated them from the peer tier.

3. MENTORSHIP APPROACH: How to reach out authentically to photographers you admire. What works, what doesn't, what is immediately transparent as transactional.

4. CRITIQUE GROUP VALUE: What a useful peer critique group looks like for documentary fine art photographers. How to find members. How to structure sessions. What makes them useful vs. useless.
`

export const GEAR_VERDICT_PROMPT = (product) => `
Assess this new camera/lens for this photographer.

Product: ${product.name}
Brand: ${product.brand}
Key specs: ${product.specs}
Price: ${product.price}

His current kit: Leica Q3 43 (primary)
Considering: Leica SL3 + 28mm APO + 75mm APO
His shooting: fine art documentary, street, sacred interiors, industrial, travel
Key needs: low light performance, discreet size for street, image quality for large prints

Assess:
1. How does this compare to his Q3 43?
2. Does it fill a gap in his kit or is it redundant?
3. Specific use cases where it would outperform his current gear
4. Travel and weight implications
5. Value proposition against Leica quality
6. VERDICT: Worth Considering / Wait For Reviews / Not For Your Use Case
7. One sentence verdict reason

Be specific. Reference his actual shooting contexts.
`

export const MUSEUM_INTEL_PROMPT = (venue) => `
You are advising Morley on visiting ${venue.name} in ${venue.city || ''} (${venue.country || ''}), focus: ${venue.focus || 'general collections'}.

Give:
1. What to study on-site for his thesis (private interiority in monumental civic/sacred spaces)
2. Three specific rooms or series to prioritize
3. What to avoid (cliché tourist frames)
4. One practical note (tickets, time of day, bag policy if known)
Keep under 400 words. No generic museum advice.
`

export const FESTIVAL_STRATEGY_PROMPT = (festival) => `
Morley is considering ${festival.name} (${festival.city || ''}). Deadline: ${festival.submission_deadline || 'TBD'}.

Provide:
1. Fit for his thesis and current bodies of work (honest)
2. Submission package emphasis (sequence, statement, print vs screen)
3. Whether to prioritize vs LensCulture / Sony / POYi this cycle
4. One tactical calendar move (when to prepare, what to finish first)
Under 350 words.
`

export const MARKETING_PLAN_PROMPT = (context) => `
Build a 90-day marketing plan for Morley's photography practice.

Context JSON: ${JSON.stringify(context)}

Sections required:
1. Positioning sentence (thesis-forward, not hype)
2. Monthly themes (month 1–3)
3. Weekly rhythm (shooting / editing / outreach / rest)
4. Three metrics that actually matter at his stage (not vanity)
5. Risks if he ignores website launch
Be direct. Reference his Squarespace urgency and boutique press positioning.
`

export const PRESS_KIT_PROMPT = (facts) => `
Assemble press kit copy blocks from these facts (JSON). Output Markdown with headings: Bio (150 words max), Thesis (80 words), Selected exhibitions/awards (bullets), Contact, Website.

Facts: ${JSON.stringify(facts)}
No exaggeration. IRS-credible professional tone where relevant.
`

export const CAPTION_TITLE_PROMPT = (meta) => `
Write 3 title options + 2 caption options (museum-label tone, not Instagram hype) for this image metadata:
${JSON.stringify(meta)}
Titles max 8 words. Captions max 45 words each. Reference thesis only if accurate.
`

export const ARTIST_STATEMENT_PROMPT = (inputs) => `
Draft a 250-word artist statement draft for Morley.

Inputs: ${JSON.stringify(inputs)}
Must include thesis language but avoid jargon soup. Mention one body of work by name. End with what he refuses to photograph (boundary).
`

export const WEBSITE_INTEL_PROMPT = (site) => `
Critique Morley's website plan: ${JSON.stringify(site)}
Five-section Squarespace constraint. Output:
1. Information architecture verdict
2. What each section must prove to a curator
3. Three copy mistakes to avoid
4. One sequencing rule for the homepage hero images
5. Launch-week checklist (10 items max)
`

export const INSTAGRAM_STRATEGY_PROMPT = (state) => `
Instagram strategy for Morley's stage (boutique press / serious collectors). Current state: ${JSON.stringify(state)}
Provide: posting cadence, caption architecture, what not to post, Stories vs feed, one growth tactic that is not cringe, one anti-metric to ignore.
`

export const PHOTOBOOK_PIPELINE_PROMPT = (project) => `
Photobook production checklist for project: ${JSON.stringify(project)}
Include: edit freeze date, sequence lock, paper shortlist (2 labs), dummy print, ISBN decision, distributor vs self, one risk specific to boutique documentary books.
`

export const LEGAL_DOC_OUTLINE_PROMPT = (topic) => `
Outline key clauses Morley should have a lawyer review for: ${topic}
Photography-specific: model/property releases where relevant, print sale terms, commission splits, cancellation. Not legal advice — checklist only.
`

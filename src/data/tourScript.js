/**
 * Declarative multi-stop guided tour script across all 11 InteractUp routes.
 * Ordered cleanly along the primary InteractUp narrative flow:
 * Home -> Immersion -> Speak Booth -> Gallery -> Streak -> Circles -> Announcements -> Committee -> Startup -> Mind Nutrients -> Impact & Partners
 *
 * Each stop binds to an explicit `data-tour-stop="<stopId>"` attribute on the visible feature/region,
 * pairs a readable UI caption with a conversational spoken narration script (free of awkward symbols),
 * and stays completely truthful to verified content on interactup.in.
 */

export const TOUR_ROUTES_ORDER = [
  'home',
  'immersion',
  'booth',
  'gallery',
  'streak',
  'circles',
  'announcements',
  'committee',
  'startup',
  'nutrients',
  'impact',
]

export const TOUR_STOPS = [
  // ── 01. HOME LOUNGE ──────────────────────────────────────────────────────────
  {
    id: 'home-hero',
    route: 'home',
    routeNumber: '01',
    routeLabel: 'Home Lounge',
    stepTitle: 'Mission & Entry Paths',
    kind: 'Page Overview',
    actionHint: 'Click Quick Jump (Ctrl+K) or switch the 4 goal cards on the right.',
    caption:
      'InteractUp is a free, peer-led public speaking and student leadership community serving 5,000+ students across 45+ colleges. Use the path switcher on the right or press Ctrl+K anytime to jump across the platform.',
    spokenScript:
      'Welcome to InteractUp, a free student-led public speaking and leadership community connecting over five thousand students across forty-five colleges. Right here on the home page, you can inspect our core mission, browse the four starting goal cards on the right, or press Control K to jump directly to any page.',
  },
  {
    id: 'home-journey',
    route: 'home',
    routeNumber: '01',
    routeLabel: 'Home Lounge',
    stepTitle: '4-Stage Growth Progression',
    kind: 'Feature Spotlight',
    actionHint: 'Select Stages 01–04 on the left to trace the member journey.',
    caption:
      'Follow how a nervous beginner grows step by step: entering a zero-ego room, practicing 30-second rounds, climbing the pause-safe Streak Ladder, and eventually launching campus chapters or startups.',
    spokenScript:
      'This interactive progression tracker shows how members typically grow inside InteractUp. You begin with zero-fee open rooms, build speaking reflexes in four-person coaching batches, keep momentum on the streak ladder, and step into founding startups or campus leadership roles.',
  },
  {
    id: 'home-showcases',
    route: 'home',
    routeNumber: '01',
    routeLabel: 'Home Lounge',
    stepTitle: 'Active Programs & Tool Links',
    kind: 'Interactive Hub',
    actionHint: 'Explore upcoming sessions or jump straight into Speak Booth & Streak Arena.',
    caption:
      'From live weekend impromptu debates and Connect Circle wellness mixers to interactive practice apps like Speak Booth and Mind Nutrients, every pathway sits one click away.',
    spokenScript:
      'Right below the journey tracker, you can jump straight into live weekend debate sessions, wellness mixers, or launch interactive tools such as the thirty-second Speak Booth, Streak Arena, Startup Launchpad, and Mind Nutrients.',
  },

  // ── 02. UNIVERSITY IMMERSION ─────────────────────────────────────────────────
  {
    id: 'immersion-overview',
    route: 'immersion',
    routeNumber: '02',
    routeLabel: 'University Immersion',
    stepTitle: 'New Delhi Experiential Framework',
    kind: 'Page Overview',
    actionHint: 'Review the 4-stage experiential learning cycle built for Deans & Faculty.',
    caption:
      'Built for universities and placement cells, this multi-day New Delhi program places cohorts of 20+ students into live market simulations, facilitated debriefs, and 360-degree behavioral observation.',
    spokenScript:
      'Next is the University Immersion Program in New Delhi. Designed for colleges, deans, and placement teams, it runs customizable two to seven day cohorts where students learn through applied simulations, expert debriefs, and structured behavioral observation across twelve core competencies.',
  },
  {
    id: 'immersion-games',
    route: 'immersion',
    routeNumber: '02',
    routeLabel: 'University Immersion',
    stepTitle: 'Delhi Market & 10 Mind Games Explorer',
    kind: 'Interactive Tool',
    actionHint: 'Filter Strategy, Leadership, or Technical games and click any title to inspect.',
    caption:
      'Students multiply starting seed money inside the Real Delhi Market Challenge while earning InteractUp Credits across 10 curated business, negotiation, crisis, and quantitative mind games.',
    spokenScript:
      'Here is one of the highlights: the Real Delhi Market Challenge and our interactive ten-game explorer. Teams test real-world pricing, negotiation, and crisis decisions under time pressure. You can filter the games by strategy, leadership, or technical focus to inspect each format.',
  },
  {
    id: 'immersion-estimator',
    route: 'immersion',
    routeNumber: '02',
    routeLabel: 'University Immersion',
    stepTitle: 'Cohort Budget Estimator & Proposal',
    kind: 'Interactive Tool',
    actionHint: 'Drag the student slider and duration buttons for an instant INR estimate.',
    caption:
      'Institutions can calculate baseline cohorts starting at ₹3,000 per student per day (accommodation, meals, facilitation & sightseeing included) and generate a WhatsApp inquiry brief in seconds.',
    spokenScript:
      'At the bottom of Immersion sits the Cohort Budget Estimator. Faculty coordinators can drag the student slider, pick between two and seven days, view live per-student and total rupee estimates, and submit a custom proposal directly to our coordinator team on WhatsApp.',
  },

  // ── 03. SPEAK BOOTH ──────────────────────────────────────────────────────────
  {
    id: 'booth-console',
    route: 'booth',
    routeNumber: '03',
    routeLabel: 'Speak Booth',
    stepTitle: '30-Second Live Practice & Judges Demo',
    kind: 'Interactive Tool',
    actionHint: 'Try Start 30s Challenge with mic, or click Judges Demo Take if muted.',
    caption:
      'Practice speaking spontaneously for 30 seconds against a live microphone waveform, shuffle 12 Gen-Z prompts, or click Judges Demo Take on a muted laptop to watch real diagnostics work live.',
    spokenScript:
      'This is the thirty-second Speak Booth, built to dissolve stage hesitation through real thirty-second reps. You can draw a random prompt, speak aloud against the live microphone waveform, or click Judges Demo Take on a muted device to test the entire transcription and scoring pipeline safely.',
  },
  {
    id: 'booth-rubric',
    route: 'booth',
    routeNumber: '03',
    routeLabel: 'Speak Booth',
    stepTitle: 'Pacing Diagnostics & PNG Score Card',
    kind: 'Feature Spotlight',
    actionHint: 'After finishing a round, export a 1200×630 PNG Score Card or share on WhatsApp.',
    caption:
      'Speak Booth tracks words per minute, filler habits like "um" or "actually," and topic coherence completely inside your browser, then exports a shareable PNG diagnostic scorecard.',
    spokenScript:
      'Notice how transparent the feedback stays: nothing is uploaded to an InteractUp audio server. Once your thirty seconds wrap up, you get your speaking pace in words per minute, counted filler habits, on-topic feedback, and a downloadable PNG score card ready to share.',
  },

  // ── 04. GALLERY ──────────────────────────────────────────────────────────────
  {
    id: 'gallery-controls',
    route: 'gallery',
    routeNumber: '04',
    routeLabel: 'Gallery',
    stepTitle: 'Filterable Live Community Archive',
    kind: 'Page Overview',
    actionHint: 'Switch between Leader Talks, Debates, Video Reels, and Workshops.',
    caption:
      'Browse 19 curated moments spanning executive firesides from leaders at Bain, Paytm, and Volvo alongside Just-A-Minute reels, mock press debates, and offline Bangalore meetups.',
    spokenScript:
      'Welcome to the Live Experience Gallery. Everything here comes from real community events, with quick category filters and keyword search spanning consulting talks, HR panels, speaking tournaments, video clips, and city mixers.',
  },
  {
    id: 'gallery-grid',
    route: 'gallery',
    routeNumber: '04',
    routeLabel: 'Gallery',
    stepTitle: 'Photos & Interactive Video Reels',
    kind: 'Feature Spotlight',
    actionHint: 'Click any photo or Video Reel card to watch in the accessible lightbox.',
    caption:
      'Select any photo or MP4 clip—from Mock Press cross-examinations to Turncoat debates—to view full screen inside an accessible keyboard lightbox.',
    spokenScript:
      'Clicking any item opens the built-in viewer so you can watch Mock Press simulations, JAM two point zero reels, or photo dispatches without leaving the page.',
  },

  // ── 05. STREAK ARENA ─────────────────────────────────────────────────────────
  {
    id: 'streak-rules',
    route: 'streak',
    routeNumber: '05',
    routeLabel: 'Streak Arena',
    stepTitle: 'Pause-Safe Certificate Ladder',
    kind: 'Page Overview',
    actionHint: 'Review the 3 competition rules designed to reward steady reps.',
    caption:
      'Unlike harsh knockout systems, InteractUp never wipes your hard-earned rank on a single off day: a debate loss simply pauses your streak until your next victory reclaims it.',
    spokenScript:
      'In the Certificate Streak Arena, progress is built around showing up consistently without fear of failing once. If you lose a debate round, your rank pauses instead of resetting to zero, and winning your next match reclaims your standing right away.',
  },
  {
    id: 'streak-simulator',
    route: 'streak',
    routeNumber: '05',
    routeLabel: 'Streak Arena',
    stepTitle: 'Rank Simulator & Credential PNG Export',
    kind: 'Interactive Tool',
    actionHint: 'Press Win Match and Lose Match, then download your live Rank Credential PNG.',
    caption:
      'Test climbing from Newcomer through Bronze, Silver, and Gold 1 interactively, watch the live Credential Preview Card update its seal, and export a 1200×630 PNG certificate.',
    spokenScript:
      'Try this interactive simulator by pressing Win Match a few times, then pressing Lose Match to see how rank protection behaves in real time. Below the buttons, the Live Credential Preview mirrors your active tier and exports as a crisp PNG badge.',
  },
  {
    id: 'streak-linkedin',
    route: 'streak',
    routeNumber: '05',
    routeLabel: 'Streak Arena',
    stepTitle: 'LinkedIn Accomplishment Post Builder',
    kind: 'Interactive Tool',
    actionHint: 'Pick a milestone, type 1 personal win sentence, and copy directly to clipboard.',
    caption:
      'Turn weekly speaking breakthroughs, case challenges, or Connect Circle reflections into clean, authentic LinkedIn updates ready to copy in one tap.',
    spokenScript:
      'Further down the page, our personal branding builder helps members turn honest weekly speaking wins or case challenges into clean, authentic LinkedIn posts ready to copy in one click.',
  },

  // ── 06. CIRCLE MATCHES ───────────────────────────────────────────────────────
  {
    id: 'circles-quiz',
    route: 'circles',
    routeNumber: '06',
    routeLabel: 'Circle Matches',
    stepTitle: '3-Step Circle Matchmaker Quiz',
    kind: 'Interactive Tool',
    actionHint: 'Answer 3 quick questions to get matched across all 9 programs.',
    caption:
      'Unsure where to start? Answer who you are, your main goal, and your weekly cadence to receive a top personalized recommendation plus two runner-up circles.',
    spokenScript:
      'Welcome to Circle Matches. For visitors unsure where to begin among all our programs, this three-step quiz takes under twenty seconds and scores all nine initiatives to recommend the top three circles matched to your goals and weekly schedule.',
  },
  {
    id: 'circles-explorer',
    route: 'circles',
    routeNumber: '06',
    routeLabel: 'Circle Matches',
    stepTitle: 'Searchable 9-Initiative Directory',
    kind: 'Feature Spotlight',
    actionHint: 'Filter Free vs Invite Only circles and click View Details on any card.',
    caption:
      'Explore Connect Circles (wellness batches of 10–12 peers), Certified Fluency Coaching (4-person batches with Mrs. Shweta Shukla), Weirdo Theatre, Blueprint Syndicate, and more.',
    spokenScript:
      'Just beneath the quiz sits the full directory of nine core initiatives. You can filter by free versus invite-only access, expand full batch details, and open verified Google Forms or WhatsApp rooms right away.',
  },

  // ── 07. ANNOUNCEMENTS ────────────────────────────────────────────────────────
  {
    id: 'announcements-feed',
    route: 'announcements',
    routeNumber: '07',
    routeLabel: 'Announcements',
    stepTitle: 'Live Updates, Batches & City Meetups',
    kind: 'Page Overview',
    actionHint: 'Filter between Active Slots, Community Updates, and Milestones.',
    caption:
      'Keep up with limited 4-seat fluency coaching slots, upcoming Bangalore chapter mixers, and verified milestones across our 5,000-member ecosystem.',
    spokenScript:
      'The Announcements hub acts as a focused community noticeboard. You can filter updates by open coaching slots, city chapter meetups like Bangalore, and verified community growth milestones with direct booking links.',
  },

  // ── 08. CORE COMMITTEE ───────────────────────────────────────────────────────
  {
    id: 'committee-roster',
    route: 'committee',
    routeNumber: '08',
    routeLabel: 'Core Committee',
    stepTitle: 'Tenure 2026–2027 Student Leadership',
    kind: 'Page Overview',
    actionHint: 'Explore officer profiles or click Volunteer to Join Committee.',
    caption:
      'Meet President Megha, General Secretary Nayna, and the student Core Members steering chapters nationwide—plus a confirmation flow to inquire about Round 1 volunteering.',
    spokenScript:
      'Here is the National Core Committee for the twenty-twenty-six to twenty-seven tenure. You can browse spotlighted officers, view every core member card, switch tenures, or use the top button to inquire directly about volunteering rounds.',
  },
  {
    id: 'committee-benefits',
    route: 'committee',
    routeNumber: '08',
    routeLabel: 'Core Committee',
    stepTitle: 'Volunteer & Executive Privilege Charter',
    kind: 'Feature Spotlight',
    actionHint: 'Inspect tenure credentials, LORs, Executive Alum Guild & Community Fund.',
    caption:
      'Review documented committee credentials including executive offer letters, founder recommendation letters (LORs), Executive Alum Guild lifetime access, and 20-year Board Fund distributions.',
    spokenScript:
      'Scrolling further outlines the official charter of benefits awarded to Core Committee volunteers, covering formal executive credentials, Founder Office letters of recommendation, lifetime access to the alumni guild, and community fund sharing.',
  },

  // ── 09. STARTUP LAUNCHPAD ────────────────────────────────────────────────────
  {
    id: 'startup-pillars',
    route: 'startup',
    routeNumber: '09',
    routeLabel: 'Startup Launch',
    stepTitle: 'Weekly Founder Accountability Pillars',
    kind: 'Page Overview',
    actionHint: 'Review MVP Testing, Co-Founder Matchmaking, and Venture Pitching.',
    caption:
      'Student builders skip performative pitch theater and focus on MVP validation, cross-functional CA/MBA/engineering matchmaking, and constructive weekend feedback.',
    spokenScript:
      'Startup Launchpad gives early student founders a supportive execution circle. Weekly check-ins focus on shipping real minimum viable products, finding co-founders across business and tech backgrounds, and rehearsing honest venture pitches.',
  },
  {
    id: 'startup-matching',
    route: 'startup',
    routeNumber: '09',
    routeLabel: 'Startup Launch',
    stepTitle: 'Co-Founder & Blueprint Syndicate Portal',
    kind: 'Feature Spotlight',
    actionHint: 'Submit your early concept outline via Blueprint Syndicate.',
    caption:
      'Have an early problem statement or need complementary skills? Submit your brief directly to pair up with co-builders ready to execute.',
    spokenScript:
      'If you already have a problem statement and want teammates who bring complementary operations, finance, or engineering skills, you can submit your idea outline right here through the Co-Founder Matching panel.',
  },

  // ── 10. MIND NUTRIENTS ───────────────────────────────────────────────────────
  {
    id: 'nutrients-cycle',
    route: 'nutrients',
    routeNumber: '10',
    routeLabel: 'Mind Nutrients',
    stepTitle: '4-Step Micro-Teaching Loop',
    kind: 'Page Overview',
    actionHint: 'Trace the weekly workflow: Pick, Study, Teach in 10 mins, Absorb 6 topics.',
    caption:
      'Small curated groups of 6–7 analytical peers independently research topics like operations, AI, or valuation and teach one another in crisp 10-minute rounds.',
    spokenScript:
      'Mind Nutrients is our invite-only peer-learning room. Every week, circles of six or seven curious members each pick a modern concept such as valuation, operations, or AI, research it independently, and teach it clearly in ten minutes so everyone absorbs six rich topics in a single hour.',
  },
  {
    id: 'nutrients-invite',
    route: 'nutrients',
    routeNumber: '10',
    routeLabel: 'Mind Nutrients',
    stepTitle: 'Earn Invite Access via Weekend Rounds',
    kind: 'Feature Spotlight',
    actionHint: 'Request invite allocation or participate actively in weekend showcases.',
    caption:
      'Maintaining small discussion groups keeps signal high: strong engagement in free weekend debates earns invitations into upcoming Mind Nutrients cohorts.',
    spokenScript:
      'Because circles stay intentionally small to preserve depth, invitations reward active contributors from open weekend showcases, though interested builders can also submit an invite request directly here.',
  },

  // ── 11. IMPACT & PARTNERSHIPS ────────────────────────────────────────────────
  {
    id: 'impact-houses',
    route: 'impact',
    routeNumber: '11',
    routeLabel: 'Impact & Partners',
    stepTitle: '100-Seat Footprint & Audited Metrics',
    kind: 'Page Overview',
    actionHint: 'Each seat in the amphitheatre chart stands for 50 of 5,000+ active students.',
    caption:
      'See InteractUp’s scale visualized: 5,000+ members, 120+ national showcases, 45+ campus chapters, 15,000+ peer connections, and 98% reported stage-anxiety reduction.',
    spokenScript:
      'Finally, welcome to Impact and Partnerships. This hundred-seat amphitheatre visualizes our scale, where each seat represents fifty of our five thousand plus members across forty-five chapters, one hundred twenty national showcases, and ninety-eight percent reported reduction in stage anxiety.',
  },
  {
    id: 'impact-foundations',
    route: 'impact',
    routeNumber: '11',
    routeLabel: 'Impact & Partners',
    stepTitle: 'Goodwill Pillars, Hall of Fame & Stories',
    kind: 'Feature Spotlight',
    actionHint: 'Read flagship Debate Championship & Tier-2/3 Fellowship milestones.',
    caption:
      'Inspect the 4 Goodwill Foundations, flagship 1,200-delegate Inter-College Debate Championships, 850+ small-town free fluency sponsorships, and verified member testimonials.',
    spokenScript:
      'Below our metrics sit the four Goodwill Foundations, documented Hall of Fame milestones such as our twelve-hundred delegate Inter-College Impromptu Debate Championship and free rural fluency fellowships, along with real stories from MBA and undergraduate leaders.',
  },
  {
    id: 'impact-partners',
    route: 'impact',
    routeNumber: '11',
    routeLabel: 'Impact & Partners',
    stepTitle: 'Brand & Campus Collaborations + Portal',
    kind: 'Interactive Hub',
    actionHint: 'Toggle For Brands vs For Colleges or filter all 9 forms in the Application Portal below.',
    caption:
      'Brands can sponsor showcases or host leader workshops, while colleges can launch chapters or book Immersion cohorts—plus filter all 9 InteractUp registration forms right below.',
    spokenScript:
      'To close the tour, universities and brands can switch collaboration tabs right here to draft a pre-filled WhatsApp partnership inquiry, or scroll directly into our filtered Application Portal below to join any community room. Thank you for exploring InteractUp.',
  },
]

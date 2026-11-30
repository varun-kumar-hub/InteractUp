// Verified content layer sourced from official interactup.in and cross-checked with the repository.

const ASSETS_BASE = 'https://www.interactup.in/assets'

export const BRAND = {
  name: 'InteractUp',
  motto: 'ACCELERATING POTENTIAL',
  logo: `${ASSETS_BASE}/images/logo.png`,
  badge: `${ASSETS_BASE}/images/badge.png`,
  tagline: "You don't have to be great to start, but you have to start to be great.",
  impactHeadline: 'Where Nervous Talkers Become National Leaders.',
  missionLead:
    'InteractUp was born with a singular mission: to eradicate stage anxiety, dismantle transactional networking, and build a peer-led sanctuary where college students, young MBAs, and aspiring professionals discover the power of their voice.',
  shortDescription:
    'A registered national NGO and student-led community of 5,000+ members across 45+ colleges learning to speak fearlessly, connect authentically, and build together.',
}

export const LINKS = {
  community: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  boothShareGroup: 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t',
  partnerChat: 'https://wa.me/918383848516',
  immersionWhatsApp: 'https://api.whatsapp.com/send?phone=918383848516',
  partnerForm: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  fluencyForm: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  linkedInProgram: 'https://lnkd.in/dD9iUi76',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  blueprintForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  theatreForm: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  mbaForm: 'https://forms.gle/VrsZXdP883nYTSEh6',
  proForm: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
  linkedInFeed: 'https://www.linkedin.com/feed/',
  officialSite: 'https://www.interactup.in/',
}

export const ROUTES = [
  {
    id: 'home',
    label: 'Home',
    title: 'InteractUp — Student Leadership, Speaking & Community Ecosystem',
    description:
      'Pan-India student leadership and public speaking community empowering 5,000+ students across 45+ colleges.',
  },
  {
    id: 'circles',
    label: 'Initiatives & Circles',
    title: 'Initiatives & Circle Matches — InteractUp',
    description:
      'Explore all 9 InteractUp initiatives, match your goals with a quick quiz, and access verified application forms.',
  },
  {
    id: 'immersion',
    label: 'University Immersion',
    title: 'University Immersion Program | New Delhi — InteractUp',
    description:
      'Multi-day experiential learning cohorts in New Delhi featuring market challenges, mind games, and behavioral observation.',
  },
  {
    id: 'booth',
    label: 'Speak Booth',
    title: '30-Second Speaker Booth — InteractUp',
    description:
      'Practice impromptu public speaking for 30 seconds with live waveform visualization, pace scoring, and filler detection.',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    title: 'Live Experience Gallery — InteractUp',
    description:
      'Photos and reels from InteractUp leader talks, impromptu speaking battles, mock presses, and city meetups.',
  },
  {
    id: 'streak',
    label: 'Streak Arena',
    title: 'Certificate Streak Arena — InteractUp',
    description:
      'Explore the InteractUp certificate streak progression system and format personal wins into LinkedIn posts.',
  },
  {
    id: 'announcements',
    label: 'Announcements',
    title: 'Announcements & Updates — InteractUp',
    description:
      'Community milestones, fluency batch slots, and city chapter meetups across InteractUp.',
  },
  {
    id: 'committee',
    label: 'Core Committee',
    title: 'National Core Committee — InteractUp',
    description:
      'Meet the student and alumni leaders running InteractUp and explore National Core Committee volunteer benefits.',
  },
  {
    id: 'startup',
    label: 'Startup Launch',
    title: 'Startup Launchpad — InteractUp',
    description:
      'Co-create early-stage products, test MVPs, and connect with co-founders in weekly accountability check-ins.',
  },
  {
    id: 'nutrients',
    label: 'Mind Nutrients',
    title: 'Mind Nutrients — InteractUp',
    description:
      'Invite-only peer-learning network where small groups teach complex topics and frameworks in 10-minute rounds.',
  },
  {
    id: 'impact',
    label: 'Impact & Partners',
    title: 'Impact & Partnerships — InteractUp',
    description:
      'Verified national footprint, goodwill foundations, student stories, and campus or brand partnership inquiries.',
  },
]

export const NAV_GROUPS = [
  { id: 'home', label: 'Home' },
  {
    id: 'ecosystem',
    label: 'Initiatives',
    items: [
      { id: 'circles', label: 'Initiatives & Circle Quiz', note: '9 programs & application portal' },
      { id: 'immersion', label: 'University Immersion', note: 'New Delhi cohort experiential program' },
      { id: 'startup', label: 'Startup Launchpad', note: 'MVP testing & co-founder matching' },
      { id: 'nutrients', label: 'Mind Nutrients', note: 'Invite-only weekly peer teaching' },
    ],
  },
  {
    id: 'arena',
    label: 'Skill Tools',
    items: [
      { id: 'booth', label: '30s Speak Booth', note: 'Impromptu speaking & pace diagnostic' },
      { id: 'streak', label: 'Streak Arena', note: 'Ladder preview & LinkedIn post builder' },
    ],
  },
  { id: 'gallery', label: 'Gallery' },
  {
    id: 'community',
    label: 'Community',
    items: [
      { id: 'committee', label: 'National Core Committee', note: 'Tenure 2026–2027 & privileges' },
      { id: 'announcements', label: 'Announcements', note: 'Open slots & chapter updates' },
    ],
  },
  { id: 'impact', label: 'Impact & Partners' },
]

export const HERO_PATHS = [
  {
    id: 'friends',
    tag: 'Connect Circle',
    question: 'Do you want to make real friends?',
    summary: 'Join curated wellness circles of 10–12 peers with zero judgment and zero card-swapping ego.',
    img: `${ASSETS_BASE}/images/hologram_friends.png`,
    route: 'circles',
    cta: 'Explore Connect Circles',
  },
  {
    id: 'speaking',
    tag: 'Fluency Sessions',
    question: 'Want to improve public speaking?',
    summary: "Crush stage anxiety in Mrs. Shweta Shukla's weekly 4-person batches or test yourself in 30 seconds.",
    img: `${ASSETS_BASE}/images/hologram_speaking.png`,
    route: 'booth',
    cta: 'Open 30s Speak Booth',
  },
  {
    id: 'stage',
    tag: 'Weekend Showcases',
    question: 'Ready to overcome stage fear?',
    summary: 'Step into Saturday & Sunday impromptu debates, Just-A-Minute rounds, and certified showcases.',
    img: `${ASSETS_BASE}/images/hologram_stage.png`,
    route: 'streak',
    cta: 'See Streak Ladder',
  },
  {
    id: 'networking',
    tag: 'Campus & Careers',
    question: 'Looking for organic networking?',
    summary: 'Collaborate across MBA, CA, engineering, law, and creative disciplines without transactional noise.',
    img: `${ASSETS_BASE}/images/hologram_networking.png`,
    route: 'impact',
    cta: 'See Community Impact',
  },
]

export const HOME_STATS = [
  { value: '5,000+', label: 'Active student members', note: 'Across India' },
  { value: '45+', label: 'Colleges represented', note: 'Tier-1 B-schools to regional campuses' },
  { value: '120+', label: 'Speaking & debate showcases', note: 'Impromptu & parliamentary formats' },
  { value: '14+', label: 'Active initiatives', note: 'Core community 100% free' },
]

export const GROWTH_PROMISE = [
  {
    num: '01',
    title: 'Supportive Peer Network',
    desc: 'No card-swapping ego. Undergraduates, MBAs, CAs, founders, and creatives connect as genuine, supportive peers.',
  },
  {
    num: '02',
    title: 'Fearless Impromptu Expression',
    desc: 'Conquer stage anxiety and public speaking fear through weekly small-group fluency coaching and impromptu debates.',
  },
  {
    num: '03',
    title: 'Wellness & Authentic Bonds',
    desc: 'Curated wellness circles where academic pressure is heard openly and strangers become lasting friends.',
  },
  {
    num: '04',
    title: 'Placement & Corporate Edge',
    desc: 'Practice spontaneous business cases, unstructured group discussions, and clear storytelling under pressure.',
  },
]

export const STUDENT_JOURNEY = [
  {
    step: '01',
    phase: 'Step In',
    title: 'Join the open community room',
    desc: 'Start without pressure or membership fees. Enter the main InteractUp community or match your current goals to one of 9 structured circles.',
    metrics: '5,000+ members • 100% free entry',
    route: 'circles',
    cta: 'Take the Circle Match Quiz',
  },
  {
    step: '02',
    phase: 'Find Your Voice',
    title: 'Test yourself in 30 seconds & weekly batches',
    desc: "Warm up in the browser Speak Booth for instant pace and filler diagnostics, then join Mrs. Shweta Shukla's 4-person fluency sessions or weekend JAM clashes.",
    metrics: 'Batch size capped at 4 • Weekly rounds',
    route: 'booth',
    cta: 'Launch Speak Booth',
  },
  {
    step: '03',
    phase: 'Build Consistency',
    title: 'Climb the ladder & exchange sharp ideas',
    desc: 'Participate in debates and case challenges where losses pause your streak rather than erasing your rank, or teach hard frameworks in Mind Nutrients.',
    metrics: '400+ case outlines solved • 98% report less anxiety',
    route: 'streak',
    cta: 'Explore Streak Arena',
  },
  {
    step: '04',
    phase: 'Lead & Launch',
    title: 'Co-build startups, chapters & national showcases',
    desc: 'Pitch early MVPs in Startup Launchpad, bring University Immersion cohorts to New Delhi, or volunteer for the National Core Committee.',
    metrics: '45+ campus chapters • National Core Committee',
    route: 'immersion',
    cta: 'View University Immersion',
  },
]

export const INITIATIVES = [
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    category: 'Social & Wellness',
    cost: 'Free',
    costType: 'free',
    duration: 'Bi-weekly',
    who: 'Students and young professionals seeking genuine support and friendships',
    desc: 'A heartfelt peer-to-peer circle focused on emotional support, social wellness, and deep human bonds—turning strangers into a supportive family.',
    details:
      'Curated batches of 10–12 peers sharing university experiences, life bottlenecks, and weekly wins in a safe, judgment-free virtual circle designed for mental wellness.',
    benefits: [
      'Curated peer connects in groups of 10–12',
      'Bi-weekly online wellness catch-ups',
      'Offline city social meetups',
      '100% free access',
    ],
    applyUrl: LINKS.partnerForm,
    cta: 'Apply to Connect Circle',
  },
  {
    id: 'fluency-sessions',
    name: 'Fluency Sessions',
    category: 'Speaking & Skills',
    cost: 'Free Coaching',
    costType: 'free',
    duration: 'Weekly batches',
    who: 'Anyone dealing with stage fear, hesitation, or speaking anxiety',
    desc: 'Interactive, small-group sessions led by certified trainer Mrs. Shweta Shukla to eliminate public speaking anxiety and stage fear.',
    details:
      'Conquer speaking anxiety through structured impromptu debates. Batch size is strictly limited to 4 participants to ensure personalized diagnostic feedback.',
    benefits: [
      '3 intensive training slots (Mon, Wed, Fri)',
      'Impromptu speaking games & drills',
      'Active body-language coaching',
      'Verified winner badges',
    ],
    applyUrl: LINKS.fluencyForm,
    cta: 'Book a Coaching Slot',
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn Personal Branding',
    category: 'Career & Branding',
    cost: 'Paid (₹2,500)',
    costType: 'paid',
    duration: 'Lifetime access',
    who: 'Students and professionals building organic public credibility',
    desc: 'A collaborative, ego-free mastermind group to build organic LinkedIn visibility, craft confident personal brands, and grow together.',
    details:
      'Unlock weekly content prompts, profile audit directories, and organic amplification lists built on mutual support and zero-jealousy engagement.',
    benefits: [
      'Organic feed boosting support',
      'Detailed profile & header audits',
      'Joint mastermind sessions',
      'Lifetime career alliances',
    ],
    applyUrl: LINKS.linkedInProgram,
    cta: 'See Programme Details',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    category: 'Speaking & Skills',
    cost: 'Invite only',
    costType: 'invite',
    duration: 'Weekly sessions',
    who: 'Analytical learners who want to sharpen structure by teaching peers',
    desc: 'An invite-only peer-learning network where student builders take turns teaching complex modern topics (operations, AI, valuation, frameworks) to the group.',
    details:
      'Close-knit learning circles of 6–7 members. Each week, every member studies a new concept independently and teaches it in 10 minutes.',
    benefits: [
      'Absorb 6 complex topics in 1 hour weekly',
      'Sharpen rapid structuring under timers',
      'Learn faster through teaching',
      'Zero-jealousy intellectual network',
    ],
    applyUrl: LINKS.mindNutrientsForm,
    cta: 'Request an Invite',
  },
  {
    id: 'startup-group',
    name: 'Start-Up Group',
    category: 'Startups & Execution',
    cost: 'Free',
    costType: 'free',
    duration: 'Weekly check-ins',
    who: 'Early-stage student founders and hands-on product builders',
    desc: 'A collaborative launchpad for early-stage student founders to tackle operational roadblocks, brainstorm ideas, and co-build.',
    details:
      'Commit to testing ideas in real time—brainstorm go-to-market strategies, validate MVPs, and stay accountable with fellow builders.',
    benefits: [
      'Mentorship & founder directories',
      'Fundraising & GTM strategy worksheets',
      'Co-founder matchmaking',
      'Weekly operational accountability check-ins',
    ],
    applyUrl: `${LINKS.partnerChat}?text=${encodeURIComponent("Hi! I'm interested in joining the InteractUp Start-Up Group.")}`,
    cta: 'Join on WhatsApp',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    category: 'Startups & Execution',
    cost: 'Free Partner Program',
    costType: 'free',
    duration: 'Execution-based',
    who: 'Builders ready to co-lead projects, operations, and community initiatives',
    desc: 'Partner directly with the core team to co-create, structure, and launch new community projects and ventures.',
    details:
      'Hands-on execution ownership across project management, team leadership, visual marketing, and operations design.',
    benefits: [
      'Core-team operations experience',
      'Portfolio-grade execution projects',
      'Leadership mentorship',
      'Shape grassroots community growth',
    ],
    applyUrl: LINKS.blueprintForm,
    cta: 'Apply as Partner',
  },
  {
    id: 'theatre-group',
    name: 'Weirdo Theatre Collective',
    category: 'Social & Wellness',
    cost: 'Free',
    costType: 'free',
    duration: 'Weekend practice',
    who: 'Writers, actors, performers, and absolute beginners',
    desc: 'Our creative theatre collective built for scriptwriters, performers, and curious beginners to project their voice and beat speaking anxiety.',
    details:
      'Open to first-timers—practice creative expression, vocal projection, and collaborative storytelling through live script-reading rounds.',
    benefits: [
      'Virtual script-reading workshops',
      'Live creative performance rounds',
      'Voice projection & body language exercises',
      'Supportive creative peer community',
    ],
    applyUrl: LINKS.theatreForm,
    cta: 'Volunteer / Join',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    category: 'Social & Wellness',
    cost: 'Free Impact Group',
    costType: 'free',
    duration: 'Monthly projects',
    who: 'Students driven by grassroots outreach and social welfare',
    desc: 'Our grassroots social welfare arm dedicated to organizing donation drives, youth mental health support, and local community service.',
    details:
      'Join young changemakers driving tangible local impact while building empathy and civic leadership.',
    benefits: [
      'Local volunteer chapters',
      'Project leadership experience',
      'Certified community welfare badges',
      'Cross-campus social drives',
    ],
    applyUrl: LINKS.community,
    cta: 'Join Social Arm',
  },
  {
    id: 'weekend-sessions',
    name: 'Weekend Active Showcases',
    category: 'Speaking & Skills',
    cost: 'Free Community',
    costType: 'free',
    duration: 'Every weekend',
    who: 'Any student wanting weekly live stage reps',
    desc: 'Interactive Saturday & Sunday debates, speech contests, and open fluency rounds—your gateway into the active community.',
    details:
      'Participate in friendly weekend speaking games. Consistent participation unlocks CV reviews, senior mentorship, and local meetups.',
    benefits: [
      'Weekly speech & debate challenges',
      'Guest leader workshops',
      'Verified winner certificates',
      'Pathway to Inner Circle & Mind Nutrients',
    ],
    applyUrl: LINKS.community,
    cta: 'Join Weekend Room',
  },
]

export const PORTAL_FORMS = [
  {
    id: 'portal-whatsapp',
    name: 'InteractUp Official Community',
    tag: 'Free • Main Room',
    desc: 'Main entry point on WhatsApp to communicate, connect, and join weekend debates.',
    url: LINKS.community,
    cta: 'Join WhatsApp Group',
  },
  {
    id: 'portal-connect',
    name: 'Connect Circle Registration',
    tag: 'Free • Wellness',
    desc: 'Apply for curated emotional wellness circles of 10–12 supportive peers.',
    url: LINKS.partnerForm,
    cta: 'Open Form',
  },
  {
    id: 'portal-fluency',
    name: 'Certified Fluency Coaching',
    tag: 'Free • Limited Slots',
    desc: "Book a spot in Mrs. Shweta Shukla's weekly 4-person impromptu speaking batches.",
    url: LINKS.fluencyForm,
    cta: 'Open Form',
  },
  {
    id: 'portal-linkedin',
    name: 'LinkedIn Personal Branding',
    tag: 'Paid • Lifetime',
    desc: 'Mastermind cohort to build organic LinkedIn reach and authentic career networks.',
    url: LINKS.linkedInProgram,
    cta: 'View Programme',
  },
  {
    id: 'portal-nutrients',
    name: 'Mind Nutrients Peer Network',
    tag: 'Invite Only',
    desc: 'Apply to the weekly hard-skills and framework micro-teaching network.',
    url: LINKS.mindNutrientsForm,
    cta: 'Request Invite',
  },
  {
    id: 'portal-blueprint',
    name: 'Blueprint Syndicate Partners',
    tag: 'Free • Execution',
    desc: 'Apply to co-create business ideas and co-lead early-stage community projects.',
    url: LINKS.blueprintForm,
    cta: 'Open Form',
  },
  {
    id: 'portal-theatre',
    name: 'Weirdo Theatre Collective',
    tag: 'Free • Creative',
    desc: 'Volunteer for scriptwriting, script-reading, and live performance meetups.',
    url: LINKS.theatreForm,
    cta: 'Open Form',
  },
  {
    id: 'portal-mba',
    name: 'Professionals Group (MBA / CA)',
    tag: 'Free • City Chapters',
    desc: 'Join local networking meetups for MBA and CA students and graduates.',
    url: LINKS.mbaForm,
    cta: 'Open Form',
  },
  {
    id: 'portal-pro',
    name: 'Professionals Group (Corporate)',
    tag: 'Free • Referrals',
    desc: 'Unlock city corporate chapters, mixers, and referrals for working professionals.',
    url: LINKS.proForm,
    cta: 'Open Form',
  },
]

export const QUIZ_STEPS = [
  {
    id: 'profile',
    question: 'What best describes you right now?',
    options: [
      { id: 'student', label: 'College / University Student' },
      { id: 'mba-ca', label: 'MBA Student, CA, or Finance Professional' },
      { id: 'founder', label: 'Early-Stage Founder or Builder' },
      { id: 'professional', label: 'Corporate Working Professional' },
      { id: 'creative', label: 'Creative Writer, Actor, or Artist' },
    ],
  },
  {
    id: 'priority',
    question: 'What is your top goal right now?',
    options: [
      { id: 'speaking', label: 'Overcome stage fear & master impromptu speaking' },
      { id: 'friendship', label: 'Mental wellness, support & real friendships' },
      { id: 'business', label: 'Co-build a startup & launch early products' },
      { id: 'valuation', label: 'Corporate casing, frameworks & peer teaching' },
      { id: 'branding', label: 'Personal branding & organic LinkedIn reach' },
    ],
  },
  {
    id: 'commitment',
    question: 'How much time can you commit each week?',
    options: [
      { id: 'high', label: 'Weekly fixed cohort or execution sessions' },
      { id: 'medium', label: 'Bi-weekly circles, workshops & panels' },
      { id: 'low', label: 'Flexible weekend debates & open community' },
    ],
  },
]

export function matchInitiatives({ profile, priority, commitment }) {
  const scores = Object.fromEntries(INITIATIVES.map((item) => [item.id, 0]))

  if (priority === 'speaking') {
    scores['fluency-sessions'] += 5
    scores['weekend-sessions'] += 4
    scores['theatre-group'] += 2
  } else if (priority === 'friendship') {
    scores['connect-circle'] += 5
    scores['interactup-social'] += 3
    scores['theatre-group'] += 2
  } else if (priority === 'business') {
    scores['startup-group'] += 5
    scores['blueprint-syndicate'] += 4
    scores['linkedin-branding'] += 2
  } else if (priority === 'valuation') {
    scores['mind-nutrients'] += 5
    scores['weekend-sessions'] += 3
    scores['linkedin-branding'] += 2
  } else if (priority === 'branding') {
    scores['linkedin-branding'] += 5
    scores['mind-nutrients'] += 3
    scores['weekend-sessions'] += 2
  }

  if (profile === 'student') {
    scores['fluency-sessions'] += 2
    scores['connect-circle'] += 2
    scores['weekend-sessions'] += 2
  } else if (profile === 'mba-ca') {
    scores['mind-nutrients'] += 3
    scores['linkedin-branding'] += 3
  } else if (profile === 'founder') {
    scores['startup-group'] += 4
    scores['blueprint-syndicate'] += 3
  } else if (profile === 'creative') {
    scores['theatre-group'] += 5
    scores['connect-circle'] += 2
  } else if (profile === 'professional') {
    scores['linkedin-branding'] += 3
    scores['connect-circle'] += 2
    scores['mind-nutrients'] += 2
  }

  if (commitment === 'high') {
    scores['fluency-sessions'] += 2
    scores['blueprint-syndicate'] += 2
    scores['mind-nutrients'] += 1
  } else if (commitment === 'medium') {
    scores['connect-circle'] += 2
    scores['theatre-group'] += 1
  } else if (commitment === 'low') {
    scores['weekend-sessions'] += 3
    scores['interactup-social'] += 2
  }

  return [...INITIATIVES]
    .map((item) => ({ ...item, score: scores[item.id] || 0 }))
    .sort((a, b) => b.score - a.score)
}

export const NOW_SHOWING = [
  {
    id: 'debate-impromptu',
    kind: 'Active Competition',
    title: 'Impromptu Debates & Stage Presence',
    body: 'Get a surprise topic, share your ideas in two minutes, and earn a certified winner badge. 100% friendly, zero prior experience needed.',
    link: LINKS.community,
    cta: 'Register via WhatsApp',
  },
  {
    id: 'wellness-mixer',
    kind: 'Live Workshop',
    title: 'Connect Circle Wellness Mixer',
    body: 'Share stories, play bonding games, and connect with peers who genuinely support your mental wellness and soft-skills goals.',
    link: LINKS.partnerForm,
    cta: 'Apply to Join',
  },
  {
    id: 'casing-nutrients',
    kind: 'Ongoing Challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    body: 'Solve practical business and social problems in teams of three—designed for team leadership, listening, and clear structured communication.',
    link: LINKS.community,
    cta: 'Join Challenge',
  },
]

export const GALLERY_FILTERS = [
  { id: 'all', label: 'All Archive' },
  { id: 'talks', label: 'Leader Talks' },
  { id: 'battles', label: 'Debates & Battles' },
  { id: 'videos', label: 'Reels & Clips' },
  { id: 'workshops', label: 'Workshops & Meetups' },
]

export const GALLERY = [
  {
    id: 'inspire_agam',
    cat: 'talks',
    tag: 'Leader Talks',
    type: 'image',
    title: 'Inspire Talk: Agam Agarwal',
    body: 'Tech Lead Agam Agarwal shares practical lessons on scaling operations and software engineering careers.',
    src: `${ASSETS_BASE}/gallery/inspire_agam.png`,
  },
  {
    id: 'speaking_battle_intense',
    cat: 'battles',
    tag: 'Debates & Battles',
    type: 'image',
    title: 'Intense Speaking Battle',
    body: 'A high-energy impromptu debating tournament designed to help students overcome speaking anxiety.',
    src: `${ASSETS_BASE}/gallery/speaking_battle_intense.png`,
  },
  {
    id: 'mock_press_samay',
    cat: 'videos',
    tag: 'Reels & Clips',
    type: 'video',
    title: 'Mock Press: Samay Raina Simulation',
    body: 'A mock press session demonstrating confident humour, body language, and spontaneous speech skills.',
    src: `${ASSETS_BASE}/gallery/mock_press_samay.mp4`,
  },
  {
    id: 'bain_talk',
    cat: 'talks',
    tag: 'Leader Talks',
    type: 'image',
    title: 'Leader Talk: VP, Bain & Company',
    body: 'Case interview frameworks, structured problem-solving, and operations mastery from a consulting leader.',
    src: `${ASSETS_BASE}/gallery/bain_talk.png`,
  },
  {
    id: 'meetup_bangalore',
    cat: 'workshops',
    tag: 'Workshops & Meetups',
    type: 'image',
    title: 'Professional Meetup, Bangalore',
    body: 'An offline city mixer bringing CA, MBA, and tech builders together in Bangalore.',
    src: `${ASSETS_BASE}/gallery/meetup_bangalore.png`,
  },
  {
    id: 'mock_press_rahul',
    cat: 'videos',
    tag: 'Reels & Clips',
    type: 'video',
    title: 'Mock Press: Rahul Gandhi Simulation',
    body: 'Student builders roleplay press conferences under intense live cross-examination.',
    src: `${ASSETS_BASE}/gallery/mock_press_rahul.mp4`,
  },
  {
    id: 'inspire_rajeev',
    cat: 'talks',
    tag: 'Leader Talks',
    type: 'image',
    title: 'Inspire Talk: Rajeev Tiwari',
    body: 'VP-level insights on leading teams, driving execution, and building soft-skill habits.',
    src: `${ASSETS_BASE}/gallery/inspire_rajeev.png`,
  },
  {
    id: 'speaking_battle',
    cat: 'battles',
    tag: 'Debates & Battles',
    type: 'image',
    title: 'Weekly Speaking Battle',
    body: "Weekend showcases practicing impromptu debate under Mrs. Shweta Shukla's coaching.",
    src: `${ASSETS_BASE}/gallery/speaking_battle.png`,
  },
  {
    id: 'volvo_talk',
    cat: 'talks',
    tag: 'Leader Talks',
    type: 'image',
    title: 'Leader Talk: HR Lead, Volvo India',
    body: 'Recruitment psychology, resume reviews, and workplace communication clarity.',
    src: `${ASSETS_BASE}/gallery/volvo_talk.png`,
  },
  {
    id: 'jam_reel_1',
    cat: 'videos',
    tag: 'Reels & Clips',
    type: 'video',
    title: 'Reel: JAM 2.0 Speaking Clash',
    body: 'Highlights of student builders beating stage anxiety in 60-second impromptu rounds.',
    src: `${ASSETS_BASE}/gallery/jam_reel_1.mp4`,
  },
  {
    id: 'hustle_market',
    cat: 'workshops',
    tag: 'Workshops & Meetups',
    type: 'image',
    title: 'Hustle & Market Masterclass',
    body: 'Interactive marketing strategy, brand cases, and collaborative startup ideation.',
    src: `${ASSETS_BASE}/gallery/hustle_market.png`,
  },
  {
    id: 'paytm_talk',
    cat: 'talks',
    tag: 'Leader Talks',
    type: 'image',
    title: 'Leader Talk: VP, Paytm',
    body: 'Tech operations, scaling consumer products, and starting up as early-stage builders.',
    src: `${ASSETS_BASE}/gallery/paytm_talk.png`,
  },
  {
    id: 'orators_arena',
    cat: 'battles',
    tag: 'Debates & Battles',
    type: 'image',
    title: "The Orator's Arena Tournament",
    body: 'Public speaking battles with dynamic surprise topics and peer-evaluated feedback.',
    src: `${ASSETS_BASE}/gallery/orators_arena.png`,
  },
  {
    id: 'cfa_talk',
    cat: 'talks',
    tag: 'Leader Talks',
    type: 'image',
    title: 'Leader Talk: CA & CFA Masterclass',
    body: 'A dedicated session for CA and CFA aspirants on corporate casework and clarity.',
    src: `${ASSETS_BASE}/gallery/cfa_talk.png`,
  },
  {
    id: 'jam_reel_2',
    cat: 'videos',
    tag: 'Reels & Clips',
    type: 'video',
    title: 'Reel 2: JAM 2.0 Speaking Clash',
    body: 'Fast-paced Just-A-Minute rounds showing quick progress and stage composure.',
    src: `${ASSETS_BASE}/gallery/jam_reel_2.mp4`,
  },
  {
    id: 'cv_review',
    cat: 'workshops',
    tag: 'Workshops & Meetups',
    type: 'image',
    title: 'CV Review & Mock Interviews',
    body: 'One-on-one resume feedback and structured mock interview practice.',
    src: `${ASSETS_BASE}/gallery/cv_review.png`,
  },
  {
    id: 'darpan_talk',
    cat: 'talks',
    tag: 'Leader Talks',
    type: 'image',
    title: 'Leader Talk: Darpan Vashishtha',
    body: 'Career blueprints, beating imposter syndrome, and authentic personal branding.',
    src: `${ASSETS_BASE}/gallery/darpan_talk.png`,
  },
  {
    id: 'turncoat',
    cat: 'battles',
    tag: 'Debates & Battles',
    type: 'image',
    title: 'Turncoat Debate Challenge',
    body: 'Impromptu turncoat rounds arguing both sides of a motion to build mental agility.',
    src: `${ASSETS_BASE}/gallery/turncoat.png`,
  },
  {
    id: 'startup_scaleup',
    cat: 'workshops',
    tag: 'Workshops & Meetups',
    type: 'image',
    title: 'StartUp to ScaleUp: Satya Mehta',
    body: 'Founding operations checklists, MVPs, and pitch frameworks for early-stage builders.',
    src: `${ASSETS_BASE}/gallery/startup_scaleup.png`,
  },
]

const C = `${ASSETS_BASE}/images/committee`

export const TENURES = [
  'Tenure 2026 - 2027',
  'Tenure 2025 - 2026',
  'Tenure 2024 - 2025',
  'Founding Tenure',
]

export const COMMITTEE = [
  {
    id: 'comm-megha',
    name: 'Megha',
    role: 'President',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Energetic', 'People-oriented', 'Cultivated mind'],
    img: `${C}/megha.png`,
  },
  {
    id: 'comm-nayna',
    name: 'Nayna',
    role: 'General Secretary',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Stoic', 'Levelheaded optimistic voice', 'Resolute leader'],
    img: `${C}/nayna.png`,
  },
  {
    id: 'comm-farahan',
    name: 'Farahan',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Curious Initiator', 'Vocal Visionary'],
    img: `${C}/farahan.png`,
  },
  {
    id: 'comm-nishita',
    name: 'Nishita',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Driven Dreamer', 'Articulate Organizer'],
    img: `${C}/nishita.png`,
  },
  {
    id: 'comm-indhuja',
    name: 'Indhuja',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Dynamic Explorer', 'Tech Catalyst'],
    img: `${C}/indhuja.png`,
  },
  {
    id: 'comm-deven',
    name: 'Deven',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Resourceful Strategist', 'Inspiring Collaborator'],
    img: `${C}/deven.png`,
  },
  {
    id: 'comm-sai',
    name: 'Sai',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Meticulous Planner', 'Operational Anchor'],
    img: `${C}/sai.png`,
  },
  {
    id: 'comm-ananya',
    name: 'Ananya',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Eloquent Communicator', 'Community Builder'],
    img: `${C}/ananya.png`,
  },
  {
    id: 'comm-somyaditya',
    name: 'Somyaditya',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Proactive Networker', 'Growth Catalyst'],
    img: `${C}/somyaditya.png`,
  },
  {
    id: 'comm-vedika',
    name: 'Vedika',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Empathetic Mentor', 'Creative Thinker'],
    img: `${C}/vedika.png`,
  },
  {
    id: 'comm-ankur',
    name: 'Ankur',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Dedicated Student Leader', 'Empowering Peers'],
  },
  {
    id: 'comm-tauheed',
    name: 'Tauheed',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Active Contributor', 'Youth Engagement Catalyst'],
  },
  {
    id: 'comm-dhruv',
    name: 'Dhruv',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Strategic Thinker', 'Initiative Driver'],
  },
  {
    id: 'comm-nikhil',
    name: 'Nikhil',
    role: 'Core Member',
    tenure: 'Tenure 2026 - 2027',
    traits: ['Energetic', 'People-oriented', 'Cultivated mind'],
    img: `${C}/nikhil.png`,
  },
]

export const COMMITTEE_BENEFITS = [
  {
    when: 'Onboarding Credential',
    title: 'Official Executive Offer Letter',
    desc: 'Authenticated appointment letter on formal InteractUp stationery certifying your tenure, role, and community credentials.',
  },
  {
    when: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    desc: 'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with a verifiable code.',
  },
  {
    when: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    desc: 'Bespoke reference letter for university admissions, venture grants, and leadership roles, authored from your performance and standing.',
  },
  {
    when: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    desc: 'Lifetime access to our closed executive alumni directory, senior corporate mentors, and all future Alum initiatives.',
  },
  {
    when: '20-Year Special Board Fund',
    title: 'Board Share & 20-Year Profit Endowment',
    desc: 'Annual distributions for 20 years post-tenure from the Special Board Fund, based on appreciation points, contribution, position, and conduct.',
  },
  {
    when: 'Annual Contribution Pool',
    title: 'Community Fund',
    desc: 'Every year, the amount collected in the Community Fund across the tenure is distributed at tenure end in the exact ratio of member contribution.',
  },
  {
    when: 'Milestone Unlocks',
    title: 'Many More Privileges',
    desc: 'Additional institutional benefits and roundtables unlock continuously as community milestones are achieved.',
  },
]

export const ANNOUNCEMENTS = [
  {
    id: 'ann-fluency',
    tag: 'Active Slots',
    date: 'May 2026',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    body: 'Mrs. Shweta Shukla has opened 2 remaining places in the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 participants to maximize personalized diagnostics.',
    cta: 'Book Slot Allocation',
    link: LINKS.fluencyForm,
  },
  {
    id: 'ann-bangalore',
    tag: 'Community Update',
    date: 'May 2026',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    body: 'An offline Bangalore mixer for CA, MBA, and tech builders next weekend. Exchange zero-ego referrals, get CV diagnostics, and build authentic peer connections.',
    cta: 'Request Invite',
    link: LINKS.community,
  },
  {
    id: 'ann-5000',
    tag: 'Milestone',
    date: 'May 2026',
    title: 'InteractUp Crosses 5,000 Confident Builders',
    body: 'Our community has reached 5,000 active members. Together we have solved over 400 business case outlines and helped 300+ students conquer stage anxiety.',
  },
]

export const STREAK_LEVELS = [
  { id: 'b2', name: 'Bronze 2', tier: 'bronze', desc: 'Bronze Medal Level 2' },
  { id: 'b1', name: 'Bronze 1', tier: 'bronze', desc: 'Bronze Medal Level 1' },
  { id: 's2', name: 'Silver 2', tier: 'silver', desc: 'Silver Medal Level 2' },
  { id: 's1', name: 'Silver 1', tier: 'silver', desc: 'Silver Medal Level 1' },
  { id: 'g2', name: 'Gold 2', tier: 'gold', desc: 'Gold Medal Level 2' },
  { id: 'g1', name: 'Gold 1', tier: 'gold', desc: 'Gold Medal Level 1 (Peak)' },
]

export const STREAK_RULES = [
  {
    title: 'Pauses on Loss',
    desc: 'Losing a round does not reset your rank. Your current level is preserved so you can focus on taking real speaking reps.',
  },
  {
    title: 'Reclaim & Resume',
    desc: 'When you lose at a ranked tier, your next victory defends and reclaims your saved rank before climbing onward.',
  },
  {
    title: 'Verified Achievements',
    desc: 'Official competition wins unlock verifiable achievement IDs that members can reference on CVs and LinkedIn.',
  },
]

export const LINKEDIN_ACCOMPLISHMENTS = [
  {
    id: 'fluency',
    label: 'Completed a weekly Fluency Debate session',
    build: (win) =>
      `UNLOCKED: Impromptu Speaking Milestone at InteractUp!\n\nI used to feel real stage anxiety when handed a microphone. Today, I made a breakthrough:\n\n"${win}"\n\nWeekly small-group fluency coaching batches with Mrs. Shweta Shukla are transforming my speaking confidence. With only 4 peers in a batch, everyone receives personal feedback.\n\nBest of all, the community is 100% free and supportive for students, MBAs, CAs, and creatives.\n\n#InteractUp #PublicSpeaking #StageFear #Confidence #StudentBuilders`,
  },
  {
    id: 'streak',
    label: 'Unlocked a Streak Rewards milestone',
    build: (win) =>
      `CONSISTENCY OVER PERFECTION: Streak Ladder Milestone at InteractUp!\n\nConsistency beats talent. This week I moved forward on the InteractUp Streak Ladder:\n\n"${win}"\n\nWhat makes this system special? A loss pauses your progress without wiping out your rank—encouraging steady weekly practice.\n\n#SoftSkills #CareerGrowth #Discipline #PublicSpeaking #InteractUp`,
  },
  {
    id: 'casing',
    label: 'Solved a corporate case study challenge',
    build: (win) =>
      `CASE STUDY CHALLENGE: Solved with InteractUp!\n\nThis week, I collaborated in a team of student builders to tackle a practical casing challenge:\n\n"${win}"\n\nNo transactional networking here—just structured thinking, operations casework, and honest peer feedback across MBA, CA, and tech backgrounds.\n\n#CaseStudy #ProblemSolving #StudentLeadership #InteractUp`,
  },
  {
    id: 'wellness',
    label: 'Shared a wellness milestone in Connect Circle',
    build: (win) =>
      `COMMUNITY THAT LISTENS: Inside Connect Circle at InteractUp\n\nWe talk endlessly about resumes, yet authentic peer support is just as vital. This week in Connect Circle:\n\n"${win}"\n\nCurated groups of 10–12 peers sharing campus pressures, reflections, and wins in a judgment-free space.\n\n#StudentWellness #PeerSupport #Community #InteractUp`,
  },
  {
    id: 'startup',
    label: 'Pitched a co-created startup idea at Hub',
    build: (win) =>
      `FROM IDEA TO EXECUTION: Startup Launchpad Check-In\n\nWe tested, refined, and pitched our early-stage startup concept with fellow builders at InteractUp:\n\n"${win}"\n\nFrom MVP testing to co-founder matching, weekly check-ins keep early builders accountable without transactional noise.\n\n#Startup #Builders #Entrepreneurship #InteractUp`,
  },
]

export const STARTUP = {
  intro: 'Turn ideas into real execution. Co-create early-stage products with peers and keep each other accountable every week.',
  checkin:
    'Our weekly peer check-in focuses on getting early feedback, clearing launch roadblocks, and building minimum viable products. Zero transactional card-swapping—just peer ownership.',
  pillars: [
    {
      title: 'MVP Testing',
      desc: 'Launch a simple, functional version of your product to the community and collect honest, practical feedback.',
    },
    {
      title: 'Co-Founder Matchmaking',
      desc: 'Meet CA, MBA, engineering, and design minds who complement your operating strengths.',
    },
    {
      title: 'Venture Pitching',
      desc: 'Share outlines and pitch decks inside safe, constructive weekend showcases.',
    },
  ],
  portal:
    'Submit your startup idea outline and list the skills you are looking for. InteractUp connects you with compatible student builders.',
}

export const NUTRIENTS = {
  intro: 'An invite-only weekly peer-learning network where student builders take turns teaching complex topics to each other.',
  how: 'Every week, close-knit groups of 6–7 members pick complex modern topics (operations, casing frameworks, startup models, AI, or valuation), study independently, and teach their topic in 10 minutes.',
  steps: [
    { step: '01', title: 'Pick', desc: 'Select one challenging modern topic for the week.' },
    { step: '02', title: 'Study', desc: 'Research and synthesize the core mechanics independently.' },
    { step: '03', title: 'Teach', desc: 'Present it clearly to your 6–7 peer circle in 10 minutes.' },
    { step: '04', title: 'Absorb', desc: 'Fast-track 6 other complex topics taught by your peers.' },
  ],
  benefits: [
    'Refines rapid thought structuring under strict 10-minute timers.',
    'Accelerates mastery by teaching complex ideas to smart peers.',
    'Builds lasting, zero-jealousy intellectual and professional alliances.',
  ],
  invite: 'To preserve high-quality discussions, batches are strictly invite-only. Join weekend showcases to earn your invitation.',
}

export const IMMERSION = {
  facts: [
    { label: 'Duration', value: '2–7 Days (Flexible)' },
    { label: 'Cohort Size', value: '20+ Students' },
    { label: 'Location', value: 'New Delhi' },
    { label: 'Starting From', value: '₹3,000 / student / day' },
  ],
  cycle: [
    {
      num: '01',
      title: 'Applied Simulation',
      desc: 'Students navigate ambiguous briefs, live markets, and constrained resources.',
    },
    {
      num: '02',
      title: 'Facilitated Debrief',
      desc: 'External trainers dissect decision-making, biases, and team dynamics after each round.',
    },
    {
      num: '03',
      title: '360° Observation',
      desc: 'Continuous tracking of leadership, composure, and analytical clarity beyond classroom grades.',
    },
    {
      num: '04',
      title: 'Faculty Insights',
      desc: 'Partner institutions receive a qualitative cohort summary of strengths and growth areas.',
    },
  ],
  competencies: [
    'Leadership & Decision-Making',
    'Teamwork & Collaboration',
    'Critical Thinking & Logic',
    'Communication & Negotiation',
    'Creativity & Innovation',
    'Adaptability & Composure',
    'Entrepreneurial Initiative',
    'Analytical & Data Reasoning',
    'Digital & Technical Fluency',
    'Ethical Judgement',
    'Executive Stage Presence',
    'Crisis & Resource Management',
  ],
  workshops: [
    {
      title: 'Personality & Leadership Workshops',
      desc: 'Expert-led sessions with external trainers focused on self-awareness and executive presence.',
    },
    {
      title: 'AdMack',
      desc: 'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.',
    },
    {
      title: 'Business Pitch',
      desc: 'Convert a raw concept into a structured, defensible business pitch under time constraints.',
    },
    {
      title: 'The Spotlight Arena & Creative Showdown',
      desc: 'Spontaneous public speaking on stage alongside unconventional team execution challenges.',
    },
  ],
  assessment: [
    'Leadership & Ownership',
    'Confidence & Expression',
    'Initiative & Risk-Taking',
    'Emotional Intelligence',
    'Negotiation & Tact',
    'Pressure Decisions',
    'Team Accountability',
    'Final Standings & Awards',
  ],
  market: {
    body: 'Teams receive a starting seed amount and must multiply its value through real tasks in a live Delhi market—applying unit economics, customer discovery, problem-solving, and live negotiation.',
    skills: [
      'Entrepreneurial Opportunity Spotting',
      'Quantitative Pricing & Margins',
      'Live Stakeholder Negotiation',
      'Resource & Capital Optimisation',
      'Customer & Market Discovery',
      'Digital & Pitch Analytics',
    ],
  },
  games: [
    {
      title: 'The Sealed Brief',
      cat: 'strategy',
      focus: 'Information-Based Strategy',
      fit: 'All Disciplines',
      desc: 'Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy.',
    },
    {
      title: 'Blind Commander',
      cat: 'leadership',
      focus: 'Communication & Coordination',
      fit: 'Management & Engineering',
      desc: 'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.',
    },
    {
      title: 'Survival Simulation',
      cat: 'strategy',
      focus: 'Resource Management',
      fit: 'All Disciplines',
      desc: 'Forces rapid prioritisation of scarce assets when every allocation carries an immediate trade-off.',
    },
    {
      title: 'Build Under Pressure',
      cat: 'technical',
      focus: 'Creative & Technical Execution',
      fit: 'Engineering & Design',
      desc: 'Combines rapid ideation with hands-on structural or workflow prototyping against a ticking clock.',
    },
    {
      title: 'The Great Negotiation',
      cat: 'leadership',
      focus: 'Strategic Decision-Making',
      fit: 'Management, Law & Policy',
      desc: 'Multi-party negotiation where teams balance competition, alliances, and InteractUp Credits.',
    },
    {
      title: 'The Final Code',
      cat: 'strategy',
      focus: 'Observation & Logic',
      fit: 'All Disciplines',
      desc: 'High-stakes analytical puzzle requiring sharp observation, pattern recognition, and teamwork.',
    },
    {
      title: 'The Market Pulse',
      cat: 'technical',
      focus: 'Quantitative & Pricing',
      fit: 'Commerce & Management',
      desc: 'Data-driven market simulation testing unit economics, demand forecasting, and margin strategy.',
    },
    {
      title: 'Digital & Tech Sprint',
      cat: 'technical',
      focus: 'Applied Technical Thinking',
      fit: 'Computer Science & STEM',
      desc: 'Teams architect a rapid digital workflow or AI-assisted solution for a real urban challenge.',
    },
    {
      title: 'Crisis Room Simulation',
      cat: 'leadership',
      focus: 'Crisis Leadership',
      fit: 'Management & Media',
      desc: 'Simulated PR, operational, and stakeholder emergencies requiring calm, decisive action.',
    },
    {
      title: 'Boardroom Ethics Dilemma',
      cat: 'leadership',
      focus: 'Ethical Judgement',
      fit: 'Law, Policy & MBA',
      desc: 'Evaluates principled decision-making when commercial incentives clash with stakeholder trust.',
    },
  ],
  featuredLandmarks: [
    {
      name: 'India Gate',
      tag: 'National Landmark',
      desc: 'Iconic civic monument along Kartavya Path offering historical context and evening reflection.',
    },
    {
      name: 'Qutub Minar',
      tag: 'UNESCO Heritage',
      desc: 'Architectural landmark inviting observation of Delhi’s medieval history and craft.',
    },
    {
      name: "Humayun's Tomb",
      tag: 'UNESCO Heritage',
      desc: 'Garden tomb complex offering serene spatial scale and Mughal heritage.',
    },
    {
      name: 'Pradhanmantri Sangrahalaya',
      tag: 'Governance & Policy',
      desc: 'Interactive national museum chronicling India’s leadership and democratic milestones.',
    },
    {
      name: 'Connaught Place & Janpath',
      tag: 'Commercial Circuit',
      desc: 'Historic commercial heart of New Delhi ideal for market observation and live customer discovery.',
    },
  ],
  landmarks: [
    'India Gate',
    'Qutub Minar',
    "Humayun's Tomb",
    'Lotus Temple',
    'Red Fort',
    'Connaught Place',
    'Janpath Market',
    'Pradhanmantri Sangrahalaya',
    'National Museum',
    'Dilli Haat',
    'Lodhi Garden',
    'Purana Qila & Rajghat',
  ],
  days: [
    {
      id: 'day1',
      label: 'Day 1',
      title: 'Day 1 — Arrival, Workshops & Market Kickoff',
      items: [
        'Early-morning arrival in New Delhi & accommodation check-in',
        'Orientation, icebreakers, and introductory team-building challenges',
        'Expert-led interactive workshop & personality-based activities',
        'Strategic competitions and initial Real Delhi Market Challenge',
        'Evening live singer performance with interactive jamming session',
      ],
    },
    {
      id: 'day2',
      label: 'Day 2',
      title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
      items: [
        'Practical market-based challenge execution & team competitions',
        'Curated mind games, technical sprints, and decision-making arenas',
        'Guided Delhi sightseeing & city exposure across key landmarks',
        'Open-stage student talent showcase & fun performances',
        'Grand Finale closing ceremony with awards, prizes & InteractUp Credits',
      ],
    },
    {
      id: 'day3',
      label: 'Day 3',
      title: 'Day 3 — Morning Check-Out (2-Day Cohorts)',
      items: [
        'Accommodation check-out by 11:00 AM',
        'Group departure with faculty cohort debrief and post-immersion pathways',
      ],
    },
    {
      id: 'ext',
      label: 'Days 3–7+',
      title: 'Extendable Days (Days 3 to 7+) — Deep Immersion Modules',
      items: [
        'Corporate, startup, or NCR industry visits tailored to your academic department',
        'Extended multi-round hackathons, policy debates, or quantitative case competitions',
        'Additional Delhi cultural & intellectual circuits (Pradhanmantri Sangrahalaya, National Museum, Dilli Haat)',
        'Final-day Grand Finale, faculty feedback debrief, and departure',
      ],
    },
  ],
  coverage: [
    'Student accommodation',
    'Meals throughout the immersion',
    'Real Delhi Market Challenge & simulations',
    'Expert workshops & external facilitators',
    'Behavioural tracking & InteractUp Credits',
    'Mind games & technical sprints',
    'Guided Delhi sightseeing & local transfers',
    'On-ground coordination & materials',
  ],
  outcomes: [
    'Stronger confidence & public communication',
    'Practical teamwork & peer leadership',
    'Sharper analytical & pricing decisions',
    'Adaptability in unfamiliar environments',
    'Entrepreneurial & quantitative thinking',
    'Clear awareness of personal strengths',
    'Cross-campus & metro exposure',
    'Pathways to December Youth Summit & Winners’ Arena',
  ],
  ctaHeading: 'Ready to Experience the Movement?',
  ctaBody:
    'Join 5,000+ ambitious students across India. Participate in our next impromptu speaking challenge or bring an InteractUp chapter to your college.',
  ctaWhatsappUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  ctaPartnerUrl: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
}

export const IMPACT = {
  heroTag: 'Pan-India Movement • 5,000+ Voices',
  heroTitle: 'WHERE NERVOUS TALKERS BECOME NATIONAL LEADERS.',
  heroLead:
    'InteractUp was born with a singular mission: to eradicate stage anxiety, dismantle transactional networking, and build a peer-led sanctuary where college students, young MBAs, and aspiring professionals discover the power of their voice.',
  metrics: [
    { num: '5,000+', label: 'Active Student Members', sub: 'Across 45+ premier institutions' },
    { num: '120+', label: 'National Showcases', sub: 'Impromptu & parliamentary formats' },
    { num: '45+', label: 'Campus Chapters', sub: 'Tier-1 B-schools to regional universities' },
    { num: '15,000+', label: 'Peer Connections', sub: 'Zero business-card transactional bias' },
    { num: '98%', label: 'Anxiety Reduction', sub: 'Reported within first 3 speaking cohorts' },
  ],
  pillars: [
    {
      num: '01',
      title: 'Fearless Impromptu Expression',
      desc: 'We throw away rehearsed scripts. Members practice spontaneous 2-minute table topics with instant, loving feedback, making fear on stage vanish forever.',
    },
    {
      num: '02',
      title: 'Non-Transactional Fellowship',
      desc: 'No corporate pretenses or resume bragging. First-year undergrads connect as genuine peers with top-tier MBA scholars and startup builders.',
    },
    {
      num: '03',
      title: 'Placement & Corporate Edge',
      desc: 'Members master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling that wins dream placements.',
    },
    {
      num: '04',
      title: 'Mental Wellness & Sanctuary',
      desc: 'Academic burnout and social isolation are real. Our weekly curated wellness mixers offer an empathetic space to de-stress and be heard.',
    },
  ],
  hallOfFame: [
    {
      tag: 'Flagship Event',
      title: 'National Inter-College Impromptu Debate Championship',
      desc: 'Over 1,200 delegates from across 35 campuses competed in spontaneous clash rounds, adjudicated by seasoned debate masters and corporate alumni.',
    },
    {
      tag: 'Community Outreach',
      title: 'Tier-2 & Tier-3 Equal Expression Fellowship',
      desc: 'Sponsored 100% free speech coaching and English fluency cohorts for over 850 students from small-town colleges seeking equal placement footing.',
    },
    {
      tag: 'Executive Mentorship',
      title: 'Corporate Leaders Fireside & Casing Conclave',
      desc: 'Partnered with industry directors and McKinsey/BCG alumni to deliver practical casing masterclasses and boardroom communication simulations.',
    },
  ],
  testimonials: [
    {
      quote:
        'In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.',
      name: 'Arjun S.',
      role: 'MBA Student, Class of 2026',
    },
    {
      quote:
        'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.',
      name: 'Rhea K.',
      role: 'Undergraduate Leader, Delhi Chapter',
    },
    {
      quote:
        'The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind you makes you unstoppable.',
      name: 'Tanvi M.',
      role: 'Core Committee Member',
    },
  ],
  ctaHeading: 'Ready to Experience the Movement?',
  ctaBody:
    'Join 5,000+ ambitious students across India. Participate in our next impromptu speaking challenge or bring an InteractUp chapter to your college.',
  ctaWhatsappUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  ctaPartnerUrl: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
}

export const PARTNER_OFFERS = {
  brand: {
    title: 'Work with 5,000+ students who actually show up',
    intro:
      'InteractUp members volunteer to speak first, organize showcases, and solve real cases. Partner with us to meet ambitious students inside rooms where they are genuinely engaged.',
    ways: [
      {
        title: 'Sponsor a National Competition',
        desc: 'Put your brand on a national debate, case challenge, or pitch arena and co-design the problem brief.',
      },
      {
        title: 'Host a Leader Talk or Workshop',
        desc: 'Run a live session with your engineering, product, or HR leaders on skills your teams value.',
      },
      {
        title: 'Discover Pre-Vetted Talent',
        desc: 'Connect with students who have demonstrated stage composure, casing rigour, and teamwork.',
      },
      {
        title: 'Co-Create Campus Campaigns',
        desc: 'Build authentic interactive challenges with students rather than running passive display ads.',
      },
    ],
  },
  college: {
    title: 'Bring InteractUp to your campus',
    intro:
      'Students from 45+ colleges already participate across our cohorts. Partner to launch a chapter, host showcases, or bring a faculty-tracked cohort to New Delhi.',
    ways: [
      {
        title: 'Start a Campus Chapter',
        desc: 'Launch a student-run InteractUp chapter supported directly by the National Core Committee.',
      },
      {
        title: 'Host a Speaking Showcase',
        desc: 'Bring our signature impromptu debate or mock-press tournament to your annual fest or department.',
      },
      {
        title: 'Small-Group Fluency Coaching',
        desc: 'Provide structured 4-person coaching pathways for students struggling with interview or stage anxiety.',
      },
      {
        title: 'University Immersion Cohorts',
        desc: 'Bring 20+ students to New Delhi for 2–7 days of live market challenges and behavioural tracking.',
      },
    ],
  },
}

export const BOOTH_TOPICS = [
  'Why pineapple on pizza is a masterclass in corporate casing strategy',
  'How to explain LinkedIn personal branding to your traditional grandmother',
  'Should standard university degrees be replaced by startup casing chapter matches?',
  'Why making friends at a wellness lounge beats transactional professional networking',
  'How impromptu public speaking conquered my stage fear in less than 3 days',
  'The operations strategy behind running a viral virtual Gen-Z community hub',
  'Why soft skills and emotional wellness are the ultimate modern hard skills',
  'If you had to launch a startup with the peer sitting next to you, what would you co-create?',
  'Why CA/MBA students should dump transactional card-swapping for authentic wellness chapter circles',
  'How modern theatre and script-reading help builders overcome speaking anxiety',
  'The best lesson you learned outside a classroom',
  'Is being busy the same as being productive?',
]

export const FILLER_WORDS = [
  'um',
  'umm',
  'uh',
  'uhh',
  'uhm',
  'er',
  'erm',
  'hmm',
  'like',
  'you know',
  'actually',
  'basically',
  'literally',
  'sort of',
  'kind of',
  'i mean',
]

export const STOP_WORDS = new Set([
  'why', 'how', 'should', 'the', 'and', 'for', 'with', 'than', 'this', 'that', 'you', 'your',
  'what', 'less', 'more', 'into', 'next', 'under', 'been', 'from', 'most', 'over', 'are',
  'can', 'our', 'all', 'is', 'a', 'an', 'in', 'to', 'of', 'on', 'by', 'at', 'my', 'his', 'her',
  'their', 'its', 'it', 'we', 'they', 'i', 'me', 'us', 'them', 'he', 'she', 'was', 'were',
  'be', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'but', 'so', 'if', 'or', 'as',
  'because', 'very', 'just', 'now', 'then', 'there', 'here', 'also', 'too', 'any', 'some',
  'would', 'could', 'will', 'shall', 'about', 'above', 'below', 'between', 'both', 'each', 'few',
])

export const COMMUNICATION_CONCEPTS = [
  'speak', 'speaking', 'speech', 'talk', 'talking', 'express', 'expression', 'expressing',
  'communicate', 'communication', 'communicating', 'interpersonal', 'confidence', 'confident',
  'fear', 'anxiety', 'nervous', 'nervousness', 'articulate', 'articulation', 'voice', 'vocal',
  'message', 'audience', 'conversation', 'conversations', 'practice', 'practicing', 'skill', 'skills',
  'learn', 'learning', 'improve', 'improving', 'improvement', 'mindset', 'connect',
  'connection', 'relationship', 'relationships', 'impact', 'perspective', 'perspectives', 'idea', 'ideas',
  'share', 'sharing', 'presentation', 'presenting', 'pitch', 'pitching', 'influence', 'presence',
]

export const TOPIC_KNOWLEDGE = {
  pizza: {
    domainTerms: [
      'customer', 'market', 'product', 'taste', 'flavor', 'sweet', 'savory', 'topping', 'decision',
      'polarizing', 'risk', 'bold', 'choice', 'divide', 'brand', 'controversial', 'consumer', 'opinion',
      'stand', 'differentiate', 'segment', 'loyalty', 'preference', 'pineapple', 'crust', 'strategy',
      'casing', 'consulting', 'marketing', 'audience', 'debate', 'positioning', 'target',
    ],
    alienKeywords: ['cricket', 'football', 'gym', 'workout', 'hospital', 'doctor'],
  },
  grandmother: {
    domainTerms: [
      'explain', 'family', 'elder', 'social media', 'internet', 'profile', 'post', 'posts', 'career',
      'job', 'opportunity', 'reputation', 'community', 'resume', 'company', 'recruit', 'network',
      'networking', 'modern', 'workplace', 'story', 'trust', 'generation', 'grandma', 'relatives',
      'values', 'word of mouth', 'digital', 'platform', 'online', 'professional',
    ],
    alienKeywords: ['cooking', 'cook', 'recipe', 'kitchen', 'bake', 'baking', 'resort', 'hotel'],
    allowedAnalogyPhrases: ['like', 'metaphor', 'analogy', 'as if', 'recipe for success'],
  },
  university: {
    domainTerms: [
      'practical', 'skills', 'real world', 'job', 'career', 'learning', 'theory', 'knowledge',
      'employment', 'industry', 'experience', 'replace', 'curriculum', 'traditional', 'value',
      'worth', 'future', 'degree', 'degrees', 'college', 'portfolio', 'showcase', 'hire',
      'hiring', 'talent', 'proof of work', 'projects', 'practicality',
    ],
    alienKeywords: ['cooking', 'recipe', 'kitchen', 'fashion', 'makeup'],
  },
  'wellness lounge': {
    domainTerms: [
      'authentic', 'people', 'bonds', 'mental', 'support', 'vulnerable', 'genuine', 'friend',
      'friendship', 'relationship', 'talk', 'community', 'human', 'heart', 'safe', 'pressure',
      'judgment', 'conversations', 'networking', 'transactional', 'business cards', 'burnout',
      'stress', 'empathy', 'wellbeing', 'listen', 'listening', 'unwind', 'belonging',
    ],
    alienKeywords: ['cryptocurrency', 'blockchain', 'bitcoin', 'trading', 'stocks'],
  },
  'stage fear': {
    domainTerms: [
      'audience', 'voice', 'hands', 'shaking', 'nervous', 'anxiety', 'butterflies', 'mic',
      'breathe', 'breathing', 'words', 'confidence', 'fluent', 'practice', 'overcome', 'scared',
      'terrified', 'shyness', 'courage', 'mind', 'adrenaline', 'stage', 'freeze', 'freezing',
      'panic', 'preparation', 'exposure', 'comfort zone', 'spotlight',
    ],
    alienKeywords: ['cooking', 'recipe', 'crypto', 'coding', 'software'],
  },
  viral: {
    domainTerms: [
      'growth', 'members', 'engagement', 'algorithm', 'content', 'reach', 'platform', 'online',
      'retention', 'scale', 'community', 'moderation', 'events', 'whatsapp', 'culture',
      'gen-z', 'student', 'campus', 'ambassador', 'word of mouth', 'hype', 'network effect',
    ],
    alienKeywords: ['hospital', 'surgery', 'medicine', 'doctor'],
  },
  'soft skills': {
    domainTerms: [
      'empathy', 'communication', 'listening', 'leadership', 'eq', 'interpersonal', 'teamwork',
      'feelings', 'human', 'negotiation', 'collaboration', 'workplace', 'career', 'success',
      'future', 'artificial intelligence', 'ai', 'automation', 'adaptability', 'critical thinking', 'persuasion',
    ],
    alienKeywords: ['cooking', 'football', 'cricket', 'gaming'],
  },
  'co-create': {
    domainTerms: [
      'founder', 'company', 'problem', 'solution', 'product', 'market', 'customer', 'build',
      'revenue', 'partner', 'team', 'app', 'service', 'solve', 'venture', 'industry',
      'prototype', 'mvp', 'ideation', 'startup', 'brainstorm', 'execution', 'pitch',
    ],
    alienKeywords: ['cooking', 'cricket', 'astrology', 'horoscope'],
  },
  'ca/mba': {
    domainTerms: [
      'corporate', 'career', 'human', 'authentic', 'connections', 'network', 'friend', 'support',
      'pressure', 'exams', 'placement', 'internship', 'business cards', 'mental', 'wellness',
      'peers', 'finance', 'consulting', 'hustle', 'burnout', 'balance', 'circle',
    ],
    alienKeywords: ['cooking', 'cricket', 'football', 'gaming'],
  },
  theatre: {
    domainTerms: [
      'acting', 'drama', 'voice', 'projection', 'role', 'character', 'rehearse', 'rehearsal',
      'stage', 'presence', 'body language', 'expression', 'express', 'script', 'fear', 'vocal',
      'performer', 'speak', 'speaking', 'speech', 'talk', 'interpersonal', 'skills', 'confidence',
      'dialogue', 'improv', 'impromptu', 'audience', 'empathy', 'storytelling', 'overcome',
    ],
    alienKeywords: ['crypto', 'coding', 'finance', 'accounting'],
  },
  classroom: {
    domainTerms: [
      'school', 'college', 'lesson', 'experience', 'life', 'teacher', 'fail', 'failure',
      'friends', 'mentor', 'real world', 'internship', 'travel', 'mistake', 'learn', 'growth',
    ],
  },
  busy: {
    domainTerms: [
      'busy', 'productive', 'focus', 'priority', 'priorities', 'time', 'work', 'output',
      'outcome', 'results', 'calendar', 'burnout', 'deep work', 'goals', 'clarity', 'effort',
    ],
  },
}

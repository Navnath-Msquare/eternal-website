export interface HeroSlide {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  caption: string;
  trustBadge: string;
}

export interface MarqueeCard {
  id: string;
  image: string;
  prompt: string;
  tag: string;
  meta: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  highlight: string;
}

export interface AppPreviewSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  mockHeader: string;
  mockSubheader: string;
  mockCards: Array<{ title: string; detail: string }>;
}

export interface PlanTier {
  id: 'free' | 'lite' | 'plus' | 'gold';
  name: string;
  badge?: string;
  monthlyPrice: string;
  yearlyPrice: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface CoupleStory {
  id: string;
  names: string;
  matchTag: string;
  quote: string;
  image: string;
  timeline: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'golden-hour',
    image: '/slides/slide-1.jpg',
    eyebrow: 'Verified Local Profiles',
    title: 'Real Coffee Dates, Not Endless Swipes',
    caption:
      'Meet people within 50 km who actually completed their profiles and want something genuine.',
    trustBadge: 'Selfie Verified',
  },
  {
    id: 'evening-walk',
    image: '/slides/slide-2.jpg',
    eyebrow: 'India Privacy Shield Active',
    title: 'Date Privately With Full Peace of Mind',
    caption:
      'Blocked screenshots on Discover & Likes, plus pre-block phone numbers of family, coworkers, or exes.',
    trustBadge: 'Screenshots Blocked',
  },
  {
    id: 'candlelight',
    image: '/slides/slide-3.jpg',
    eyebrow: 'Designed to Be Deleted',
    title: 'Find Your Person and Leave the App',
    caption:
      'Intentional prompts, transparent safety checks, and affordable Eternal Lite filters to help you meet faster.',
    trustBadge: 'Fair Appeals Promise',
  },
];

export const MARQUEE_CARDS: MarqueeCard[] = [
  {
    id: 'm1',
    image: '/slides/slide-1.jpg',
    prompt: 'Two truths and a lie: I make better filter coffee than most cafes.',
    tag: 'Verified Profile',
    meta: 'Long-Term Relationship',
  },
  {
    id: 'm2',
    image: '/slides/couple-coffee.jpg',
    prompt: 'First date idea: sunset coffee and a real conversation with phones away.',
    tag: 'Intentional Dating',
    meta: 'Face Checked',
  },
  {
    id: 'm3',
    image: '/slides/slide-2.jpg',
    prompt: 'My ideal Sunday: morning walk, masala chai, and zero screen time.',
    tag: 'Privacy Protected',
    meta: 'Complete Bio & Prompts',
  },
  {
    id: 'm4',
    image: '/slides/couple-terrace.jpg',
    prompt: 'Green flag I look for: someone who laughs easily and listens deeply.',
    tag: 'Face Checked',
    meta: 'Verified Photos Only',
  },
  {
    id: 'm5',
    image: '/slides/slide-3.jpg',
    prompt: 'Let us skip small talk and try the best cheesecake spot in town.',
    tag: 'Contact Block List',
    meta: '18+ Verified Adult',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Verify Identity & Age',
    description:
      'Sign in quickly with mobile OTP, confirm your 18+ age via calendar DOB, and earn a Face Check selfie badge so matches know you are real.',
    highlight: 'Zero bot or stub accounts',
  },
  {
    step: '02',
    title: 'Lock Your Privacy Shield',
    description:
      'Add phone numbers of family, colleagues, or exes to your block list before you start swiping—and stay protected by native screenshot blocking.',
    highlight: 'Mutual contact exclusion',
  },
  {
    step: '03',
    title: 'Connect & Meet Offline',
    description:
      'Discover completed profiles within 50 km, reply directly to thoughtful prompts instead of sending "hey", and delete Eternal once you meet your person.',
    highlight: 'Unlimited match chat',
  },
];

export const APP_PREVIEW_SLIDES: AppPreviewSlide[] = [
  {
    id: 'near-me',
    badge: 'Smart Local Discovery',
    title: 'Within 50 km — Only Complete Profiles',
    description:
      'No ghost profiles or random accounts from across the country. Eternal prioritizes members near you who completed their bio, photos, and interests.',
    highlights: [
      'GPS distance sorting shows closest matches first',
      'Filters out incomplete or unverified stub accounts',
      'Optional custom boundaries with Eternal Lite',
    ],
    mockHeader: 'Discover Matches',
    mockSubheader: '18 / 20 likes left today • Screenshots Blocked',
    mockCards: [
      { title: 'Diya, 25', detail: 'Verified Profile • Coffee & Weekend Treks' },
      { title: 'Aarav, 27', detail: 'Selfie Verified • Architecture & Cycling' },
      { title: 'Meera, 24', detail: 'Complete Bio • Books & Live Music' },
    ],
  },
  {
    id: 'prompts',
    badge: 'Intentional Prompts',
    title: 'Start Conversations That Actually Flow',
    description:
      'Every profile pairs real photos with personality prompts and relationship intent tags, making it effortless to break the ice with genuine warmth.',
    highlights: [
      'Reply directly to any prompt or photo caption',
      'Clear intent tags: Long-Term, Marriage, or Exploring',
      'Shared interest badges highlight common ground fast',
    ],
    mockHeader: 'Profile Prompts & Intent',
    mockSubheader: 'Reply to spark a real chat',
    mockCards: [
      { title: 'My Sunday Ritual', detail: 'Morning filter coffee, playlist & bookstore browse' },
      { title: 'Looking For', detail: 'Long-term partner • Honest, kind & curious' },
      { title: 'First Date Vibe', detail: 'Cozy rooftop chai or dessert walk at dusk' },
    ],
  },
  {
    id: 'privacy',
    badge: 'India Privacy Push',
    title: 'Screenshot Shield & Pre-Sign-Up Contact Blocking',
    description:
      'Built specifically for privacy-conscious singles. Prevent profile screenshots on Discover and Likes You, and block numbers of colleagues, relatives, or exes upfront.',
    highlights: [
      'Native screenshot blocking on sensitive screens',
      'Mutual phone contact exclusion before discovery',
      'Mandatory Face Check selfie option for safer trust',
    ],
    mockHeader: 'Privacy & Block List',
    mockSubheader: 'Hide profile from known contacts',
    mockCards: [
      { title: 'Discover Screen Shield', detail: 'Active • Captures blocked' },
      { title: 'Hidden Contact #1', detail: '+91 98•••••01 (Colleague)' },
      { title: 'Selfie Face Check', detail: 'Verified • Badge Active' },
    ],
  },
  {
    id: 'fairness',
    badge: 'Trust & Safety',
    title: 'Zero Unexplained Bans & High-Risk Screening',
    description:
      'Unlike apps that ban silently without recourse, Eternal provides exact moderation reasons, automatic screening against repeat offenders, and human ban appeal reviews.',
    highlights: [
      'Clear written moderation reason on every restriction',
      '1-tap Fair Appeal submission & refund review option',
      'Automatic quarantine for flagged repeat offenders',
    ],
    mockHeader: 'Account Standing & Appeals',
    mockSubheader: 'Transparent human review process',
    mockCards: [
      { title: 'Status Visibility', detail: 'Reason shown clearly in app' },
      { title: 'Fair Appeal Queue', detail: 'Reviewed with written notes' },
      { title: 'Repeat-Offender Hold', detail: 'Flagged users removed fast' },
    ],
  },
];

export const PLAN_TIERS: PlanTier[] = [
  {
    id: 'free',
    name: 'Eternal Free',
    monthlyPrice: '₹0',
    yearlyPrice: '₹0',
    description: 'Everything you need to start meaningful conversations nearby.',
    features: [
      '20 curated daily likes',
      'Near Me discovery (50 km)',
      'Screenshot Shield & Contact Block List',
      'Unlimited real-time chat on matches',
    ],
  },
  {
    id: 'lite',
    name: 'Eternal Lite',
    badge: 'Budget Filter Pass',
    monthlyPrice: '₹149',
    yearlyPrice: '₹1,199',
    description: 'Affordable filter upgrades for price-sensitive members.',
    featured: true,
    features: [
      'Verified Faces Only filter',
      'Lifestyle & relationship intent filters',
      'Custom city & neighborhood boundaries',
      'Same privacy shield & fair safety tools',
    ],
  },
  {
    id: 'plus',
    name: 'Eternal Plus',
    monthlyPrice: '₹499',
    yearlyPrice: '₹3,999',
    description: 'See everyone who liked you and boost daily outreach.',
    features: [
      '200 daily likes per day',
      'See full Likes You list immediately',
      'All Eternal Lite extra filters & boundaries',
      'Ad-free experience',
    ],
  },
  {
    id: 'gold',
    name: 'Eternal Gold',
    badge: 'All Access',
    monthlyPrice: '₹899',
    yearlyPrice: '₹6,999',
    description: 'Maximum visibility and priority placement for intentional daters.',
    features: [
      'Priority discovery placement nearby',
      'Full Likes You + Verified-only filters',
      '200 daily likes + unlimited custom cities',
      'Dedicated safety & priority support',
    ],
  },
];

export const COUPLE_STORIES: CoupleStory[] = [
  {
    id: 's1',
    names: 'Rohan & Aditi',
    matchTag: 'Matched on Coffee & Weekend Treks',
    quote:
      'We lived just minutes apart and matched over our shared love for weekend treks. Having verified profiles and screenshot protection made meeting offline feel completely safe.',
    image: '/slides/couple-coffee.jpg',
    timeline: 'Deleted Eternal after 6 weeks',
  },
  {
    id: 's2',
    names: 'Kabir & Meera',
    matchTag: 'Matched via Contact-Safe Discovery',
    quote:
      'Blocking work contacts upfront gave me confidence to actually share real photos. Eternal Lite let me filter by relationship intent without paying luxury prices.',
    image: '/slides/couple-terrace.jpg',
    timeline: 'Together for 8 months',
  },
  {
    id: 's3',
    names: 'Vikram & Tara',
    matchTag: 'Matched on Intentional Prompts',
    quote:
      'No noisy gimmicks or dead accounts — everyone nearby had real bios and verified selfies. Our first dessert date turned into four hours of talking.',
    image: '/slides/slide-1.jpg',
    timeline: 'Deleted Eternal in November',
  },
];

export const DATING_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does pre-sign-up Contact Blocking work?',
    answer:
      'During onboarding (or anytime in Privacy Settings), you can enter phone numbers of family, coworkers, or exes. Eternal blocks mutual visibility immediately so neither profile ever appears in Discover or Likes.',
  },
  {
    id: 'faq-2',
    question: 'Are screenshots really blocked inside the app?',
    answer:
      'Yes. Eternal enables native screen-capture protection across Discover cards, full photo galleries, and Likes You screens so your personal photos stay private.',
  },
  {
    id: 'faq-3',
    question: 'Why does Eternal require completed profiles and Face Check?',
    answer:
      'Empty profiles waste everyone’s time. Every member must complete their bio, prompts, and 18+ calendar verification before appearing in discovery, while Face Check selfies confirm real identity.',
  },
  {
    id: 'faq-4',
    question: 'Can I actually match and chat on Eternal Free?',
    answer:
      'Yes. Eternal Free includes 20 curated daily likes, 50 km nearby discovery, full Privacy Shield, and unlimited real-time messaging with your matches—no paywall just to reply.',
  },
  {
    id: 'faq-5',
    question: 'What if my account is ever flagged or restricted?',
    answer:
      'Eternal never issues silent shadow bans. Any restriction includes a clear written reason and a 1-tap Fair Appeal workflow reviewed by humans, including subscription refund review if applicable.',
  },
];

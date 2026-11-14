import { ImageKey } from './images';

/** All editable copy and structure for the page lives here. */

export interface NavItem {
  readonly label: string;
  readonly id: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Our Products', id: 'products' },
  { label: 'Our Approach', id: 'approach' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

export const HERO = {
  eyebrow: 'Kumar Agro Farms',
  titleLead: 'Rooted in Nature.',
  titleAccent: 'Growing with Purpose.',
  text: 'Discover Kumar Agro Farms — where agriculture, quality, and a deep connection with nature come together.',
  primaryCta: 'Explore Our Products',
  secondaryCta: 'Discover Our Farm',
} as const;

export const ABOUT = {
  eyebrow: 'About Kumar Agro Farms',
  title: 'Growing a Better Tomorrow, One Harvest at a Time.',
  // EDITABLE: add the real story of the farm (founding, people, place) here.
  paragraphs: [
    'Kumar Agro Farms is an agricultural brand built around a simple idea: good food and fine natural products begin with patience, care and respect for the land.',
    'From the delicate threads of kesar to everyday staples like wheat and corn, from fresh mushrooms to lustrous pearls, our range brings together crops and products that each tell their own story of nature at work.',
  ],
  highlight:
    'We believe the best harvests come from paying attention — to the soil, the seasons and the people who depend on both.',
  // EDITABLE: add verified facts (founding year, farm area, team size...) as { value, label } pairs.
  facts: [] as readonly { value: string; label: string }[],
} as const;

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly number: string;
  readonly kicker: string;
  readonly description: string;
  readonly image: ImageKey;
  readonly secondaryImage?: ImageKey;
  readonly enquiry: string;
}

export const PRODUCTS_INTRO = {
  eyebrow: 'Our Products',
  title: 'What We Grow. What We Bring to You.',
  text: 'From the richness of saffron to the goodness of grains, explore the diverse offerings of Kumar Agro Farms.',
} as const;

// Descriptions are intentionally factual and conservative: no certifications, grading,
// origin, health or cultivation-method claims. Add them here only when verified.
export const PRODUCTS: readonly Product[] = [
  {
    id: 'kesar',
    name: 'Kesar (Saffron)',
    number: '01',
    kicker: 'The crimson thread',
    description:
      'Saffron is made from the slender crimson stigmas of the Crocus sativus flower. Delicate, aromatic and long treasured in kitchens and traditions around the world, kesar is a small luxury with a big presence.',
    image: 'saffronThreads',
    secondaryImage: 'saffronPetals',
    enquiry: 'Enquire about Kesar (Saffron)',
  },
  {
    id: 'mushrooms',
    name: 'Mushrooms',
    number: '02',
    kicker: 'Earthy & tender',
    description:
      'Soft in texture and gently earthy in flavour, mushrooms bring depth to everyday cooking. Grown indoors or in the wild, they are one of the most versatile ingredients in the kitchen.',
    image: 'mushroomHarvest',
    enquiry: 'Enquire about Mushrooms',
  },
  {
    id: 'wheat',
    name: 'Wheat',
    number: '03',
    kicker: 'The golden staple',
    description:
      'Wheat is the quiet foundation of countless meals — from fresh rotis and flatbreads to loaves and pastries. Golden fields swaying in the sun are among the most familiar sights in farming.',
    image: 'wheatEars',
    enquiry: 'Enquire about Wheat',
  },
  {
    id: 'corn',
    name: 'Corn',
    number: '04',
    kicker: 'Sun-ripened gold',
    description:
      'Bright kernels packed along every cob, corn is enjoyed fresh, roasted, ground or cooked in a hundred different ways. A cheerful, familiar harvest that suits every season of the table.',
    image: 'cornCobs',
    secondaryImage: 'cornSunset',
    enquiry: 'Enquire about Corn',
  },
  {
    id: 'pearls',
    name: 'Pearls',
    number: '05',
    kicker: 'A quieter kind of treasure',
    description:
      'Pearls form inside oysters and other molluscs, building layer upon layer into a soft, lustrous glow. Timeless and refined, they add a distinct character to the Kumar Agro Farms collection.',
    image: 'pearlsShell',
    secondaryImage: 'pearlsOysterHand',
    enquiry: 'Enquire about Pearls',
  },
];

export const APPROACH = {
  eyebrow: 'Our Approach',
  title: 'Guided by Nature. Driven by Quality.',
  text: 'The values that shape how we think about the land, our products and the people around us.',
  pillars: [
    {
      id: 'nature',
      title: 'Respect for Nature',
      text: 'We aim to work in step with the seasons and the land that sustains us.',
    },
    {
      id: 'quality',
      title: 'Quality and Care',
      text: 'Attention to detail guides how we handle everything we bring to you.',
    },
    {
      id: 'cultivation',
      title: 'Thoughtful Cultivation',
      text: 'Patient, considered decisions — season after season, crop after crop.',
    },
    {
      id: 'growth',
      title: 'Commitment to Growth',
      text: 'We keep learning and improving, and we grow alongside our community.',
    },
  ],
} as const;

export interface GalleryItem {
  readonly image: ImageKey;
  readonly caption: string;
  /** Bootstrap column classes for the tile within its row. */
  readonly cols: string;
  /** Mobile aspect ratio (CSS aspect-ratio value). */
  readonly ratio: string;
  /** Row height on md+ screens. */
  readonly size: 'tall' | 'short';
  readonly position?: string;
}

export const GALLERY = {
  eyebrow: 'Farm Gallery',
  title: 'A Glimpse Into Our World.',
  text: 'Fields, harvests and quiet details from the world of Kumar Agro Farms.',
  // To replace a photograph with your own, change the image key (see config/images.ts).
  items: [
    { image: 'wheatField', caption: 'Golden wheat fields', cols: 'col-12 col-md-7', ratio: '16 / 10', size: 'tall' },
    { image: 'saffronPetals', caption: 'Freshly picked saffron crocus flowers', cols: 'col-6 col-md-5', ratio: '4 / 5', size: 'tall', position: 'center 40%' },
    { image: 'cornSunset', caption: 'Corn in the evening light', cols: 'col-6 col-md-4', ratio: '4 / 5', size: 'short' },
    { image: 'mushroomHarvest', caption: 'Harvesting oyster mushrooms', cols: 'col-6 col-md-4', ratio: '4 / 5', size: 'short', position: '60% center' },
    { image: 'pearlsStrands', caption: 'Pearl strands', cols: 'col-6 col-md-4', ratio: '4 / 5', size: 'short' },
    { image: 'pearlsOysters', caption: 'Pearls among oyster shells', cols: 'col-6 col-md-4', ratio: '4 / 5', size: 'tall', position: 'center 30%' },
    { image: 'farmGoldenHour', caption: 'The farm at golden hour', cols: 'col-12 col-md-8', ratio: '16 / 10', size: 'tall' },
    { image: 'saffronHarvest', caption: 'Saffron harvest by hand', cols: 'col-12 col-md-5', ratio: '16 / 10', size: 'short' },
    { image: 'mushroomFarm', caption: 'An indoor mushroom farm', cols: 'col-12 col-md-7', ratio: '16 / 10', size: 'short', position: 'center 55%' },
  ] as readonly GalleryItem[],
} as const;

export const CONTACT = {
  eyebrow: 'Contact',
  title: "We'd Love to Hear From You.",
  text: 'Have a question about our products or want to connect with Kumar Agro Farms? Get in touch with us.',
} as const;

export const FOOTER = {
  statement:
    'A modern agricultural brand rooted in nature — bringing kesar, mushrooms, wheat, corn and pearls together with care.',
} as const;

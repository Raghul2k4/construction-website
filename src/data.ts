const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const HERO_VIDEO = '/hero-construction.mp4';

/** Responsive Unsplash srcset (700w / 1200w / original) from a w=… URL. */
export function responsiveImage(url: string) {
  const at = (w: number) => url.replace(/w=\d+/, `w=${w}`);
  const original = Number(url.match(/w=(\d+)/)?.[1] ?? 1600);
  return {
    src: url,
    srcSet: `${at(700)} 700w, ${at(1200)} 1200w, ${url} ${original}w`,
  };
}
export const HERO_POSTER = '/poster-start.jpg';
export const CTA_IMAGE = '/poster-end.jpg';

export const ABOUT_IMAGE = img('photo-1600607687939-ce8a6c25118c', 1400);

export interface Service {
  title: string;
  description: string;
  image: string;
  icon: string;
}

export const SERVICES: Service[] = [
  {
    title: 'Residential Construction',
    description:
      'Bespoke homes built from the ground up — structural integrity, fine materials and craftsmanship in every course of brick.',
    image: img('photo-1600585154340-be6161a56a0c', 1200),
    icon: 'home',
  },
  {
    title: 'Commercial Construction',
    description:
      'Offices, retail and mixed-use buildings delivered on programme and on budget, without compromising on architectural character.',
    image: img('photo-1486406146926-c627a92ad1ab', 1200),
    icon: 'building',
  },
  {
    title: 'Architectural Design',
    description:
      'Concept-to-detail design led by architects who think like builders — light, proportion and buildability resolved together.',
    image: img('photo-1503387762-592deb58ef4e', 1200),
    icon: 'compass',
  },
  {
    title: 'Interior Design',
    description:
      'Curated interiors with bespoke joinery, layered lighting and natural materials that give each space its quiet sense of luxury.',
    image: img('photo-1616486338812-3dadae4b4ace', 1200),
    icon: 'sofa',
  },
  {
    title: 'Renovation & Remodeling',
    description:
      'Sensitive transformation of existing structures — from full structural remodels to refined, detail-led refurbishments.',
    image: img('photo-1504307651254-35680f356dfd', 1200),
    icon: 'hammer',
  },
  {
    title: 'Project Management',
    description:
      'Single-point accountability across consultants, trades and procurement — transparent reporting from first sketch to handover.',
    image: img('photo-1454165804606-c3d57bc86b40', 1200),
    icon: 'clipboard',
  },
];

export type ProjectCategory = 'villas' | 'residences' | 'commercial' | 'contemporary';

export interface Project {
  name: string;
  location: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'The Palm Court Villa',
    location: 'Beverly Hills, California',
    category: 'villas',
    categoryLabel: 'Luxury Villa',
    year: '2025',
    image: img('photo-1512917774080-9991f1c4c750', 1800),
  },
  {
    name: 'Casa Lumière',
    location: 'Austin, Texas',
    category: 'residences',
    categoryLabel: 'Modern Residence',
    year: '2024',
    image: img('photo-1600596542815-ffad4c1539a9', 1800),
  },
  {
    name: 'Meridian Tower Offices',
    location: 'Chicago, Illinois',
    category: 'commercial',
    categoryLabel: 'Commercial Building',
    year: '2024',
    image: img('photo-1486406146926-c627a92ad1ab', 1800),
  },
  {
    name: 'Serenity Estate',
    location: 'Scottsdale, Arizona',
    category: 'villas',
    categoryLabel: 'Luxury Villa',
    year: '2023',
    image: img('photo-1613490493576-7fde63acd811', 1800),
  },
  {
    name: 'The Glass Pavilion House',
    location: 'Seattle, Washington',
    category: 'contemporary',
    categoryLabel: 'Contemporary Home',
    year: '2025',
    image: img('photo-1600585154340-be6161a56a0c', 1800),
  },
  {
    name: 'Hillcrest Residence',
    location: 'Denver, Colorado',
    category: 'contemporary',
    categoryLabel: 'Contemporary Home',
    year: '2023',
    image: img('photo-1600047509807-ba8f99d2cdde', 1800),
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 250, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '%', label: 'Commitment to Quality' },
  { value: 50, suffix: '+', label: 'Expert Professionals' },
];

export interface ProcessStep {
  title: string;
  description: string;
  duration: string;
}

export const PROCESS: ProcessStep[] = [
  {
    title: 'Consultation',
    description:
      'We walk the site together, listen to how you live and work, and shape a brief that is honest about ambition, budget and timeline.',
    duration: 'Week 1–2',
  },
  {
    title: 'Planning & Design',
    description:
      'Architects and engineers develop concepts into fully coordinated drawings, permits and a transparent, itemised cost plan.',
    duration: 'Weeks 3–8',
  },
  {
    title: 'Foundation & Structure',
    description:
      'Groundworks, foundations and the structural frame — the invisible work that gives a building its century of life.',
    duration: 'Weeks 9–16',
  },
  {
    title: 'Construction',
    description:
      'Brick by brick, stage by stage: masonry, roofing, services and finishes, managed daily with photographic progress reports.',
    duration: 'Weeks 17–40',
  },
  {
    title: 'Final Delivery',
    description:
      'Snagging, deep cleaning and a guided handover with warranties and documentation — keys in hand, as promised.',
    duration: 'Week 41+',
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Meridian treated our home like their own legacy project. Every detail — from the first brick to the final light fitting — was considered, communicated and finished beautifully.',
    author: 'Eleanor & James Whitmore',
    role: 'Private Residence, Austin',
  },
  {
    quote:
      'Delivered our headquarters early and under budget, without a single compromise on the architecture. Their project management is the best we have worked with.',
    author: 'Daniel Reyes',
    role: 'Development Director, Northgate Group',
  },
  {
    quote:
      'Watching our house rise, brick by brick, with weekly photo reports and a team that genuinely cared — it turned construction into an experience we will never forget.',
    author: 'Sarah & Michael Chen',
    role: 'Hillcrest Residence, Denver',
  },
];

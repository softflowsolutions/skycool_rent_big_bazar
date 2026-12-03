/**
 * Homepage Promotional Banners
 * ============================
 *
 * Wide promotional banners sourced from `public/banner/` (rendered inside
 * `<BannerCarousel />` with aspect-[20/7] matching the ~2.85:1 artwork).
 * Each banner links to its corresponding rental, service, or partner page.
 */

export interface Banner {
  /** Unique stable id used as React key. */
  id: string;
  /** Banner image URL from /banner/. */
  image: string;
  /** Accessible title / alt text. */
  title: string;
  /** Supporting description. */
  subtitle?: string;
  /** CTA button link when the banner is clicked. */
  ctaLink?: string;
}

/**
 * Autoplay interval (ms) for the banner carousel.
 */
export const BANNER_AUTOPLAY_MS = 4500;

export const BANNERS: Banner[] = [
  {
    id: 'ac-rental-welcome-offer',
    image: '/banner/AC%20Rental%20Welcome%20Offer.png',
    title: 'All Types of AC on Rent — Welcome Offer by RentBigBazar',
    subtitle: 'Split AC, Window AC, Portable AC, Tower AC & Cassette AC on rent.',
    ctaLink: '/rent/air-conditioners',
  },
  {
    id: 'complete-ac-solutions',
    image: '/banner/Complete%20AC%20Solutions%20by%20RENTBIGBAZAR.png',
    title: 'Complete AC Solutions — Repair, Installation, Maintenance & AMC Services',
    subtitle: 'Skilled technicians, on-time service, affordable pricing & 24x7 support.',
    ctaLink: '/service/air-conditioners',
  },
  {
    id: 'cooler-rentals-summer-offer',
    image: '/banner/Cooler%20Rentals%20Summer%20Offer%20Banner.png',
    title: 'All Types of Cooler on Rent — Welcome Offer by RentBigBazar',
    subtitle: 'Powerful cooling, reliable service & affordable summer rentals.',
    ctaLink: '/rent/air-coolers',
  },
  {
    id: 'fridge-rentals-summer-offer',
    image: '/banner/Fridge%20Rentals_%20Welcome%20Summer%20Offer.png',
    title: 'All Types of Fridge on Rent — Welcome Summer Offer',
    subtitle: 'Single door, double door & side-by-side refrigerators on rent.',
    ctaLink: '/rent/refrigerators',
  },
  {
    id: 'refrigerator-services',
    image: '/banner/Refrigerator%20Services%20Professional%20Care%20Banner.png',
    title: 'Complete Refrigerator Care — Repair, Installation, Maintenance & AMC',
    subtitle: 'Gas refilling, compressor repair, deep cleaning & AMC plans.',
    ctaLink: '/service/refrigerators',
  },
  {
    id: 'washing-machine-rentals',
    image: '/banner/Washing%20Machine%20Rental%20Welcome%20Offer.png',
    title: 'All Types of Washing Machine on Rent — Welcome Offer',
    subtitle: 'Front load, top load & semi-automatic washing machines on rent.',
    ctaLink: '/rent/washing-machines',
  },
  {
    id: 'washing-machine-services',
    image: '/banner/Washing%20Machine%20Services%20by%20RentBigBazar.png',
    title: 'Complete Care for Your Washing Machine — RentBigBazar Services',
    subtitle: 'Repair, installation, drum cleaning, leakage repair & AMC.',
    ctaLink: '/service/washing-machines',
  },
  {
    id: 'ac-technician-partner-program',
    image: '/banner/AC%20Technician%20Partner%20Program%20Banner.png',
    title: 'AC Technicians Wanted — Partner Program & Lead Packages',
    subtitle: 'Join the RentBigBazar Technician Partner Network.',
    ctaLink: '/contact/technician',
  },
  {
    id: 'ac-technician-recruitment',
    image: '/banner/AC%20Technician%20Partner%20Recruitment%20Banner.png',
    title: 'AC Technicians Wanted — Get Regular AC Service Work',
    subtitle: 'Register now to become an AC service partner.',
    ctaLink: '/contact/technician',
  },
  {
    id: 'fridge-technicians-wanted',
    image: '/banner/Fridge%20Technicians%20Wanted.png',
    title: 'Fridge Technicians Wanted — Get Regular Fridge Service Work',
    subtitle: 'Partner with RentBigBazar for regular repair & installation calls.',
    ctaLink: '/contact/technician',
  },
  {
    id: 'washing-machine-technicians-wanted',
    image: '/banner/Washing%20Machine%20Technicians%20Wanted%20Banner.png',
    title: 'Washing Machine Technicians Wanted — Service Partner Network',
    subtitle: 'Register for regular washing machine repair, maintenance & installation work.',
    ctaLink: '/contact/technician',
  },
];

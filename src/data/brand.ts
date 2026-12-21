export const BRAND = {
  name: 'Sleep Therapy Hub',
  tagline: 'Better Sleep • Healthier Living',
  market: 'United States of America',
  currency: 'USD ($)',
  logoUrl: '/assets/aistudio/Logo_5e7d7e1d.jpg',
  placeholders: {
    email: '[support@domain-placeholder.com]',
    phone: '[1-800-000-0000 — Editable Placeholder]',
    hours: '[Mon–Fri, Hours To Be Confirmed (EST)]',
    address: '[Street Address, City, State ZIP — Editable Placeholder]',
    lastUpdated: '[Month Day, Year — Editable Placeholder]',
    governingState: '[State To Be Confirmed]',
  },
  colors: [
    { name: 'Deep Navy Blue', token: '--color-navy', hex: '#053C60', role: 'Primary headings, footer background, secondary outline buttons' },
    { name: 'Teal', token: '--color-teal', hex: '#039AA2', role: 'Main CTA buttons, active states, focus rings, accents' },
    { name: 'Ocean Blue', token: '--color-ocean', hex: '#198AAF', role: 'Highlight elements, educational diagrams, links' },
    { name: 'Light Sky Blue', token: '--color-sky', hex: '#A6D6EA', role: 'Soft tinted backgrounds at low intensity, subtle dividers' },
    { name: 'White', token: '--color-white', hex: '#FFFFFF', role: 'Main page background, clean product surfaces' },
    { name: 'Dark Text', token: '--color-ink', hex: '#263746', role: 'Primary body copy, high-contrast UI labels' },
    { name: 'Secondary Text', token: '--color-muted', hex: '#647582', role: 'Supporting descriptions, captions, metadata' },
    { name: 'Light Background', token: '--color-surface-light', hex: '#F5FAFC', role: 'Alternating editorial section bands' },
    { name: 'Subtle Surface', token: '--color-surface-subtle', hex: '#F8FBFC', role: 'Card interiors, form wells, product backdrops' },
    { name: 'Border', token: '--color-border-soft', hex: '#E3EBEF', role: 'Hairline dividers, card borders, table rules' },
  ],
} as const;

export const IMAGES = {
  heroBedroom: '/src/assets/images/hero_sleep_bedroom_1797810803127.jpg',
  cpapMachine: '/src/assets/images/cpap_machine_studio_1797810804056.jpg',
  cpapMask: '/src/assets/images/cpap_mask_studio_1797810804084.jpg',
  oxygenConcentrator: '/src/assets/images/oxygen_concentrator_studio_1797810804971.jpg',
  cpapSupplies: '/src/assets/images/cpap_supplies_flatlay_1797810803608.jpg',
  travelSleep: '/src/assets/images/travel_sleep_lifestyle_1797810806581.jpg',
} as const;

export type RouteId =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'shipping'
  | 'returns'
  | 'cart'
  | 'checkout'
  | 'account'
  | 'design-system';

export interface RouteState {
  route: RouteId;
  category?: string;
  subcategory?: string;
  search?: string;
  productSlug?: string;
  accountTab?: 'signin' | 'register' | 'forgot' | 'profile' | 'orders' | 'wishlist';
}

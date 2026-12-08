import type { AccessoryCategory, ModelId } from './accessories';

export interface RecommendedProduct {
  id: string;
  title: string;
  tag: string;
  category: AccessoryCategory;
  models: 'all' | ModelId[];
  retailer: 'Tesery' | 'Tesla' | 'Amazon';
  url: string;
  image?: string;
  imageAlt: string;
  why: string;
  skip: string;
  fit: string;
  detail: string;
  featured: boolean;
  // Approved referral tracking, kept separate from the source URL.
  affiliateUrl?: string;
}

// Parameters confirmed from https://www.tesery.com/bhanazkp on December 8, 2026.
function teseryReferral(productPath: string): string {
  const url = new URL(productPath, 'https://www.tesery.com');
  url.searchParams.set('ref', 'bhanazkp');
  url.searchParams.set('utm_source', 'goaffpro');
  url.searchParams.set('utm_medium', 'affiliate');
  return url.toString();
}

// Product details and manufacturer image sources checked December 5, 2026.
// Direct retailer URLs remain separate from future affiliate tracking.
export const RECOMMENDED_PRODUCTS: RecommendedProduct[] = [
  // Amazon entries are appended below the primary recommendations so checklist
  // teasers continue to prioritize the existing model-specific picks.
  {
    id: 'floor-mats',
    title: 'Tesery TPE floor mats',
    tag: 'Our first pick for wet weather',
    category: 'interior',
    models: ['model-3', 'model-y'],
    retailer: 'Tesery',
    url: 'https://www.tesery.com/products/tesla-model-3-y-floor-mats-tpe',
    affiliateUrl: teseryReferral('/products/tesla-model-3-y-floor-mats-tpe'),
    image: 'https://www.tesery.com/cdn/shop/files/tesery-tpe-all-weather-floor-mats-for-tesla-model-y-model-3-856978.webp?v=1741948383&width=800',
    imageAlt: 'Tesery three-piece black ribbed cabin floor mat set',
    why: 'We’d start with the three-piece cabin set: raised edges and a wipe-clean surface for muddy shoes, rain, and everyday spills.',
    skip: 'Your existing mats already do the job.',
    fit: 'Model 3 / Y only. Select your generation and left- or right-hand drive.',
    detail: 'Choose the three-piece cabin option, not the larger cargo bundle. Tesery specifically limits 2025+ Model Y RWD / Standard compatibility to the three-piece set. Match the listed year range to your car before ordering; the photo shows one variant.',
    featured: true,
  },
  {
    id: 'mud-flaps',
    title: 'Tesery hidden mud flaps',
    tag: 'An early upgrade for wet roads',
    category: 'exterior',
    models: ['model-3', 'model-y'],
    retailer: 'Tesery',
    url: 'https://www.tesery.com/products/tesla-model-3-highland-y-hidden-mud-flaps-splash-guards',
    affiliateUrl: teseryReferral('/products/tesla-model-3-highland-y-hidden-mud-flaps-splash-guards'),
    image: 'https://www.tesery.com/cdn/shop/files/tesery-hidden-mud-flaps-splash-guards-for-model-3-highland-model-y-juniper-570193.jpg?v=1741090665&width=800',
    imageAlt: 'Four black Tesery hidden mud flaps with shaped edges and mounting holes',
    why: 'An early upgrade for rain, slush, and gravel: help keep road spray and loose debris off the lower body.',
    skip: 'Your car already has suitable mud flaps installed.',
    fit: 'Model 3 / Y only. Choose the exact generation and Hidden Mudguard style at Tesery.',
    detail: 'The selector lists legacy Model 3 (2017–2023), Highland (2024+), legacy Model Y (2020–2024), and Juniper (2025+). Shapes and mounting points differ; confirm your trim and factory with Tesery if unclear. Check what is already installed before buying. Mud flaps reduce exposure to spray and debris; they do not prevent every stone chip. Check ground clearance after installation.',
    featured: true,
  },
  {
    id: 'console-organizer',
    title: 'Tesery center console tray',
    tag: 'A simple fix for small-item clutter',
    category: 'organization',
    models: ['model-3', 'model-y'],
    retailer: 'Tesery',
    url: 'https://www.tesery.com/products/tesla-model-3-y-center-console-organizer',
    affiliateUrl: teseryReferral('/products/tesla-model-3-y-center-console-organizer'),
    image: 'https://www.tesery.com/cdn/shop/files/tesery-center-console-tray-for-model-3-model-y-model-yl-1009641.jpg?v=1789168276&width=800',
    imageAlt: 'Tesery black flocked console tray with a long divider for a refreshed Tesla console',
    why: 'A drop-in tray puts keys and small essentials within reach. We’d choose this before adding more elaborate console accessories.',
    skip: 'You prefer an open storage bin or carry everything in a bag.',
    fit: 'Model 3 / Y only. Legacy, Highland, and Juniper consoles need different variants.',
    detail: 'Choose the matching console shape and your preferred flocked or rubber finish. The photo shows the refreshed-console flocked version. Confirm compatibility with Tesery for Standard trims or a year not explicitly listed.',
    featured: true,
  },
  {
    id: 'mobile-connector',
    title: 'Tesla Mobile Connector',
    tag: 'For charging away from your usual spot',
    category: 'charging',
    models: 'all',
    retailer: 'Tesla',
    url: 'https://shop.tesla.com/product/mobile-connector',
    image: 'https://digitalassets-shop.tesla.com/image/upload/f_auto,q_auto/v1/content/dam/tesla/studio/CAR_ACCESSORIES/MODEL_3/CHARGING_ADAPTERS/1991254-00-A_01_2000.png',
    imageAlt: 'Tesla Mobile Connector portable charging cable and adapters',
    why: 'Our portable charging pick when you have a suitable outlet at your destination. The Tesla kit includes two outlet adapters and a storage bag.',
    skip: 'Your existing charging setup covers the places you visit.',
    fit: 'North American Tesla charging setup. Check the outlet and electrical supply.',
    detail: 'The linked US kit includes NEMA 5-15 and 14-50 adapters and a 20-foot cable. Charging speed depends on the supply and vehicle. Check installation requirements before relying on an unfamiliar outlet.',
    featured: false,
  },
  {
    id: 'tire-kit',
    title: 'Tesla Air Compressor + Tire Repair Kit 3.0',
    tag: 'An optional addition to your roadside plan',
    category: 'safety',
    models: ['model-s', 'model-3', 'model-x', 'model-y'],
    retailer: 'Tesla',
    url: 'https://shop.tesla.com/product/tire-repair-kit',
    image: 'https://digitalassets-shop.tesla.com/image/upload/f_auto,q_auto/v1/content/dam/tesla/CAR_ACCESSORIES/MODEL_3/WHEELS_TIRES/1934882-00-A_00_2000.png',
    imageAlt: 'Tesla tire air compressor and sealant repair kit',
    why: 'A compact OEM option for topping up tires, with sealant for certain emergency punctures. Useful if you want equipment alongside roadside assistance.',
    skip: 'You already carry a compatible inflator.',
    fit: 'Model S / 3 / X / Y. Select Tesla’s correct vehicle option; not listed for Cybertruck.',
    detail: 'Sealant is a temporary emergency repair, not a permanent fix or a solution for sidewall damage. Follow Tesla’s instructions and see a tire specialist afterward. Tesla advises replacing the damaged tire and TPMS sensor after repair.',
    featured: false,
  },
  {
    id: 'microfiber-cloths',
    title: 'Amazon Basics microfiber cloths · 24 pack',
    tag: 'For everyday cleanup',
    category: 'interior',
    models: 'all',
    retailer: 'Amazon',
    url: 'https://www.amazon.com/dp/B009FUF6DM',
    affiliateUrl: 'https://www.amazon.com/dp/B009FUF6DM?tag=teslachecklis-20',
    image: 'https://m.media-amazon.com/images/I/81W3qAxQB8L._AC_SX679_.jpg',
    imageAlt: 'Amazon Basics microfiber cleaning cloths in blue, white, and yellow, pack of 24',
    why: 'Reusable cloths for everyday interior cleanup.',
    skip: 'You already have clean microfiber cloths.',
    fit: 'Suitable for any model as a general cleaning supply.',
    detail: 'Keep separate cloths for dirty areas and delicate surfaces. Follow your vehicle’s cleaning instructions; trapped grit can scratch. Check the listing for the current pack size and care instructions.',
    featured: false,
  },
  {
    id: 'tire-pressure-gauge',
    title: 'AstroAI digital tire-pressure gauge · 150 PSI',
    tag: 'For a quick pressure check',
    category: 'safety',
    models: 'all',
    retailer: 'Amazon',
    url: 'https://www.amazon.com/dp/B01J8DLGU2',
    affiliateUrl: 'https://www.amazon.com/dp/B01J8DLGU2?tag=teslachecklis-20',
    image: 'https://m.media-amazon.com/images/I/61P0I7H4fUL._SX522_.jpg',
    imageAlt: 'Silver AstroAI 150 PSI digital tire-pressure gauge with illuminated display',
    why: 'A handheld gauge for checking pressure before a drive.',
    skip: 'You already have a reliable gauge or an inflator with one built in.',
    fit: 'For standard Schrader tire valves. Check the gauge range against your vehicle’s recommended pressure.',
    detail: 'This measures pressure; it does not inflate tires. Use the cold-tire pressure on your vehicle’s tire-information label. Check the listing for the selected version and battery requirements.',
    featured: false,
  },
];

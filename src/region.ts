// One codebase, two sites. `SITE_REGION=in` builds in.ollasync.com; anything else builds the global www site.
// astro.config.mjs replaces __SITE_REGION__ at build time, in pages and in browser scripts alike.
// Accounts are separate: each site sends people to its own dashboard.
declare const __SITE_REGION__: 'global' | 'in';

const plan = (month: number, year: number) => ({ month, year, yearTotal: year * 12, saving: (month - year) * 12 });

export const REGIONS = {
  global: {
    url: 'https://www.ollasync.com',
    appUrl: 'https://login.us.ollasync.com',
    label: 'United States / Global',
    lang: 'en',
    currency: 'USD',
    symbol: '$',
    numberLocale: 'en-US',
    pro: plan(5, 3.5),
    business: plan(19, 13),
  },
  in: {
    url: 'https://in.ollasync.com',
    appUrl: 'https://login.ollasync.com',
    label: 'India',
    lang: 'en-IN',
    currency: 'INR',
    symbol: '₹',
    numberLocale: 'en-IN',
    // The USD prices at 92.85 (23 December 2026), rounded to a nearby price ending in 9.
    pro: plan(469, 329),
    business: plan(1769, 1209),
  },
};

export const REGION_KEY = __SITE_REGION__;
export const REGION = REGIONS[REGION_KEY];
export const IS_INDIA = REGION_KEY === 'in';
export const OTHER_REGION = IS_INDIA ? REGIONS.global : REGIONS.in;

/** 5 → "$5", 3.5 → "$3.50", 1769 → "₹1,769" */
export const money = (n: number) =>
  REGION.symbol + n.toLocaleString(REGION.numberLocale, { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });

/** This site's plan prices as display text, per seat a month. Use these in copy; never type a price. */
export const PRICE = {
  free: money(0),
  pro: money(REGION.pro.month),
  proYear: money(REGION.pro.year),
  business: money(REGION.business.month),
  businessYear: money(REGION.business.year),
};

// One codebase, two sites. `SITE_REGION=in` builds in.ollasync.com; anything else builds the global www site.
// astro.config.mjs replaces __SITE_REGION__ at build time, in pages and in browser scripts alike.
// Accounts are separate: each site sends people to its own dashboard.
declare const __SITE_REGION__: 'global' | 'in';

const cents = (n: number) => Math.round(n * 100) / 100;
const plan = (month: number, year: number) => ({ month, year, yearTotal: cents(year * 12), saving: cents((month - year) * 12) });

export const REGIONS = {
  global: {
    url: 'https://www.ollasync.com',
    appUrl: 'https://login.us.ollasync.com',
    label: 'United States / Global',
    lang: 'en',
    currency: 'USD',
    symbol: '$',
    numberLocale: 'en-US',
    pro: plan(12.99, 9.99),
    business: plan(29.99, 19.99),
    annualSaving: 'up to 33%',
    // The plan that includes cloud recording on this site's dashboard.
    cloudPlan: 'Business',
  },
  in: {
    url: 'https://in.ollasync.com',
    appUrl: 'https://login.ollasync.com',
    label: 'India',
    lang: 'en-IN',
    currency: 'INR',
    symbol: '₹',
    numberLocale: 'en-IN',
    pro: plan(469, 329),
    business: plan(1769, 1209),
    annualSaving: '30%',
    cloudPlan: 'Pro',
  },
};

export const REGION_KEY = __SITE_REGION__;
export const REGION = REGIONS[REGION_KEY];
export const IS_INDIA = REGION_KEY === 'in';
export const OTHER_REGION = IS_INDIA ? REGIONS.global : REGIONS.in;

/** 5 → "$5", 9.99 → "$9.99", 1769 → "₹1,769" */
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

/** The opening offer of the global site: half price, given by itself on the payment page to subscriptions started before `end`. */
const END = '2027-02-01T07:59:59Z';
export const OFFER = IS_INDIA || Date.now() > Date.parse(END) ? null : {
  percent: 50, end: END, until: '31 January 2027',
  pro: { month: money(6.5), year: money(59.94) },
  business: { month: money(15), year: money(119.94) },
};

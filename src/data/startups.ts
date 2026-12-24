import { REGION, money } from '../region';
// Startup program (owner, 2026-12-23): every approved startup gets 5 Pro seats free for 12 months.
// Applications go to the "Ollasync — Startup Program" form in Ollastack; its field list there must match the names below.
export const STARTUP = {
  seats: 5,
  plan: 'Pro',
  months: 12,
  value: money(5 * REGION.pro.month * 12), // seats × monthly price × months
  endpoint: 'https://login.ollastack.com/api/submit/rxrg7bekihyvp02k',
};

export const STAGES = ['Development', 'Beta', 'Live'];
export const FUNDING = ['Bootstrapped', 'Seeking funding', 'Pre-seed', 'Seed', 'Series A', 'Series B or later'];
export const TEAM_SIZES = ['1', '2–5', '6–15', '16–50', '51+'];

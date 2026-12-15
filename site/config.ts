/**
 * PropTradeNYC storefront config — firm name, challenges, pricing, FAQ, CTAs.
 *
 * The storefront only shows what you give it: a section with nothing real to
 * show (no stats, no testimonials) is hidden.
 */
import type { PublicFirm, PublicPhase, PublicProduct, StorefrontConfig } from "../src";

/* ── 1. Demo mode ─────────────────────────────────────────────────────── */

/**
 * true would show the template demo chrome. Keep false for the live storefront.
 */
export const DEMO_MODE = false;

/* ── 2. Firm ──────────────────────────────────────────────────────────── */

export const FIRM: PublicFirm = {
  name: "PropTradeNYC",
  slug: "proptradenyc",
  branding: {
    // Put a logo in /public and point to it. Without one, the firm name is shown.
    // logoUrl: "/logo.svg",
    // logoUrlDark: "/logo-white.svg",
    // logoUrlLight: "/logo-dark.svg",
    logoHeight: 28,
    socialLinks: {
      website: "https://proptradenyc.com",
      // twitter: "https://x.com/proptradenyc",
      // discord: "https://discord.gg/proptradenyc",
    },
    legalPages: {
      "terms-of-service": { enabled: true, title: "Terms of Service" },
      "privacy-policy": { enabled: true, title: "Privacy Policy" },
      "risk-disclosure": { enabled: true, title: "Risk Disclosure" },
      "refund-policy": { enabled: true, title: "Refund Policy" },
    },
  },
  // No public stats until PropTradeNYC has figures it can stand behind.
};

/* ── 3. Challenges ────────────────────────────────────────────────────── */

type Rule = PublicPhase["rules"][number];
const target = (percent: number): Rule => ({
  code: "PROFIT_TARGET",
  params: { targetPercent: percent },
});
const dailyLoss = (percent: number): Rule => ({
  code: "MAX_DAILY_LOSS",
  params: { maxPercent: percent },
});
const maxLoss = (percent: number): Rule => ({
  code: "MAX_OVERALL_LOSS",
  params: { maxPercent: percent },
});
const trailingLoss = (percent: number): Rule => ({
  code: "TRAILING_DRAWDOWN",
  params: { maxPercent: percent },
});
const minDays = (days: number): Rule => ({ code: "MIN_TRADING_DAYS", params: { minDays: days } });

const phase = (name: string, size: number, rules: Rule[], profitSplit: number | null = null) => ({
  phase: name,
  startingBalance: size,
  currency: "USD",
  leverage: 100,
  profitSplit,
  maxDurationDays: null,
  rules,
});

/** Two evaluation phases → funded account at 80% profit split. */
const twoStep = (size: number): PublicPhase[] => [
  phase("PHASE_1", size, [target(8), dailyLoss(5), maxLoss(10), minDays(4)]),
  phase("PHASE_2", size, [target(5), dailyLoss(5), maxLoss(10), minDays(4)]),
  phase("FUNDED", size, [dailyLoss(5), maxLoss(10)], 0.8),
];

/** One evaluation phase with trailing drawdown → funded at 90%. */
const oneStep = (size: number): PublicPhase[] => [
  phase("PHASE_1", size, [target(10), dailyLoss(4), trailingLoss(6), minDays(3)]),
  phase("FUNDED", size, [dailyLoss(4), trailingLoss(6)], 0.9),
];

const challenge = (
  group: string,
  size: number,
  price: number,
  phases: PublicPhase[],
): PublicProduct => ({
  id: `${group.toLowerCase()}-${size / 1000}k`,
  name: `${size / 1000}K ${group} Challenge`,
  price,
  currency: "USD",
  group,
  template: {
    id: `${group.toLowerCase()}-${size}`,
    name: `${group} ${size}`,
    phase: "PHASE_1",
    startingBalance: size,
    currency: "USD",
    leverage: 100,
    phases,
  },
});

/**
 * Price list. Group name ("2-Step" / "1-Step") becomes the program tab.
 * Fees scale with account size; rules stay identical within each program.
 */
export const PRODUCTS: PublicProduct[] = [
  challenge("2-Step", 10_000, 99, twoStep(10_000)),
  challenge("2-Step", 25_000, 199, twoStep(25_000)),
  challenge("2-Step", 50_000, 319, twoStep(50_000)),
  challenge("2-Step", 100_000, 529, twoStep(100_000)),
  challenge("2-Step", 200_000, 999, twoStep(200_000)),
  challenge("1-Step", 25_000, 249, oneStep(25_000)),
  challenge("1-Step", 50_000, 399, oneStep(50_000)),
  challenge("1-Step", 100_000, 649, oneStep(100_000)),
];

/* ── 4. Page copy ─────────────────────────────────────────────────────── */

/**
 * Leave a hero field empty ("") to use a default written from the challenges.
 * Custom FAQ entries replace the auto-generated list — keep them complete and
 * consistent with PRODUCTS above.
 */
export const STOREFRONT: StorefrontConfig = {
  version: 1,
  templateId: "onyx-light",
  sections: { stats: true, howItWorks: true, rules: true, faq: true, testimonials: true },
  content: {
    hero: {
      eyebrow: "NYC-funded trader accounts",
      title: "Trade PropTradeNYC capital. Keep up to 90%.",
      description:
        "Clear evaluations, published risk rules, and funded accounts from $10K to $200K — built for traders who want a straight path from challenge to payout.",
      primaryCta: "View challenges",
      secondaryCta: "Sign in",
    },
    about: {
      heading: "Funded accounts with a New York standard",
      body: "PropTradeNYC is a proprietary trading firm built around one idea: traders should know the rules before they pay. Every challenge lists its profit targets, daily and overall loss limits, minimum trading days, and profit split up front. Pass the evaluation, trade a funded account, and keep the majority of what you earn — up to 90% on our 1-Step program, 80% on 2-Step.",
    },
    announcement: "",
    faq: [
      {
        question: "How does the PropTradeNYC evaluation work?",
        answer:
          "Pick a 2-Step or 1-Step challenge and an account size. On 2-Step, Phase 1 requires an 8% profit target and Phase 2 requires 5%, each with a 5% daily loss limit, a 10% overall loss limit, and at least 4 trading days. On 1-Step, you hit a 10% target under a 4% daily loss limit and a 6% trailing drawdown, with at least 3 trading days. There is no time limit on either program — trade at your own pace.",
      },
      {
        question: "What account sizes and fees do you offer?",
        answer:
          "2-Step challenges: $10K ($99), $25K ($199), $50K ($319), $100K ($529), and $200K ($999). 1-Step challenges: $25K ($249), $50K ($399), and $100K ($649). Fees are one-time evaluation fees for that account size.",
      },
      {
        question: "How much of the profit do I keep?",
        answer:
          "Funded 2-Step accounts keep an 80% profit split. Funded 1-Step accounts keep 90%. Exact payout windows and methods are described in the Terms of Service and your trader dashboard.",
      },
      {
        question: "Which platforms can I trade on?",
        answer:
          "After you purchase a challenge, your trader dashboard lists the platforms available for that account. PropTradeNYC supports mainstream multi-asset platforms commonly used for FX and CFD evaluation accounts.",
      },
      {
        question: "Is PropTradeNYC based in New York?",
        answer:
          "Yes. PropTradeNYC operates under a New York trading identity: published rules, serious risk limits, and a storefront you can verify at https://proptradenyc.com.",
      },
      {
        question: "What happens if I break a rule?",
        answer:
          "Breaching a daily or overall loss limit ends that evaluation. You can purchase a new challenge at any time. Soft breaches and news-trading policies, if any, are defined in the Terms of Service for the program you buy.",
      },
      {
        question: "Is this real capital or a simulated evaluation?",
        answer:
          "Challenge and funded accounts run in a simulated trading environment used to evaluate risk and consistency. Simulated results have limitations and do not represent live-market performance. Read the Risk Disclosure before you buy.",
      },
      {
        question: "Do you claim to be regulated as a broker?",
        answer:
          "No. PropTradeNYC is a proprietary trading firm offering evaluation and funded-trader programs. We do not claim to be a licensed broker-dealer, futures commission merchant, or bank. Nothing on this site is financial advice.",
      },
    ],
    // Real testimonials only, with permission. Section stays hidden while empty.
    testimonials: [],
  },
};

/* ── 5. Sign-up and sign-in ───────────────────────────────────────────── */

/**
 * Auth forms POST here. Point these at your backend when it is ready.
 * Fields: firstName, lastName, email, password, country, terms, product.
 */
export const AUTH = {
  signupAction: "https://proptradenyc.com/signup",
  signinAction: "https://proptradenyc.com/signin",
  forgotPasswordUrl: "https://proptradenyc.com/forgot-password",
};

/* ── 6. Button destinations ───────────────────────────────────────────── */

export const LINKS = {
  /** Challenge CTAs → local sign-up (swap for checkout when you have one). */
  register: (productId?: string) =>
    `signup/${productId ? `?product=${encodeURIComponent(productId)}` : ""}`,
  /** Nav / secondary CTA sign-in. */
  login: "signin/",
  /** Footer legal placeholders — replace with hosted legal pages when ready. */
  legal: {
    "terms-of-service": "/terms.html",
    "privacy-policy": "/privacy.html",
    "risk-disclosure": "/risk-disclosure.html",
    "refund-policy": "/refund-policy.html",
  } as Record<string, string>,
};

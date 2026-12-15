import { useId } from "react";
import { flagshipOf } from "../../core/catalog";
import { compactMoney, money, percent } from "../../core/format";
import { MobileMenu, type MobileMenuStyle } from "../../core/menu";
import { SfLink, useHost, useScrolled, useScrollToSection } from "../../core/runtime";
import type { ChallengeView, StorefrontView } from "../../core/types";
import { ACCENT, Arrow, Brand, BTN_PRIMARY, BTN_SECONDARY, CONTAINER, FAINT, MUTED } from "./ui";

/* ── Announcement + nav ──────────────────────────────────────────────── */

export function Announcement({ text }: { text: string }) {
  return (
    <div className="border-b border-onyx-ink/[0.06] bg-onyx-surface px-5 py-2.5 text-center text-[13px] text-onyx-soft">
      <span className={`mr-2 ${ACCENT}`} aria-hidden="true">
        ●
      </span>
      {text}
    </div>
  );
}

function navLinks(view: StorefrontView): [string, string][] {
  const links: [string, string][] = [];
  if (view.challenges.length) links.push(["challenges", "Accounts"]);
  if (view.sections.howItWorks) links.push(["how", "How it works"]);
  if (view.sections.rules) links.push(["rules", "Rules"]);
  if (view.sections.faq) links.push(["faq", "FAQ"]);
  return links;
}

const MENU: MobileMenuStyle = {
  button:
    "flex h-11 w-11 items-center justify-center rounded-[3px] text-onyx-fg transition-colors hover:bg-onyx-ink/[0.06]",
  panel: "border-b border-onyx-ink/[0.08] bg-onyx-bg px-5 pb-6 pt-2 shadow-[var(--o-shadow)]",
  link: "flex h-12 w-full items-center border-b border-onyx-ink/[0.06] text-[16px] text-onyx-soft",
  signIn:
    "mt-5 flex h-12 w-full items-center justify-center rounded-[3px] border border-onyx-ink/15 text-[15px] font-semibold",
};

export function Nav({ view }: { view: StorefrontView }) {
  const host = useHost();
  const scrollTo = useScrollToSection();
  const scrolled = useScrolled();
  const links = view.firm.showMenu ? navLinks(view) : [];
  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
        scrolled
          ? "border-onyx-ink/[0.07] bg-[var(--o-nav)] backdrop-blur-xl"
          : "border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className={`${CONTAINER} flex h-16 items-center justify-between gap-6`}
      >
        <button
          type="button"
          onClick={() => scrollTo("top")}
          className="flex min-h-11 min-w-0 items-center"
          aria-label={`${view.firm.name} home`}
        >
          <Brand brand={view.firm} showName={view.firm.showName} />
        </button>
        {links.length > 0 && (
          <ul className="hidden items-center gap-7 @lg:flex">
            {links.map(([section, label]) => (
              <li key={section}>
                <button
                  type="button"
                  onClick={() => scrollTo(section)}
                  className={`text-[14px] transition-colors hover:text-onyx-fg ${MUTED}`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="shrink-0 flex items-center gap-2">
          <SfLink
            href={host.loginHref()}
            className="hidden h-9 items-center rounded-[3px] px-3.5 text-[14px] font-semibold text-onyx-primary transition-colors hover:bg-onyx-ink/[0.04] @sm:inline-flex"
          >
            Sign in
          </SfLink>
          <SfLink
            href={host.registerHref()}
            className="whitespace-nowrap inline-flex h-11 items-center gap-1.5 rounded-[3px] bg-onyx-primary px-3 @sm:px-4 @md:h-9 text-[14px] font-semibold text-onyx-onprimary transition-colors hover:bg-onyx-primaryhover"
          >
            Get started
          </SfLink>
          <MobileMenu links={links} style={MENU} />
        </div>
      </nav>
    </header>
  );
}

/* ── Hero ────────────────────────────────────────────────────────────── */

/** The secondary button signs in when it says so; otherwise it explains. */
function SecondaryCta({ label }: { label: string }) {
  const host = useHost();
  const scrollTo = useScrollToSection();
  if (/sign|log/i.test(label)) {
    return (
      <SfLink href={host.loginHref()} className={BTN_SECONDARY}>
        {label}
      </SfLink>
    );
  }
  return (
    <button type="button" onClick={() => scrollTo("how")} className={BTN_SECONDARY}>
      {label}
    </button>
  );
}

function heroFacts(view: StorefrontView): string[] {
  const c = view.challenges;
  if (!c.length) return [];
  const sizes = c.map((x) => x.size);
  const prices = c.map((x) => x.price);
  const currency = c[0]?.currency ?? "USD";
  const facts = [
    `Accounts ${compactMoney(Math.min(...sizes), currency)} – ${compactMoney(Math.max(...sizes), currency)}`,
  ];
  facts.push(`From ${money(Math.min(...prices), currency)}`);
  const phases = new Set(c.map((x) => x.phases.filter((p) => !p.funded).length));
  if (phases.size === 1) {
    const n = [...phases][0] ?? 1;
    facts.push(n === 1 ? "One-phase evaluation" : `${n}-phase evaluation`);
  }
  return facts;
}

export function Hero({ view }: { view: StorefrontView }) {
  const scrollTo = useScrollToSection();
  const { hero } = view.content;
  const flagship = flagshipOf(view.challenges);
  const facts = heroFacts(view);
  const titleId = useId();
  return (
    <section
      data-sf-section="top"
      aria-labelledby={titleId}
      className="relative isolate overflow-hidden"
    >
      <div aria-hidden="true" className="onyx-hero-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="onyx-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
      />
      <div
        className={`${CONTAINER} grid items-center gap-14 pb-20 pt-14 @md:pb-28 @md:pt-20 @lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] @lg:gap-12 @lg:pt-24`}
      >
        <div>
          <p className="onyx-mono text-[12px] uppercase tracking-[0.16em] text-[rgb(var(--o-accent))]">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-[1px] bg-onyx-accent align-middle" />
            {hero.eyebrow}
          </p>
          <h1
            id={titleId}
            className="mt-7 text-balance text-[clamp(2.6rem,7.4cqi,5rem)] font-semibold leading-[1.0] tracking-[-0.045em]"
          >
            {hero.title}
          </h1>
          <p
            className={`mt-6 max-w-[36rem] text-pretty text-[17px] leading-[1.65] @md:text-[18px] ${MUTED}`}
          >
            {hero.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => scrollTo("challenges")} className={BTN_PRIMARY}>
              {hero.primaryCta}
              <Arrow />
            </button>
            <SecondaryCta label={hero.secondaryCta} />
          </div>
          {facts.length > 0 && (
            <ul
              className={`onyx-mono mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[12px] uppercase tracking-[0.1em] ${FAINT}`}
            >
              {facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
        </div>
        {flagship && <SpecCard challenge={flagship} />}
      </div>
    </section>
  );
}

/* ── The hero's spec card: the firm's own flagship account, real numbers ─ */

function specRows(c: ChallengeView): [string, string][] {
  const first = c.phases[0];
  const rows: [string, string | undefined][] = [
    ["Profit target", first?.target === undefined ? undefined : percent(first.target)],
    ["Daily loss limit", first?.dailyLoss === undefined ? undefined : percent(first.dailyLoss)],
    ["Maximum loss", first?.maxLoss === undefined ? undefined : percent(first.maxLoss)],
    ["Minimum days", first?.minDays ? String(first.minDays) : undefined],
    ["Leverage", first?.leverage ? `1:${first.leverage}` : undefined],
  ];
  return rows.filter((r): r is [string, string] => r[1] !== undefined);
}

function SpecCard({ challenge }: { challenge: ChallengeView }) {
  const host = useHost();
  const rows = specRows(challenge);
  return (
    <div className="relative mx-auto w-full max-w-[440px] @lg:mx-0 @lg:justify-self-end">
      <div
        className="onyx-terminal p-[18px] text-[13px] leading-[1.75] @md:p-5"
        aria-label={`${challenge.name} desk view`}
      >
        <div className="onyx-term-cmd mb-3 flex flex-wrap items-center gap-2 pb-2.5">
          <span className="onyx-term-hot rounded-[2px] px-1.5 py-0.5 text-[12px] font-bold">
            GO
          </span>
          <span className="text-[#9a7b2d]">
            PROPTRADE NYC — {challenge.group.toUpperCase()} DESK
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between gap-3">
            <span className="text-[#f2f2f2]">ACCOUNT</span>
            <span className="onyx-num">{money(challenge.size, challenge.currency)}</span>
          </div>
          {challenge.profitSplit !== undefined && (
            <div className="flex justify-between gap-3">
              <span className="text-[#f2f2f2]">PROFIT SPLIT</span>
              <span className="text-[#3ddc74]">{percent(challenge.profitSplit)}</span>
            </div>
          )}
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <span className="text-[#f2f2f2] uppercase">{label}</span>
              <span className="onyx-num text-[#f2f2f2]">{value}</span>
            </div>
          ))}
          <div className="flex justify-between gap-3 pt-1">
            <span className="text-[#9a7b2d]">EVALUATION FEE</span>
            <span className="onyx-num text-[#f2f2f2]">
              {money(challenge.price, challenge.currency)}
            </span>
          </div>
        </div>
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#333] pt-3">
          <div className="flex flex-wrap gap-2">
            {challenge.phases.map((p) => (
              <span
                key={p.label}
                className={`rounded-[3px] border px-2 py-0.5 text-[11px] uppercase tracking-[0.06em] ${
                  p.funded
                    ? "onyx-term-hot border-transparent"
                    : "border-[#555] text-[#ddd]"
                }`}
              >
                {p.label}
              </span>
            ))}
          </div>
          <SfLink
            href={host.registerHref(challenge.id)}
            className="inline-flex h-9 items-center gap-2 rounded-[3px] bg-onyx-primary px-3.5 text-[13px] font-semibold text-onyx-onprimary transition-colors hover:bg-onyx-primaryhover"
          >
            Start
            <Arrow />
          </SfLink>
        </div>
      </div>
    </div>
  );
}

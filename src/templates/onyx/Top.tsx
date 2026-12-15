import { useId } from "react";
import { MobileMenu, type MobileMenuStyle } from "../../core/menu";
import { SfLink, useHost, useScrolled, useScrollToSection } from "../../core/runtime";
import type { StorefrontView } from "../../core/types";
import { Arrow, Brand, BTN_PRIMARY, BTN_SECONDARY, CONTAINER, MUTED } from "./ui";

/* ── Announcement + nav ──────────────────────────────────────────────── */

export function Announcement({ text }: { text: string }) {
  return (
    <div className="border-b border-onyx-ink/[0.06] bg-onyx-surface px-5 py-2.5 text-center text-[13px] text-onyx-soft">
      <span className="mr-2 text-onyx-accent" aria-hidden="true">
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
    "flex h-11 w-11 items-center justify-center rounded-full text-onyx-fg transition-colors hover:bg-onyx-ink/[0.06]",
  panel: "border-b border-onyx-ink/[0.08] bg-onyx-bg px-5 pb-6 pt-2 shadow-[var(--o-shadow)]",
  link: "flex h-12 w-full items-center border-b border-onyx-ink/[0.06] text-[16px] text-onyx-soft",
  signIn:
    "mt-5 flex h-12 w-full items-center justify-center rounded-full border border-onyx-ink/10 text-[15px] font-medium",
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
            className="hidden h-9 items-center rounded-full px-3.5 text-[14px] text-onyx-soft transition-colors hover:text-onyx-fg @sm:inline-flex"
          >
            Sign in
          </SfLink>
          <SfLink
            href={host.registerHref()}
            className="whitespace-nowrap inline-flex h-11 items-center gap-1.5 rounded-full bg-onyx-primary px-3 @sm:px-4 @md:h-9 text-[14px] font-medium text-onyx-onprimary transition-colors hover:bg-onyx-primaryhover"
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

function HeroBrand({ name }: { name: string }) {
  const nyc = name.endsWith("NYC");
  const base = nyc ? name.slice(0, -3) : name;
  return (
    <p className="onyx-brand text-[clamp(2.75rem,9cqi,5.75rem)] leading-[0.92]">
      {base}
      {nyc && <span className="onyx-brand-nyc">NYC</span>}
    </p>
  );
}

/**
 * Brand-first hero: PropTradeNYC dominates the first viewport.
 * Full-bleed atmosphere, one headline, one line of support, one CTA group.
 * No challenge cards, fact strips, or eyebrow pills in the first composition.
 */
export function Hero({ view }: { view: StorefrontView }) {
  const scrollTo = useScrollToSection();
  const { hero } = view.content;
  const titleId = useId();
  return (
    <section
      data-sf-section="top"
      aria-labelledby={titleId}
      className="relative isolate min-h-[min(92svh,56rem)] overflow-hidden"
    >
      <div aria-hidden="true" className="onyx-hero-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="onyx-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-full min-h-[720px]"
      />
      <div
        aria-hidden="true"
        className="onyx-ticker pointer-events-none absolute inset-x-0 top-[30%] -z-10 h-28"
      />
      <div
        aria-hidden="true"
        className="onyx-skyline absolute inset-x-0 bottom-0 -z-10 h-[38%] min-h-[160px]"
      >
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="onyxSkyFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(10 22 40)" stopOpacity="0" />
              <stop offset="100%" stopColor="rgb(10 22 40)" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <rect width="1440" height="200" fill="url(#onyxSkyFade)" />
          <path
            fill="rgb(10 22 40)"
            fillOpacity="0.13"
            d="M0 200V130h36V92h22V124h30V58h44V98h26V42h18V82h34V70h48V126h24V50h28V100h20V78h42V122h26V64h36V108h22V102h32V128h38V84h26V134h20V112h28V96h34V140h22V76h20V136h40V94h28V146h24V82h34V140h26V108h22V150h36V90h24V142h44V118h28V148h34V100h30V132h40V88h26V144h36V110h24V136h42V96h28V150h32V120h30V140h38V144h44V102h37V111h17V200H0z"
          />
        </svg>
      </div>
      <div
        className={`${CONTAINER} relative z-0 flex min-h-[min(84svh,50rem)] flex-col justify-center pb-28 pt-10 @md:pb-36 @md:pt-14`}
      >
        <div className="max-w-[48rem]">
          <div className="onyx-hero-rise">
            <HeroBrand name={view.firm.name} />
            <div className="onyx-brand-rule mt-5" aria-hidden="true" />
          </div>
          <h1
            id={titleId}
            className="onyx-display onyx-hero-rise onyx-hero-rise-delay mt-8 text-balance text-[clamp(1.65rem,4.2cqi,2.65rem)] font-semibold leading-[1.12] text-onyx-strong"
          >
            {hero.title}
          </h1>
          <p
            className={`onyx-hero-rise onyx-hero-rise-delay-2 mt-5 max-w-[34rem] text-pretty text-[17px] leading-[1.65] @md:text-[18px] ${MUTED}`}
          >
            {hero.description}
          </p>
          <div className="onyx-hero-rise onyx-hero-rise-delay-2 mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => scrollTo("challenges")} className={BTN_PRIMARY}>
              {hero.primaryCta}
              <Arrow />
            </button>
            <SecondaryCta label={hero.secondaryCta} />
          </div>
        </div>
      </div>
    </section>
  );
}

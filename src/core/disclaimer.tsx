/**
 * Footer disclaimer for PropTradeNYC. Templates choose colours and type through
 * class names; the wording is firm-owned. Neutral starting point for simulated
 * evaluations — not legal advice. Have counsel review for the markets you sell into.
 */

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "Simulated Trading",
    body: [
      "All trading accounts offered on this website are simulated accounts used for evaluation and educational purposes. They do not involve live brokerage capital, and trades are not executed on a live exchange through PropTradeNYC.",
      "Simulated trading results have inherent limitations and do not represent actual trading performance. No representation is made that any account will achieve profits or losses similar to those shown.",
    ],
  },
  {
    title: "No Financial Advice",
    body: [
      "Nothing on this website is financial, investment, legal or tax advice, or a recommendation to engage in any trading activity. Trading leveraged products carries a high level of risk of loss.",
    ],
  },
  {
    title: "Not a Broker",
    body: [
      "PropTradeNYC is a proprietary trading firm offering evaluation and funded-trader programs. We do not claim to be a licensed broker-dealer, futures commission merchant, bank, or investment adviser.",
    ],
  },
  {
    title: "Jurisdiction Restrictions",
    body: [
      "Services may not be available where proprietary trading programs are restricted or prohibited. You are responsible for complying with the laws that apply to you.",
    ],
  },
  {
    title: "Legal Documents",
    body: [
      "Please read our Terms of Service, Privacy Policy, Risk Disclosure, and Refund Policy before purchasing an evaluation. By using this website you accept those documents when they are published at the links in this footer.",
    ],
  },
];

export function Disclaimer({
  className = "",
  titleClassName = "",
  bodyClassName = "",
}: {
  className?: string;
  titleClassName?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={className}>
      {SECTIONS.map((s) => (
        <div key={s.title}>
          <p className={titleClassName}>{s.title}</p>
          {s.body.map((p) => (
            <p key={p.slice(0, 24)} className={bodyClassName}>
              {p}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { StopLossCalculator } from "@/components/StopLossCalculator";
import { AssetGrid } from "@/components/AssetGrid";
import { JsonLd } from "@/components/JsonLd";
import {
  faqJsonLd,
  breadcrumbJsonLd,
  webSiteJsonLd,
  softwareApplicationJsonLd,
} from "@/lib/jsonld";
import { absoluteUrl } from "@/lib/site";

const url = absoluteUrl("/xauusd-stop-loss-calculator");

export const metadata: Metadata = {
  title: "XAUUSD Stop Loss Calculator: Gold Risk & Lot Size",
  description:
    "Enter entry, stop and lot size to see the exact dollar risk on XAU/USD gold. One standard lot is 100 oz, so a $1 move is $100 - size every gold trade before you click buy.",
  keywords: [
    "xauusd stop loss calculator",
    "gold stop loss calculator",
    "xauusd lot size calculator",
    "gold position size calculator",
    "xauusd risk calculator",
  ],
  alternates: {
    canonical: url,
    languages: { en: url, "x-default": url },
  },
  openGraph: {
    type: "website",
    siteName: "RiskCalc",
    title: "XAUUSD Stop Loss Calculator: Gold Risk & Lot Size",
    description:
      "Turn a gold stop distance into real dollars. XAU/USD contract size is 100 oz per lot, so a $1 move is $100 per lot.",
    url,
  },
  twitter: {
    card: "summary_large_image",
    title: "XAUUSD Stop Loss Calculator: Gold Risk & Lot Size",
    description:
      "See exactly what your gold stop-loss risks in dollars before you enter the trade.",
  },
};

const faqs = [
  {
    q: "How much is a 1 point move on XAUUSD worth?",
    a: "One standard lot of XAU/USD is 100 troy ounces, so a $1.00 move in the gold price is worth $100 per lot. A 10 point (10 dollar) stop on one lot therefore risks $1,000. On a 0.10 lot the same stop risks $100.",
  },
  {
    q: "How do I calculate my XAUUSD stop loss in dollars?",
    a: "Risk in dollars = stop distance in dollars x 100 x lot size. For example, a 25 dollar stop on 0.20 lots is 25 x 100 x 0.20 = $500. Enter the numbers in the calculator above and it does the multiplication for you.",
  },
  {
    q: "What is a good stop loss distance for gold?",
    a: "Gold routinely travels 15 to 30 dollars in a session, so stops tighter than about 10 dollars are usually noise. Most prop-firm gold traders size the position from a structural stop of 20 to 40 dollars and let the lot size decide the risk, rather than widening the stop to fit a position.",
  },
  {
    q: "Is XAUUSD a pip or a point?",
    a: "Gold is quoted in dollars, and brokers usually call a 0.01 move a pip and a 1.00 move a point. In practice traders talk in dollars: a '20 dollar stop' means the price moves 20.00. The calculator works in price distance, so both are handled the same way.",
  },
  {
    q: "How many lots can I trade on a prop firm account with gold?",
    a: "Divide your maximum risk per trade by the dollar risk per lot. On a $100,000 account risking 1% ($1,000) with a 20 dollar gold stop, each lot risks $2,000, so the correct size is 0.50 lots. Check the firm's maximum lot cap as well, since many impose one.",
  },
];

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-14 text-2xl font-bold tracking-tight">{children}</h2>;
}

export default function XauusdStopLossPage() {
  return (
    <div className="container py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          XAU/USD &middot; Gold
        </p>
        <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
          XAUUSD Stop Loss Calculator
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Enter your gold entry, stop and lot size to see the exact cash on the
          line. XAU/USD is a 100-ounce contract, so a $1 move is $100 per lot -
          which is why a careless gold position can burn a prop-firm account
          faster than any forex pair.
        </p>
      </div>

      <div className="mt-10">
        <StopLossCalculator initialAssetSlug="xau-gold" />
      </div>

      <div className="mx-auto mt-8 flex flex-wrap justify-center gap-3 text-sm">
        <Link href="/calculator/xau-gold" className="rounded-lg border bg-card px-4 py-2 font-medium transition-colors hover:border-primary/50">
          Gold position size calculator
        </Link>
        <Link href="/lot-size-calculator" className="rounded-lg border bg-card px-4 py-2 font-medium transition-colors hover:border-primary/50">
          Lot size calculator
        </Link>
        <Link href="/max-drawdown-calculator" className="rounded-lg border bg-card px-4 py-2 font-medium transition-colors hover:border-primary/50">
          Max drawdown calculator
        </Link>
        <Link href="/guides/prop-position-sizing" className="rounded-lg border bg-card px-4 py-2 font-medium transition-colors hover:border-primary/50">
          Position sizing guide
        </Link>
      </div>

      <div className="mx-auto mt-14 max-w-3xl">
        <H2>How the XAUUSD stop loss calculator works</H2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          The maths is one multiplication. Gold's contract size is fixed at 100
          troy ounces, so every dollar the price moves is worth $100 on one
          standard lot, $10 on a 0.10 lot and $1 on a 0.01 lot (a micro lot).
          The calculator takes your entry, your stop, and your size, then
          returns the risk per unit of movement and the total risk in dollars.
        </p>
        <pre className="mt-5 overflow-x-auto rounded-xl border bg-card p-4 font-mono text-sm leading-relaxed">
{`risk($) = |entry - stop| x 100 x lots

entry 2400.00, stop 2380.00, 0.50 lots
risk = 20 x 100 x 0.50 = $1,000`}
        </pre>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Trade the other way and it falls apart: traders usually pick a lot
          size first, then discover the stop they need implies a risk that
          breaks their daily loss limit. Do it in the other order - decide the
          risk cap, then let the stop distance set the size.
        </p>

        <H2>Gold contract specs that decide your risk</H2>
        <ul className="mt-4 space-y-3 text-muted-foreground">
          <li>
            <strong className="text-foreground">Contract size:</strong> 100 troy
            ounces per standard lot. Always confirm this with your broker,
            because a few offer 10 oz or 1 oz contracts where the same price
            move costs a tenth.
          </li>
          <li>
            <strong className="text-foreground">Tick value:</strong> $1.00 of
            gold price = $100 per lot. A 0.10 lot moves $10 per dollar of price.
          </li>
          <li>
            <strong className="text-foreground">Typical daily range:</strong>{" "}
            gold often travels $20&ndash;$40 in a normal session and far more
            around CPI, NFP and FOMC releases. A 5 dollar stop is almost always
            noise.
          </li>
          <li>
            <strong className="text-foreground">Spread and slippage:</strong>{" "}
            gold spreads widen sharply at news and at the daily rollover. Budget
            for it before you assume your stop fills exactly where you placed it.
          </li>
          <li>
            <strong className="text-foreground">Margin:</strong> prop firms
            usually cap gold leverage well below retail. See the{" "}
            <Link href="/leverage-calculator" className="text-primary underline underline-offset-4">
              leverage calculator
            </Link>{" "}
            for the margin a given size locks up.
          </li>
        </ul>

        <H2>Worked XAUUSD examples</H2>
        <ul className="mt-4 space-y-3 text-muted-foreground">
          <li>
            <strong className="text-foreground">$50k account, 1% risk, 20 dollar stop:</strong>{" "}
            risk budget $500; $2,000 per lot of risk; size = 0.25 lots.
          </li>
          <li>
            <strong className="text-foreground">$100k account, 0.5% risk, 30 dollar stop:</strong>{" "}
            risk budget $500; $3,000 per lot; size = 0.16 lots.
          </li>
          <li>
            <strong className="text-foreground">$10k account, 1% risk, 15 dollar stop:</strong>{" "}
            risk budget $100; $1,500 per lot; size = 0.06 lots.
          </li>
        </ul>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Notice how the size shrinks as the stop widens. That is the whole point
          of this calculator: on gold, the stop distance drives the lot size, not
          the other way around.
        </p>

        <H2>Gold stops and prop-firm drawdown rules</H2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          A prop firm's daily loss limit is usually 4&ndash;5% and the maximum
          drawdown 6&ndash;10%. Two gold trades with a 20 dollar stop at 0.50
          lots lose $4,000 - that is the entire max drawdown on a $100,000
          account in two positions. Cap risk at 0.5&ndash;1% per trade, and
          before you open a gold position check how much of the daily limit it
          would consume if the stop were hit. The{" "}
          <Link href="/guides/prop-max-drawdown" className="text-primary underline underline-offset-4">
            max drawdown guide
          </Link>{" "}
          and the{" "}
          <Link href="/guides/daily-loss-vs-trailing" className="text-primary underline underline-offset-4">
            daily vs trailing loss guide
          </Link>{" "}
          cover the rule differences between firms.
        </p>

        <H2>Frequently asked questions</H2>
        <div className="mt-4 space-y-5">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-center text-2xl font-bold tracking-tight">
          More market calculators
        </h2>
        <div className="mt-6">
          <AssetGrid />
        </div>
      </section>

      <JsonLd
        data={softwareApplicationJsonLd({
          name: "XAUUSD Stop Loss Calculator",
          description:
            "Calculate the dollar risk of a gold (XAU/USD) stop loss from entry, stop price and lot size.",
          url,
          keywords: ["xauusd stop loss calculator", "gold risk calculator"],
        })}
      />
      <JsonLd
        data={faqJsonLd({
          url,
          questions: faqs.map((f) => ({ question: f.q, answer: f.a })),
        })}
      />
      <JsonLd data={webSiteJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "XAUUSD Stop Loss", path: "/xauusd-stop-loss-calculator" },
        ])}
      />
    </div>
  );
}

import Link from "next/link";
import { headers } from "next/headers";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { BlogAuthorBio } from "@/components/marketing/blog-author-bio";
import { BlogCta } from "@/components/marketing/blog-cta";
import {
  BlogSources,
  Cite,
  CompareTable,
  StepFlow,
  type BlogSource,
} from "@/components/marketing/blog-visuals";
import { SERVICES, money, AD_SPEND_CAP } from "@/lib/pricing";

export const metadata = {
  title: "Google Ads Management Cost: What You Should Pay Each Month",
  description:
    "What should you pay to have someone run your Google ads? The two pricing models, what each costs as your budget grows, and what a fair fee covers.",
  openGraph: {
    title: "Google ads management cost: what you should actually pay",
    description:
      "What should you pay to have someone run your Google ads? The two pricing models, what each costs as your budget grows, and what a fair fee covers.",
    url: "https://www.ventiscale.com/blog/google-ads-management-cost",
    type: "article",
    images: [
      {
        url: "https://www.ventiscale.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Venti Scale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Google ads management cost: what you should actually pay",
    description:
      "What should you pay to have someone run your Google ads? The two pricing models, what each costs as your budget grows, and what a fair fee covers.",
    images: ["https://www.ventiscale.com/opengraph-image"],
  },
};

const SLUG = "google-ads-management-cost";
const TITLE = "Google ads management cost: what you should actually pay";
const DESCRIPTION =
  "What should you pay to have someone run your Google ads? The two pricing models, what each costs as your budget grows, and what a fair fee covers.";
const PUBLISHED = "2026-12-01";
const DATE = "2026-12-01";
const IMAGE_URL = "https://www.ventiscale.com/opengraph-image";

// Every Venti Scale number on this page comes from lib/pricing.ts.
const ads = SERVICES.find((s) => s.id === "ads")!;

const SOURCES: BlogSource[] = [
  { n: 1, label: "Google Ads Help, About average daily budgets", href: "https://support.google.com/google-ads/answer/6385083?hl=en" },
  { n: 2, label: "U.S. Bureau of Labor Statistics, Advertising, Promotions, and Marketing Managers", href: "https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm" },
];

const FAQ_DATA = [
  {
    q: "How much does Google ads management cost per month?",
    a: "Most small businesses pay either a flat monthly fee or a percent of their ad spend. For a small account that usually lands somewhere from a few hundred to a couple of thousand dollars a month, on top of the ad budget itself.",
  },
  {
    q: "Is it a percent of my ad spend or a flat fee?",
    a: "It depends on who you hire. A percent fee grows with your budget. A flat fee stays the same no matter what you spend. Flat tends to win once your budget gets bigger, because the work doesn't grow as fast as the percent does.",
  },
  {
    q: "Is the ad spend included in the management fee?",
    a: "No. Your ad money goes straight to Google, and the management fee is separate. So your real monthly cost is the fee plus whatever you set your budget at.",
  },
  {
    q: "What should the fee actually cover?",
    a: "Account setup, the ads written and refreshed, weekly checks on what's working, and a plain report each month. You should also keep your account and data if you ever leave.",
  },
  {
    q: "Is it cheaper to run Google ads myself?",
    a: "The fee goes away, but your time doesn't. Ads waste money fast when nobody's watching them, so doing it yourself only saves money if you'll actually keep up with it every week.",
  },
];

export default async function Post() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITLE,
            description: DESCRIPTION,
            image: IMAGE_URL,
            author: {
              "@type": "Person",
              name: "Dustin Gilmour",
              url: "https://www.ventiscale.com",
            },
            publisher: {
              "@type": "Organization",
              name: "Venti Scale",
              url: "https://www.ventiscale.com",
            },
            datePublished: PUBLISHED,
            dateModified: DATE,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.ventiscale.com/blog/${SLUG}`,
            },
          }),
        }}
      />

      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_DATA.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />

      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.ventiscale.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Blog",
                item: "https://www.ventiscale.com/blog",
              },
              { "@type": "ListItem", position: 3, name: TITLE },
            ],
          }),
        }}
      />

      <article className="max-w-[720px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <Link
          href="/blog"
          className="text-[13px] font-mono text-white/40 hover:text-white/60 transition-colors"
        >
          &larr; Back to blog
        </Link>

        <div className="mt-8 mb-10">
          <Eyebrow>PRICING / GOOGLE ADS</Eyebrow>
          <h1 className="font-display text-[32px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] text-white mt-4 mb-4">
            Google ads management cost: what you should actually pay
          </h1>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              Updated December 1, 2026
            </span>
            <span className="text-white/15">&middot;</span>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              7 min read
            </span>
          </div>
        </div>

        <div className="prose-blog">
          <p>
            Google ads management cost usually comes down to one of two things:
            a flat monthly fee, or a percent of what you spend on ads. For most
            small businesses that works out to somewhere from a few hundred to a
            couple of thousand dollars a month, and that fee sits on top of your
            ad budget, not inside it.
          </p>
          <p>
            Below I&apos;ll show you both pricing models, what each one costs as
            your ad spend grows, and what a fair fee should actually cover. I
            price mine as a flat fee per channel, and I&apos;ll show you that at
            the end.
          </p>

          <div className="blog-tldr">
            <div className="callout-label">The short version</div>
            <ul>
              <li>
                You&apos;ll pay either a percent of your ad spend or a flat
                monthly fee. Hybrids mix the two.
              </li>
              <li>
                A percent fee climbs as your budget grows, even though the work
                behind it doesn&apos;t grow at the same speed.
              </li>
              <li>
                The management fee is separate from your ad spend. Google bills
                your card for the ads directly.
              </li>
              <li>
                A fair fee covers setup, the ads, weekly changes and a report.
                Ask what you keep if you leave.
              </li>
            </ul>
          </div>

          <CompareTable
            title="The main ways people charge to run your Google ads"
            columns={["How they charge", "What it means", "Best when"]}
            rows={[
              ["Percent of ad spend", "A set percent of your monthly ad budget", "Your budget is small or stays flat"],
              ["Flat monthly fee", "The same price no matter what you spend", "Your budget is bigger than the work"],
              ["Hybrid", "A smaller flat fee plus a percent of spend", "You want a bit of both"],
              ["Per channel", "One flat price for each platform you run", "You want the bill to stay put"],
            ]}
          />

          <h2 id="cost-by-budget">
            What google ads management cost looks like at each budget
          </h2>
          <p>
            The percent model is where the bill can surprise you. The fee is tied
            to your budget, so it keeps climbing as you spend more, even when the
            actual work stays about the same.
          </p>
          <p>
            Say an agency charges 15% of your spend to run your Google ads. On a
            $1,000 budget the fee is $150; at $3,000 it&apos;s $450; at $10,000
            it&apos;s $1,500. The person isn&apos;t doing ten times the work at
            the top end. You&apos;re just handing over ten times as much for the
            same job.
          </p>
          <p>
            A hybrid sits in the middle. You pay a smaller base fee plus a
            slice of spend, which sounds fair until the slice quietly grows with
            your budget. And plenty of agencies set a floor, a minimum they
            charge no matter how little you spend, so a tiny account can hand
            over a big chunk of its budget just in management. None of that is
            hidden on purpose. You just have to ask before you sign.
          </p>
          <p>
            A flat fee flips that. Say a flat fee is $800 a month. On a $1,000
            budget that eats almost everything, but on a $10,000 budget it&apos;s
            a small slice. So the percent model tends to be kinder when
            you&apos;re small and testing, and the flat fee tends to win once
            your budget gets real.
          </p>
          <p>
            That&apos;s the one thing to hold onto. The right model isn&apos;t
            about the number on the page. It&apos;s about where your budget sits
            and whether the fee grows for a reason. If you want the math on how
            much of your revenue should go to ads in the first place, that&apos;s
            its own question, and I wrote about{" "}
            <Link href="/blog/dtc-ad-spend-percentage-small-brands">
              how much of your revenue should go to ads
            </Link>
            .
          </p>

          <hr className="blog-divider" />

          <h2 id="what-the-fee-covers">What a fair fee should cover</h2>
          <p>
            Two agencies can charge the same price and do completely different
            amounts of work. So before you compare prices, pin down what&apos;s
            actually in the fee. A real one covers all five of these.
          </p>
          <StepFlow
            title="What should be inside your management fee"
            steps={[
              { title: "Setup", body: "Your campaigns built, conversion tracking in place and the pixel firing, so you can see which ads actually sell." },
              { title: "The ads themselves", body: "Someone writing and refreshing your ads so your audience doesn't tune out the same one." },
              { title: "Weekly checks", body: "What's working gets more budget, what's wasting money gets switched off." },
              { title: "A plain monthly report", body: "What you spent, what it brought in, and what's changing next month." },
              { title: "Your account stays yours", body: "You keep the ad account, the data and the logins if you ever walk away." },
            ]}
          />
          <div className="blog-warning">
            <div className="callout-label">Common mistake</div>
            <p>
              Picking the cheapest fee without asking what&apos;s in it. A low
              price often means your account gets set up once and left alone,
              which is how ad budgets quietly bleed.
            </p>
          </div>

          <hr className="blog-divider" />

          <h2 id="ad-spend-is-separate">Your ad spend is a separate bill</h2>
          <p>
            This trips up a lot of owners. The management fee pays the person
            running your ads. The ad spend is the money that actually buys the
            clicks, and that goes straight to Google. With cost-per-click
            bidding you only pay when someone clicks through to your site, and
            you set the budget yourself.
          </p>
          <p>
            You&apos;re in control of that number. Google caps your monthly spend
            at 30.4 times your average daily budget<Cite n={1} />, and you can
            change the budget whenever you want. So your real monthly cost is
            two numbers added together: the fee, plus whatever you decide to put
            behind the ads.
          </p>
          <p>
            Look at it as two dials you control. One is the fee, which you lock
            in the day you hire someone. The other is the budget, which you turn
            up when something&apos;s working and down when it isn&apos;t. A good
            manager earns the fee by moving that second dial for you, not by
            sitting on a setup from six months ago.
          </p>

          <hr className="blog-divider" />

          <h2 id="hiring-in-house">What about hiring someone to do it?</h2>
          <p>
            The other option is putting someone on payroll. It costs far more
            than a fee. The closest federal wage category, advertising and
            promotions managers, has a median pay of{" "}
            $133,660 a year<Cite n={2} />{" "}
            before benefits. That&apos;s a broad group and a junior hire runs
            less, but even a part-timer is usually more than a management fee
            once you add the hours and the tools.
          </p>
          <p>
            For most small businesses that aren&apos;t spending heavily yet,
            paying one person a fee to run the ads is the cheaper way in. The
            same logic shows up across marketing: it&apos;s why I laid out a{" "}
            <Link href="/blog/small-business-marketing-budget-template">
              small business marketing budget
            </Link>{" "}
            you can build around, and why{" "}
            <Link href="/blog/social-media-marketing-cost">
              social media management pricing
            </Link>{" "}
            works much the same way.
          </p>

          <hr className="blog-divider" />

          <h2 id="what-my-plan-costs">What my plan costs</h2>
          <p>
            My{" "}
            <Link href="/ads-management">google ads management</Link>{" "}
            price is one flat fee of {money(ads.monthly)}{" "}a month per channel,
            plus a one-time {money(ads.setup)}{" "}setup fee per channel. Flat,
            not a percent, so the fee doesn&apos;t punish you for spending more.
            Each channel covers up to {money(AD_SPEND_CAP)}{" "}a month in ad
            spend.
          </p>
          <p>You get:</p>
          <ul>
            {ads.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>What setup covers: {ads.setupCovers}</p>
          <p>
            Not included: {ads.notIncluded}{" "}Your ad money never passes through
            me, so you&apos;re only ever paying me for the work.
          </p>

          <hr className="blog-divider" />

          <div className="blog-faq">
            <h2>Frequently asked questions</h2>
            {FAQ_DATA.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>

          <BlogSources items={SOURCES} />

          <BlogAuthorBio lastUpdated={DATE} />
          <BlogCta />
        </div>
      </article>
    </>
  );
}

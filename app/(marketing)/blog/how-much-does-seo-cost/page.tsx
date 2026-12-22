import Link from "next/link";
import { headers } from "next/headers";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { BlogAuthorBio } from "@/components/marketing/blog-author-bio";
import { BlogCta } from "@/components/marketing/blog-cta";
import {
  BarChart,
  BlogSources,
  Cite,
  CompareTable,
  StepFlow,
  type BlogSource,
} from "@/components/marketing/blog-visuals";
import { SERVICES, money } from "@/lib/pricing";

export const metadata = {
  title: "How Much Does SEO Cost for a Small Business in 2026?",
  description:
    "How much does SEO cost? Survey prices by month, hour and project, what each price level really buys, and the red flags at the cheap end.",
  openGraph: {
    title: "How much does SEO cost for a small business in 2026?",
    description:
      "How much does SEO cost? Survey prices by month, hour and project, what each price level really buys, and the red flags at the cheap end.",
    url: "https://www.ventiscale.com/blog/how-much-does-seo-cost",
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
    title: "How much does SEO cost for a small business in 2026?",
    description:
      "How much does SEO cost? Survey prices by month, hour and project, what each price level really buys, and the red flags at the cheap end.",
    images: ["https://www.ventiscale.com/opengraph-image"],
  },
};

const SLUG = "how-much-does-seo-cost";
const TITLE = "How much does SEO cost for a small business in 2026?";
const DESCRIPTION =
  "How much does SEO cost? Survey prices by month, hour and project, what each price level really buys, and the red flags at the cheap end.";
const PUBLISHED = "2026-12-22";
const DATE = "2026-12-22";
const IMAGE_URL = "https://www.ventiscale.com/opengraph-image";

// Every Venti Scale number on this page comes from lib/pricing.ts.
const seo = SERVICES.find((s) => s.id === "seo")!;

const SOURCES: BlogSource[] = [
  {
    n: 1,
    label: "Ahrefs, SEO Pricing: How Much Does SEO Cost? (survey of 439 providers)",
    href: "https://ahrefs.com/blog/seo-pricing/",
  },
  {
    n: 2,
    label: "U.S. Bureau of Labor Statistics, Market Research Analysts and Marketing Specialists",
    href: "https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm",
  },
];

const FAQ_DATA = [
  {
    q: "How much does SEO cost for a small business per month?",
    a: "Most small businesses pay between $500 and $5,000 a month, and the survey average is $2,917. Single-location local businesses sit lower, around $1,557 a month.",
  },
  {
    q: "Is SEO usually a monthly fee or a one-time cost?",
    a: "Most SEO is a monthly fee. 78.2% of providers charge a monthly retainer, because SEO is ongoing work and not a one-time fix.",
  },
  {
    q: "What is a fair hourly rate for SEO?",
    a: "The average is $111 an hour and most providers charge between $100 and $150. Hourly makes the most sense for a one-off audit or some advice, not ongoing work.",
  },
  {
    q: "Why is cheap SEO risky?",
    a: "A plan under about $500 a month usually does very little, so you pay every month while your rankings stay flat. The work behind the price matters more than the price itself.",
  },
  {
    q: "Is it cheaper to hire someone in-house for SEO?",
    a: "No. A comparable in-house marketing role has a median wage of $78,760 a year before benefits, which is far more than most monthly retainers cost.",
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
          <Eyebrow>PRICING / SEO</Eyebrow>
          <h1 className="font-display text-[32px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] text-white mt-4 mb-4">
            SEO pricing for a small business, by the numbers
          </h1>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              Updated December 22, 2026
            </span>
            <span className="text-white/15">&middot;</span>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              7 min read
            </span>
          </div>
        </div>

        <div className="prose-blog">
          <p>
            How much does SEO cost for a small business? Most pay between $500
            and $5,000 a month, and the average across a survey of 439 SEO
            providers was $2,917 a month.<Cite n={1} /> But that average hides a
            lot, and the price only means something once you know what the work
            behind it is.
          </p>
          <p>
            Below I&apos;ll show you the published prices by month, by hour and
            by project, what each price level actually buys you, and the red
            flags at the cheap end.
          </p>

          <div className="blog-tldr">
            <div className="callout-label">The short version</div>
            <ul>
              <li>
                SEO costs $2,917 a month on average, and 63% of businesses spend
                between $500 and $5,000.<Cite n={1} />
              </li>
              <li>
                78.2% of providers charge a monthly retainer.<Cite n={1} />{" "}
                The rest bill by the hour or by the project.
              </li>
              <li>
                The average hourly rate is $111. Most charge $100 to $150.
                <Cite n={1} />
              </li>
              <li>
                Local SEO is cheaper, about $1,557 a month on average.
                <Cite n={1} />
              </li>
            </ul>
          </div>

          <CompareTable
            title="What SEO costs by how you pay for it"
            columns={["How you pay", "Typical price", "Best when"]}
            rows={[
              ["Monthly retainer", "$501 to $1,000 is the most common band", "You want ongoing work every month"],
              ["Hourly", "$100 to $150 an hour is most common", "You need a one-off fix or some advice"],
              ["Per project", "A set fee for one defined job", "You have a single goal, like a site cleanup"],
              ["Local SEO", "About $1,557 a month on average", "You sell to one town or city"],
              ["Do it yourself", "A tool plus your own hours", "You have more time than money"],
            ]}
            source={[1]}
          />

          <h2 id="how-much-does-seo-cost-each-month">
            How much does SEO cost each month?
          </h2>
          <p>
            The clearest numbers come from Ahrefs, which polled 439 SEO
            providers and checked every one of their sites by hand.<Cite n={1} />{" "}
            Prices ran from as little as $250 a month up to $10,000. The
            average landed at $2,917.<Cite n={1} />
          </p>
          <p>
            Averages hide a lot, though. Most businesses, 63% of them, spend
            between $500 and $5,000 a month.<Cite n={1} /> The single most common
            price is a $501 to $1,000 monthly retainer, picked by 20.4% of
            providers.<Cite n={1} />
          </p>
          <p>
            By who does the work, the gaps are wide. Freelancers average $1,348
            a month, agencies $3,209 and consultants $3,250.<Cite n={1} /> That
            works out to agencies charging 138% more than freelancers for the
            same headline service.<Cite n={1} /> Bigger isn&apos;t always
            better. It usually just means more people and more overhead baked
            into your bill.
          </p>
          <p>
            There are three ways providers charge, and plenty of them use more
            than one.
          </p>

          <BarChart
            title="How SEO providers charge"
            source={1}
            items={[
              { label: "Monthly retainer", value: 78.2 },
              { label: "Per project", value: 48.9 },
              { label: "Hourly", value: 34.8 },
            ]}
            note="Share of SEO providers using each model in Ahrefs' survey. Many use more than one way to charge, so the bars overlap."
          />

          <p>
            Hourly is the exception, not the rule. When providers do bill by the
            hour, the average is $111 and most land between $100 and $150. About
            25% of them sit in that band.<Cite n={1} /> Hourly is best for a
            one-off audit or a second opinion, not for the steady work that
            moves rankings.
          </p>
          <p>
            Local SEO costs less than a national push. The average there is
            $1,557 a month,<Cite n={1} /> because you&apos;re competing in one
            town, not the whole country. If you can&apos;t find yourself on the
            map at all yet, read{" "}
            <Link href="/blog/why-is-my-business-not-showing-up-on-google">
              why your business isn&apos;t showing up on Google
            </Link>{" "}
            before you spend a dollar on it.
          </p>

          <hr className="blog-divider" />

          <h2 id="what-each-price-buys">Where your money goes at each level</h2>
          <p>
            Two plans at the same price can do completely different amounts of
            work. So the number on the page matters less than what sits behind
            it. Each level tends to get you a different amount.
          </p>
          <StepFlow
            title="What your monthly fee tends to buy"
            steps={[
              { title: "The cheap end", body: "Under about $500 a month usually means a little of something: a few page tweaks, maybe one post. Fine for a brand-new site, thin for anything with real competition." },
              { title: "The common band", body: "The $501 to $1,000 range is where most small businesses sit. Expect regular content, technical fixes to your pages, and a monthly report you can actually read." },
              { title: "The higher end", body: "Agency territory, where the monthly average is $3,209. That buys a bigger team, link building and more content. It pays off when search is a main way you get customers." },
              { title: "Doing it yourself", body: "A tool and your own hours. It's the cheapest line on the bill and the most expensive in time." },
            ]}
          />
          <div className="blog-warning">
            <div className="callout-label">Common mistake</div>
            <p>
              Picking the cheapest plan without asking what&apos;s in it. A
              plan that does almost nothing still bills you every month while
              your rankings sit flat, and you lose a year of ground before you
              find out it wasn&apos;t working.
            </p>
          </div>
          <p>
            Whatever you pay, ask what you get each month and ask to see it. A
            real plan shows you the work: the pages changed, the content
            shipped, the rankings tracked. If nobody can show you that, the
            price is the least of your worries.
          </p>

          <hr className="blog-divider" />

          <h2 id="what-moves-the-price">What changes the price you pay</h2>
          <p>
            Two businesses can get very different prices for what sounds like
            the same thing. A handful of things move the number, and knowing
            them helps you tell a fair price from a padded one.
          </p>
          <ul>
            <li>
              <strong>Your competition.</strong>{" "}Ranking for a quiet local
              search is a different job from going after a term every big brand
              wants. Tougher competition means more work, and a higher price.
            </li>
            <li>
              <strong>The size of your site.</strong>{" "}A five-page site is
              quick to sort out. A store with thousands of product pages takes
              real time just to clean up.
            </li>
            <li>
              <strong>Local or national.</strong>{" "}Winning one town is
              cheaper than winning the whole country, which is why local plans
              sit at the lower end.
            </li>
            <li>
              <strong>The content load.</strong>{" "}Writing is often the
              biggest line in the bill. More articles a month pushes the fee up.
            </li>
            <li>
              <strong>Links.</strong>{" "}Building them is slow and manual, so
              plans that include link building cost more than plans that leave
              it out.
            </li>
          </ul>

          <hr className="blog-divider" />

          <h2 id="hiring-in-house">Should you hire someone in-house?</h2>
          <p>
            The other option is putting someone on payroll. It costs far more
            than any retainer. The closest federal wage category, market
            research analysts and marketing specialists, has a median pay of{" "}
            $78,760 a year<Cite n={2} /> before benefits. That&apos;s a broad
            group and a junior hire runs less, but it&apos;s still well above
            what most providers charge to do the same work.
          </p>
          <p>
            For most small businesses, paying a monthly fee is the cheaper way
            in. The same math shows up across marketing, which is why I&apos;d
            build a{" "}
            <Link href="/blog/small-business-marketing-budget-template">
              small business marketing budget
            </Link>{" "}
            first and fit SEO into it. And if you&apos;re weighing search
            against paid ads, it&apos;s worth reading how{" "}
            <Link href="/blog/google-ads-management-cost">
              google ads management cost
            </Link>{" "}
            stacks up, since the two solve different problems.
          </p>

          <hr className="blog-divider" />

          <h2 id="what-my-plan-costs">What my SEO plan costs</h2>
          <p>
            My{" "}
            <Link href="/seo-services-for-small-business">
              SEO for a small business
            </Link>{" "}
            is one flat plan: {money(seo.monthly)}{" "}a month, plus a one-time{" "}
            {money(seo.setup)}{" "}setup fee. No percent of anything, no tiers to
            climb. It sits in the common band where most small businesses land,
            and the price doesn&apos;t move as you grow.
          </p>
          <p>You get:</p>
          <ul>
            {seo.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>What setup covers: {seo.setupCovers}</p>
          <p>
            Not included: {seo.notIncluded}{" "}Everything else that moves your
            search rankings is the work you&apos;re paying for.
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

          <div className="blog-related">
            <h3>Keep reading</h3>
            <div className="blog-related-grid">
              <Link
                href="/blog/why-is-my-business-not-showing-up-on-google"
                className="blog-related-card"
              >
                <div className="related-title">
                  Why Is My Business Not Showing Up on Google? 9 Fixes
                </div>
                <div className="related-meta">7 min read</div>
              </Link>
              <Link
                href="/blog/how-much-does-email-marketing-cost"
                className="blog-related-card"
              >
                <div className="related-title">
                  How Much Does Email Marketing Cost for a Small Business?
                </div>
                <div className="related-meta">7 min read</div>
              </Link>
            </div>
          </div>

          <BlogCta />
        </div>
      </article>
    </>
  );
}

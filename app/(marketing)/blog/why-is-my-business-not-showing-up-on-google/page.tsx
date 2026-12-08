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
  title: "Why Is My Business Not Showing Up on Google? 9 Fixes",
  description:
    "Your business isn't showing up on Google for one of nine reasons. Run a 15-minute check to find which one, then fix it.",
  openGraph: {
    title: "Why is my business not showing up on Google? 9 fixes",
    description:
      "Your business isn't showing up on Google for one of nine reasons. Run a 15-minute check to find which one, then fix it.",
    url: "https://www.ventiscale.com/blog/why-is-my-business-not-showing-up-on-google",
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
    title: "Why is my business not showing up on Google? 9 fixes",
    description:
      "Your business isn't showing up on Google for one of nine reasons. Run a 15-minute check to find which one, then fix it.",
    images: ["https://www.ventiscale.com/opengraph-image"],
  },
};

const SLUG = "why-is-my-business-not-showing-up-on-google";
const TITLE = "Why is my business not showing up on Google? 9 fixes";
const DESCRIPTION =
  "Your business isn't showing up on Google for one of nine reasons. Run a 15-minute check to find which one, then fix it.";
const DATE = "2026-12-08";
const IMAGE_URL = "https://www.ventiscale.com/opengraph-image";

// Every Venti Scale number on this page comes from lib/pricing.ts.
const seo = SERVICES.find((s) => s.id === "seo")!;

const SOURCES: BlogSource[] = [
  {
    n: 1,
    label: "Ahrefs, 96.55% of Content Gets No Traffic From Google (traffic study)",
    href: "https://ahrefs.com/blog/search-traffic-study/",
  },
  {
    n: 2,
    label: "Backlinko, Google Click-Through Rate stats",
    href: "https://backlinko.com/google-ctr-stats",
  },
];

const FAQ_DATA = [
  {
    q: "Why can't my customers find my business on Google?",
    a: "Usually one of nine reasons: the site was never indexed, you have no verified map listing, the site is blocking crawlers, or the pages never name your city and trade. Start by checking whether you're in the index at all.",
  },
  {
    q: "How long does it take for a new business to show up on Google?",
    a: "A new map listing often takes two to three weeks to settle, even when it's set up right. A fresh website can take anywhere from a couple of days to a month to get crawled in the first place.",
  },
  {
    q: "Why does my business show up for me but not for buyers?",
    a: "You're probably logged into your own account and searching from your own address, so Google personalises the results and favours places near you. Try again in an incognito window from a different spot.",
  },
  {
    q: "How do I check if my website is on Google at all?",
    a: "Type site: followed by your domain, like site:yourbusiness.com, into the search bar. If nothing comes back, your pages aren't in the index yet, and that's the first thing to fix.",
  },
  {
    q: "Can I sort this out myself or do I need help?",
    a: "Most of the nine causes you can check and fix in an afternoon. If the pages still won't rank after that, the problem is usually that they aren't strong enough, which is slower, steady work.",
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
            datePublished: DATE,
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
          <Eyebrow>SEO / LOCAL SEARCH</Eyebrow>
          <h1 className="font-display text-[32px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] text-white mt-4 mb-4">
            Why is my business not showing up on Google? 9 fixes
          </h1>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              December 8, 2026
            </span>
            <span className="text-white/15">&middot;</span>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              7 min read
            </span>
          </div>
        </div>

        <div className="prose-blog">
          <p>
            If you searched for your own business on Google and came up empty,
            there are nine usual suspects, and most take minutes to rule out.
            The honest answer to why is my business not showing up on Google is
            almost always one of these: the site was never indexed, the map
            listing is missing or unverified, or the pages never name your town
            or trade.
          </p>
          <p>
            Here&apos;s a checklist you can run in about 15 minutes, no tools
            needed. Work top to bottom and you&apos;ll hit your reason before
            the end.
          </p>

          <div className="blog-tldr">
            <div className="callout-label">TL;DR</div>
            <ul>
              <li>
                Two places can go dark: the map pack, which runs on your Google
                Business Profile, and the blue website links below it. Each
                fails for its own reasons.
              </li>
              <li>
                Half of these turn out to be a false alarm. You&apos;re logged in
                and searching from your own address, so Google feeds you what it
                assumes you want to see.
              </li>
              <li>
                A brand new site or listing needs time, anywhere from a couple of
                days to a month, before it settles in.
              </li>
              <li>
                When Google reads a page and still skips it, the page just
                isn&apos;t strong enough.{" "}
                96.55% of pages earn no Google traffic at all<Cite n={1} />
                .
              </li>
            </ul>
          </div>

          <CompareTable
            title="Two different ways you can go missing from Google"
            columns={["Where", "What it is", "Why it breaks"]}
            rows={[
              [
                "Map pack",
                "The map and local business list near the top",
                "No verified profile, or none at all",
              ],
              [
                "Blue links",
                "The website results listed below the map",
                "Not indexed, or the page is too weak to rank",
              ],
            ]}
          />

          <h2 id="short-answer">
            Why is my business not showing up on Google? The short version
          </h2>
          <p>
            There are really two Googles and people mix them up. The map pack up
            top runs on business listings owners claim and verify. The links
            below run on web pages Google has crawled. You can sit in one half
            and vanish from the other. So step one is spotting which side
            you&apos;re missing from, because the fixes share nothing.
          </p>

          <div className="blog-callout">
            <div className="callout-label">Check this first</div>
            <p>
              Open an incognito window, log out, and set the location to where
              your buyers are. Searching from your own shop on your own account
              makes Google flatter you with results it assumes you want. That
              single habit triggers more false alarms than anything real on this
              list.
            </p>
          </div>

          <hr className="blog-divider" />

          <h2 id="nine-reasons">The 9 reasons, and how to fix each</h2>
          <p>
            Go in order. The first ones are the most common and the quickest to
            rule out.
          </p>
          <ul>
            <li>
              <strong>1. Google never indexed the site.</strong>{" "}
              Type site: and your domain, like site:yourbusiness.com, into the
              search bar. An empty result means Google doesn&apos;t have your
              pages, and nothing else matters until that changes. Add the site
              to Google Search Console and ask it to crawl you.
            </li>
            <li>
              <strong>2. No verified Google Business Profile.</strong>{" "}
              For a local shop this is the big one, because an unverified listing
              earns no map slot whatsoever. Claim it, fill in hours, photos and
              categories, then finish verification. Half-done doesn&apos;t count.
            </li>
            <li>
              <strong>3. Your own site waves Google off.</strong>{" "}
              A stray noindex tag, a blocked robots.txt, or the WordPress
              &quot;Discourage search engines&quot; box left ticked after launch
              will each hide you. It happens all the time. Search Console flags
              it.
            </li>
            <li>
              <strong>4. Your details clash across the web.</strong>{" "}
              When your name, address and phone read one way on the site and
              another on old directory listings, Google loses confidence and
              quietly drops you. Pick one exact format and match it everywhere.
            </li>
            <li>
              <strong>5. The pages never name your town or trade.</strong>{" "}
              Google can&apos;t place you for &quot;plumber in Denver&quot; when
              the word Denver appears nowhere. Put the service and the city in
              your titles, headings and copy, worded the way a buyer says it.
            </li>
            <li>
              <strong>6. You&apos;re simply too new.</strong>{" "}
              A fresh site takes a couple of days to a month to land in the
              index, and a brand new listing needs a week or two to settle.
              Launched last week? Give it room before you tear anything apart.
            </li>
            <li>
              <strong>7. A penalty or manual action.</strong>{" "}
              Rare, but it shows up when a past agency bought junk links or
              stuffed keywords. Search Console lists it under Security and Manual
              Actions. A notice there is your answer.
            </li>
            <li>
              <strong>8. You rank, just below the pack.</strong>{" "}
              Page two is the same as invisible. The top result in Google gets
              27.6% of all clicks<Cite n={2} />
              , and it falls off a cliff after that. Showing up but hearing
              nothing points straight here.
            </li>
            <li>
              <strong>9. The page isn&apos;t good enough to earn a spot.</strong>{" "}
              The tough one. Google reads the page and still decides it
              doesn&apos;t deserve to rank, which is more common than owners
              expect. More on that below.
            </li>
          </ul>

          <hr className="blog-divider" />

          <h2 id="the-check">The 15-minute check, in order</h2>
          <p>
            Run these five steps and you&apos;ll know which of the nine you have.
            Stop the moment one of them explains it.
          </p>
          <StepFlow
            title="Find your reason in 15 minutes"
            steps={[
              {
                title: "Search clean, from the right spot",
                body: "Incognito, logged out, location set to your buyers. Clears most false alarms on its own.",
              },
              {
                title: "Run the site: check",
                body: "Type site: and your domain into Google. A blank result means you aren't indexed. Reason 1.",
              },
              {
                title: "Open Search Console",
                body: "Scan Pages for coverage errors and Manual Actions for a penalty. Covers reasons 3 and 7.",
              },
              {
                title: "Inspect your map listing",
                body: "Claimed, verified, filled out? An unverified one is reason 2.",
              },
              {
                title: "Read your homepage as a stranger",
                body: "Does it name your town and your trade? If not, reasons 5 and 9.",
              },
            ]}
          />

          <hr className="blog-divider" />

          <h2 id="weak-pages">When Google can see you and still skips you</h2>
          <p>
            This is the part owners hate. You can be fully indexed, verified,
            details clean, and still pull nothing. Being in the index isn&apos;t
            the same as ranking.{" "}
            96.55% of all pages Ahrefs studied get zero traffic from Google, and
            only 1.94% pull even one to ten visits a month<Cite n={1} />
            . Most of those pages aren&apos;t broken. They&apos;re weak, or
            nobody searches for what they cover.
          </p>
          <BarChart
            title="Most pages get no Google traffic at all"
            source={1}
            items={[
              { label: "Get no traffic from Google", value: 96.55 },
              { label: "Get one to ten visits a month", value: 1.94 },
            ]}
            note="Share of all pages in Ahrefs' traffic study."
          />
          <p>
            There&apos;s no switch for this. You write pages that answer what
            people type, name your trade and your area, and earn enough trust
            that Google picks you ahead of whoever sits above you today. It&apos;s
            slower than the other eight fixes. It&apos;s the real work behind{" "}
            <Link href="/blog/local-seo-for-contractors">
              local SEO for a service business
            </Link>
            , and that post runs the same playbook for a job site instead of a
            storefront.
          </p>

          <div className="blog-warning">
            <div className="callout-label">Common mistake</div>
            <p>
              Assuming you&apos;re banned when you&apos;re only new or weak.
              Owners panic, rebuild the whole site, and reset the clock on their
              own crawling. Run the check first. Nine times in ten it&apos;s one
              small thing, not a catastrophe.
            </p>
          </div>

          <hr className="blog-divider" />

          <h2 id="get-it-handled">If you&apos;d rather just get it handled</h2>
          <p>
            You can do every step on this list yourself. If you&apos;d rather
            hand it off, that&apos;s what my{" "}
            <Link href="/seo-services-for-small-business">
              getting your business showing up on Google
            </Link>{" "}
            work is for. It&apos;s {money(seo.monthly)}{" "}a month plus a one-time{" "}
            {money(seo.setup)}{" "}setup fee.
          </p>
          <p>Setup covers {seo.setupCovers.toLowerCase()} Then each month you get:</p>
          <ul>
            {seo.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Not included: {seo.notIncluded.toLowerCase()} If you&apos;re still
            deciding what to spend across everything, start with a{" "}
            <Link href="/blog/small-business-marketing-budget-template">
              small business marketing budget
            </Link>{" "}
            and fit search into it.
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
                href="/blog/local-seo-for-contractors"
                className="blog-related-card"
              >
                <div className="related-title">
                  Local SEO for contractors: how to get found nearby
                </div>
                <div className="related-meta">7 min read</div>
              </Link>
              <Link
                href="/blog/small-business-marketing-budget-template"
                className="blog-related-card"
              >
                <div className="related-title">
                  How much should a small business spend on marketing?
                </div>
                <div className="related-meta">6 min read</div>
              </Link>
            </div>
          </div>

          <BlogCta />
        </div>
      </article>
    </>
  );
}

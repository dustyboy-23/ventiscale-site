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
import { SERVICES, money } from "@/lib/pricing";

export const metadata = {
  title: "How Much Does Email Marketing Cost for a Small Business?",
  description:
    "How much does email marketing cost a small business? The tool by list size, what done-for-you runs each month, and how to add up your own.",
  openGraph: {
    title: "How much does email marketing cost for a small business?",
    description:
      "How much does email marketing cost a small business? The tool by list size, what done-for-you runs each month, and how to add up your own.",
    url: "https://www.ventiscale.com/blog/how-much-does-email-marketing-cost",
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
    title: "How much does email marketing cost for a small business?",
    description:
      "How much does email marketing cost a small business? The tool by list size, what done-for-you runs each month, and how to add up your own.",
    images: ["https://www.ventiscale.com/opengraph-image"],
  },
};

const SLUG = "how-much-does-email-marketing-cost";
const TITLE = "How Much Does Email Marketing Cost for a Small Business?";
const DESCRIPTION =
  "How much does email marketing cost a small business? The tool by list size, what done-for-you runs each month, and how to add up your own.";
const PUBLISHED = "2026-12-15";
const DATE = "2026-12-15";
const IMAGE_URL = "https://www.ventiscale.com/opengraph-image";

// Every Venti Scale number on this page comes from lib/pricing.ts.
const email = SERVICES.find((s) => s.id === "email")!;

const SOURCES: BlogSource[] = [
  { n: 1, label: "GetResponse, Pricing", href: "https://www.getresponse.com/pricing" },
  { n: 2, label: "Klaviyo, Pricing", href: "https://www.klaviyo.com/pricing" },
  { n: 3, label: "Shopify, Email marketing", href: "https://www.shopify.com/email" },
  { n: 4, label: "U.S. Bureau of Labor Statistics, Market Research Analysts and Marketing Specialists", href: "https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm" },
];

const FAQ_DATA = [
  {
    q: "How much does email marketing cost per month for a small business?",
    a: "It's two costs: the email platform, which starts at about $19 a month to begin with, plus the labor. Do it yourself and the software price is most of your bill. A managed plan adds one set fee on top.",
  },
  {
    q: "Is there a free email marketing tool?",
    a: "Yes. Several platforms cost nothing until your list grows. Klaviyo gives you 250 contacts free, then its paid email plan is $20 a month. Shopify sends up to 10,000 emails monthly for free, then charges $1 for every 1,000 after that.",
  },
  {
    q: "What does email marketing cost besides the tool?",
    a: "The work. Someone has to write the emails, build the automatic ones and keep your list clean. That's either your own hours, a freelancer's hourly rate, or a flat monthly fee for a service.",
  },
  {
    q: "Is it cheaper to hire someone in-house to run email?",
    a: "Almost never for email alone. A marketing generalist who'd also handle email has a median wage of $78,760 a year, and benefits push it higher. That's far more than a platform plus a service to run it.",
  },
  {
    q: "Is email marketing worth the cost?",
    a: "For most small businesses, yes. It's the cheapest channel to reach people who already know you, and the automatic emails keep selling with no extra spend once they're built.",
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
          <Eyebrow>PRICING / EMAIL</Eyebrow>
          <h1 className="font-display text-[32px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] text-white mt-4 mb-4">
            How much does email marketing cost each month?
          </h1>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              December 15, 2026
            </span>
            <span className="text-white/15">&middot;</span>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              7 min read
            </span>
          </div>
        </div>

        <div className="prose-blog">
          <p>
            How much does email marketing cost? For most owners it&apos;s two
            bills, not one. You pay for the tool that sends the email, which
            starts around $19 a month<Cite n={1} />{" "}on a short list, and you
            cover whoever runs it: you, a freelancer, or a service you hand it
            off to.
          </p>
          <p>
            The software is the cheap part. The real question is who writes and
            sends the emails, because that&apos;s where the price swings from
            almost nothing to a full salary. Below, I break down what each
            piece costs, show the published prices behind it, and give you a
            quick way to add up your own number before you spend a dollar.
          </p>

          <div className="blog-tldr">
            <div className="callout-label">TL;DR</div>
            <ul>
              <li>
                The platform starts near $19 a month<Cite n={1} />{" "}and
                climbs as your list grows.
              </li>
              <li>
                Some tools cost nothing to start. Klaviyo is free to 250
                contacts, then charges $20 a month<Cite n={2} />.
              </li>
              <li>
                A hands-off plan is one set fee on top of the software. Hiring
                in-house runs $78,760 a year<Cite n={4} />{" "}before you even
                add benefits.
              </li>
              <li>
                Add the tool, the work and any setup fee to get your real
                monthly cost.
              </li>
            </ul>
          </div>

          <CompareTable
            title="What email marketing costs at a glance"
            columns={["Who runs your email", "What it costs", "Best when"]}
            rows={[
              ["You, with a tool", "From $19 a month, software only", "You have time and like writing"],
              ["A freelancer", "An hourly rate on top of the tool", "You want one person and can manage them"],
              ["A managed plan", "One flat fee a month, tool often extra", "You want it handled without hiring"],
              ["An in-house hire", "$78,760 a year, salary only", "Email is a main way you sell"],
            ]}
            source={[1, 4]}
          />

          <h2 id="the-tool">The tool is your first bill</h2>
          <p>
            Every email platform charges by the size of your list. The more
            people you email, the more you pay. Most start cheap.
            GetResponse&apos;s plans are bracketed by list size, starting at $19
            a month<Cite n={1} />{" "}to reach up to 1,000 subscribers.
          </p>
          <p>
            A few cost nothing until your list gets real. Klaviyo stays free up
            to 250 contacts and 500 emails each month, then its paid email plan
            is $20 a month<Cite n={2} />. Shopify lets a store send up to 10,000
            emails for free, then charges $1 for every 1,000 extra<Cite n={3} />,
            handy if you already sell there.
          </p>

          <CompareTable
            title="What the tool costs by list size"
            columns={["Tool", "What it costs", "Good for"]}
            rows={[
              ["GetResponse", "$19 a month, up to 1,000 subscribers", "A small list you email often"],
              ["Klaviyo", "Free to 250 contacts, then $20 a month", "Online stores starting out"],
              ["Shopify email", "10,000 emails free, then $1 per 1,000", "Stores already on Shopify"],
            ]}
            source={[1, 2, 3]}
          />

          <p>
            So the tool itself is rarely the expensive part. For a small list
            it&apos;s a line item you&apos;ll barely notice on the card. Then
            the real cost shows up, and it has nothing to do with the software.
          </p>

          <div className="blog-callout">
            <div className="callout-label">Key insight</div>
            <p>
              Email is the one channel you own. Your list goes with you if a
              platform changes the rules. Ads and social media don&apos;t work
              that way, which is why email keeps paying long after you build it.
            </p>
          </div>

          <hr className="blog-divider" />

          <h2 id="the-work">The work is your second bill</h2>
          <p>
            The work is where the price really moves. Someone has to write the
            emails, build the automatic ones, design them and keep your list
            clean so messages land in inboxes instead of spam folders.
            You&apos;ve got three ways to cover that.
          </p>
          <ul>
            <li>
              <strong>Do it yourself.</strong>{" "}The tool is the only hard cost.
              But your time is the real bill. If you spend a few hours every
              week writing and sending, that&apos;s time you&apos;re not running
              the business.
            </li>
            <li>
              <strong>Hire a freelancer.</strong>{" "}Most charge by the hour. Say
              a freelancer bills $50 an hour and spends five hours a month on
              your emails. That comes to $250 a month, plus the software.
            </li>
            <li>
              <strong>Pay a service to do it.</strong>{" "}You hand over one flat
              monthly fee and the emails just happen. No hiring, no managing.
              That&apos;s the hands-off option, and I&apos;ll break the price
              down next.
            </li>
          </ul>
          <p>
            Hiring someone in-house is the fourth option, but email alone almost
            never fills a full job. A marketing generalist who&apos;d also run
            your email has a median wage of $78,760 a year<Cite n={4} />{" "}
            before benefits. Most small businesses don&apos;t need that just for
            email. Weighing social too? The{" "}
            <Link href="/blog/social-media-marketing-cost">
              social media management pricing
            </Link>{" "}
            breakdown runs the same math for posting.
          </p>

          <div className="blog-warning">
            <div className="callout-label">Common mistake</div>
            <p>
              Comparing managed plans on the monthly fee alone. One plan can
              look cheaper, then charge a big setup fee or leave the tool
              subscription on you. I&apos;d add all three before you pick.
            </p>
          </div>

          <hr className="blog-divider" />

          <h2 id="done-for-you-cost">What done-for-you email costs</h2>
          <p>
            This is the part people ask me about most. A hands-off plan folds
            the writing, the automatic emails and the sending into a single
            price. That&apos;s the simplest way to run email without touching
            it, and it&apos;s one of the most common{" "}
            <Link href="/done-for-you-marketing-services">
              done-for-you marketing services
            </Link>{" "}
            most owners buy.
          </p>
          <p>
            My{" "}
            <Link href="/email-marketing-services">
              email marketing service
            </Link>{" "}
            is one flat plan: {money(email.monthly)}{" "}a month, plus a one-time{" "}
            {money(email.setup)}{" "}setup fee. The tool&apos;s own subscription is
            separate, same as it would be if you ran it yourself.
          </p>
          <p>You get:</p>
          <ul>
            {email.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>What setup covers: {email.setupCovers}</p>
          <p>
            Not included: {email.notIncluded}{" "}No tool yet? {email.needs}
          </p>

          <hr className="blog-divider" />

          <h2 id="total">So how much does email marketing cost in total?</h2>
          <p>
            Add it up and most businesses land in a clear range. Software stays
            the small, fixed part. The labor is what moves the number.
            Here&apos;s how I&apos;d run the math, in four quick checks.
          </p>
          <StepFlow
            title="Work out your real monthly cost"
            steps={[
              { title: "Start with the tool", body: "Find your list size and read the plan's price for it. That's your fixed monthly cost." },
              { title: "Decide who does the work", body: "Your own hours, a freelancer's rate, or a flat managed fee. This is the big number." },
              { title: "Add any setup fee", body: "A one-time fee to get your automatic emails built and switched on. Ask for it up front." },
              { title: "Check what's automated", body: "Welcome, follow-up and come-back emails sell while you sleep. Make sure they're in the plan." },
            ]}
          />
          <p>
            Email is usually the cheapest channel to run, which is why it pairs
            well with the rest of your marketing. Torn between email and
            posting? Read{" "}
            <Link href="/blog/email-marketing-vs-social-media">
              email marketing vs social media
            </Link>
            . And to set a budget across everything, start with a{" "}
            <Link href="/blog/small-business-marketing-budget-template">
              small business marketing budget
            </Link>{" "}
            and slot email in. Honestly, I think it&apos;s the best-value line
            on the page.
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
              <Link href="/blog/email-marketing-vs-social-media" className="blog-related-card">
                <div className="related-title">Email marketing vs social media: where your money works harder</div>
                <div className="related-meta">7 min read</div>
              </Link>
              <Link href="/blog/social-media-marketing-cost" className="blog-related-card">
                <div className="related-title">Social media management pricing: what you&apos;ll pay in 2026</div>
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

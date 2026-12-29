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
  title: "What Does a Marketing Agency Do for a Small Business?",
  description:
    "What does a marketing agency do for a small business? The real monthly work, who handles it, what you still do, and when you don't need one.",
  openGraph: {
    title: "What does a marketing agency actually do for a small business?",
    description:
      "What does a marketing agency do for a small business? The real monthly work, who handles it, what you still do, and when you don't need one.",
    url: "https://www.ventiscale.com/blog/what-does-a-marketing-agency-do",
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
    title: "What does a marketing agency actually do for a small business?",
    description:
      "What does a marketing agency do for a small business? The real monthly work, who handles it, what you still do, and when you don't need one.",
    images: ["https://www.ventiscale.com/opengraph-image"],
  },
};

const SLUG = "what-does-a-marketing-agency-do";
const TITLE = "What does a marketing agency do for a small business?";
const DESCRIPTION =
  "What does a marketing agency do for a small business? The real monthly work, who handles it, what you still do, and when you don't need one.";
const PUBLISHED = "2026-12-29";
const DATE = "2026-12-29";
const IMAGE_URL = "https://www.ventiscale.com/opengraph-image";

// Every Venti Scale number on this page comes from lib/pricing.ts.
const seo = SERVICES.find((s) => s.id === "seo")!;
const social = SERVICES.find((s) => s.id === "social")!;
const email = SERVICES.find((s) => s.id === "email")!;
const ads = SERVICES.find((s) => s.id === "ads")!;
const video = SERVICES.find((s) => s.id === "video")!;

const SOURCES: BlogSource[] = [
  { n: 1, label: "LocalIQ, Small Business Marketing Trends Report 2027", href: "https://localiq.com/blog/small-business-marketing-trends-report-2027/" },
  { n: 2, label: "U.S. Bureau of Labor Statistics, Advertising, Promotions, and Marketing Managers", href: "https://www.bls.gov/ooh/management/advertising-promotions-and-marketing-managers.htm" },
];

const FAQ_DATA = [
  {
    q: "What does a marketing agency do for a small business?",
    a: "It runs your ongoing marketing across channels like your website, Google, social media, email and ads, then reports what it brought in. The exact mix depends on your business and your budget.",
  },
  {
    q: "Is it worth paying a marketing agency when I'm small?",
    a: "It can be, when marketing keeps slipping because you're busy running the business. In a recent survey, 62% of small businesses spent only one to ten hours a week on it. Paying someone turns that into steady, weekly work.",
  },
  {
    q: "What does a marketing agency not do?",
    a: "It doesn't run your business or make the calls for you. You still approve the work, answer your own customers and tell the agency when something changes, like a sale or a new product.",
  },
  {
    q: "Do I need an agency or can I do it myself?",
    a: "If you've got the time and you're only on one channel, you can do plenty yourself. Most owners get help once marketing stops happening or they want more than one channel running at once.",
  },
  {
    q: "How much does a marketing agency cost?",
    a: "It depends on how much work you want and who does it. A full-time marketing manager has a median wage of $166,790 a year before benefits, while a freelancer or a flat monthly plan costs a fraction of that.",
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
          <Eyebrow>GUIDE / MARKETING AGENCIES</Eyebrow>
          <h1 className="font-display text-[32px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] text-white mt-4 mb-4">
            What does a marketing agency do for a small business?
          </h1>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              December 29, 2026
            </span>
            <span className="text-white/15">&middot;</span>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/35">
              8 min read
            </span>
          </div>
        </div>

        <div className="prose-blog">
          <p>
            What does a marketing agency do? It plans and runs the marketing you
            don&apos;t have time to do yourself, then shows you what it brought
            in. For a small business that usually means your website, Google,
            social media, email and ads, all handled by people who do this every
            day.
          </p>
          <p>
            That&apos;s the short answer. The longer one matters more, because
            the words &quot;marketing agency&quot; cover everything from a big
            shop with a full floor of staff to one person working from a laptop.
            What they do, who does it, and what&apos;s still on your plate
            changes a lot between them. Here&apos;s the real version.
          </p>

          <div className="blog-tldr">
            <div className="callout-label">TL;DR</div>
            <ul>
              <li>
                An agency runs the ongoing work: content, SEO, social, email and
                ads, plus the reporting that tells you if any of it is working.
              </li>
              <li>
                Most of it is monthly and repeatable. The strategy up front is
                the part that makes the rest worth paying for.
              </li>
              <li>
                You&apos;re not off the hook. You still approve the work, answer
                your own customers and feed the agency what&apos;s happening in
                the business.
              </li>
              <li>
                Plenty of owners don&apos;t use one. Only{" "}
                35%<Cite n={1} />{" "}
                of small businesses in a recent industry survey were working with
                a marketing partner or agency at all.
              </li>
            </ul>
          </div>

          <CompareTable
            title="Who you could hire to do your marketing"
            columns={["Who you hire", "What they handle", "What you still do"]}
            rows={[
              ["A full-time hire", "Everything you train them on, in-house", "Manage them, and cover the gap when they leave"],
              ["A freelancer", "One or two pieces, like posts or ads", "Find them, brief them, handle the rest yourself"],
              ["A marketing agency", "Strategy and several channels under one roof", "Approve the work and answer your customers"],
              ["A done-for-you plan", "A set list of work for a flat monthly price", "Hand over access and photos, then review"],
              ["Doing it yourself", "Whatever you have time for", "All of it, on top of running the place"],
            ]}
          />

          <h2 id="what-it-does-each-month">
            So what does a marketing agency do each month?
          </h2>
          <p>
            Strip away the sales pitch and an agency does the same handful of
            jobs over and over, in the places where your customers already spend
            their time. A recent survey of small businesses shows where that
            attention goes.
          </p>

          <BarChart
            title="Where small businesses put their marketing"
            source={1}
            items={[
              { label: "Social media ads", value: 67 },
              { label: "Unpaid social media", value: 61 },
              { label: "Email marketing", value: 50 },
              { label: "Search ads", value: 49 },
              { label: "SEO", value: 30 },
            ]}
            note="Share of small businesses using each channel, from a recent small business marketing survey."
          />

          <p>
            The work behind those channels breaks down into a few jobs.
          </p>
          <ul>
            <li>
              <strong>Content and SEO.</strong>{" "}Writing the articles and
              fixing the pages so you show up when people search for what you
              sell. It&apos;s slow, steady work that keeps paying long after
              it&apos;s done.
            </li>
            <li>
              <strong>Social media.</strong>{" "}Planning, writing and posting so
              your pages stay active without you touching them. This is the most
              common tactic small businesses run, paid and unpaid.
            </li>
            <li>
              <strong>Email.</strong>{" "}Setting up the automatic emails that
              bring past customers back, and sending the campaigns that go out
              to your list.
            </li>
            <li>
              <strong>Ads.</strong>{" "}Building and watching paid campaigns on
              Google or social, and moving the budget toward whatever is
              actually selling.
            </li>
            <li>
              <strong>Reporting.</strong>{" "}Telling you what ran and what it
              brought in, in numbers you can read, so you&apos;re not guessing.
            </li>
          </ul>
          <p>
            Here&apos;s why owners hand this off. In that same survey, the majority
            of small businesses,{" "}
            62%<Cite n={1} />, spend only one to ten hours a week on marketing.
            Spread that thin across five channels and most of it never gets
            done. An agency&apos;s whole job is to make it get done, every week,
            whether you had a great week or a terrible one.
          </p>

          <StepFlow
            title="What a month with an agency looks like"
            steps={[
              { title: "Plan", body: "Agree what you're pushing this month and why. Good agencies start here, not with the posts." },
              { title: "Make", body: "They write and design the posts, emails, ads and articles for the month." },
              { title: "Publish", body: "It all goes out on schedule across your channels, so nothing stalls when you get busy." },
              { title: "Report", body: "At the end of the month you see what ran and what it brought in, in plain numbers." },
            ]}
          />

          <hr className="blog-divider" />

          <h2 id="who-does-the-work">Who actually does the work</h2>
          <p>
            &quot;The agency&quot; is rarely one person doing everything. On a
            bigger account the work gets split between a strategist, a writer, a
            designer, someone who runs the ads and someone who manages the whole
            thing. That&apos;s part of what you pay for, and part of why prices
            climb. The table up top lays out your real options, from a full
            hire down to doing it yourself.
          </p>
          <p>
            The in-house route is the most expensive by a wide margin.
            Government wage data puts the median pay for a marketing manager at{" "}
            $166,790 a year<Cite n={2} />, and that&apos;s before benefits, software
            and the cost of hiring the wrong person. A small business rarely
            needs a full-timer. It needs the work done, which is why most owners
            look at a freelancer, an agency or a flat monthly plan instead. I
            broke down{" "}
            <Link href="/blog/marketing-agency-vs-in-house">
              the agency versus in-house math
            </Link>{" "}
            if you&apos;re weighing a hire against outside help.
          </p>

          <hr className="blog-divider" />

          <h2 id="what-you-still-do">What you still have to do</h2>
          <p>
            No agency runs your business for you, and any that promises to is
            setting you up to be disappointed. Even with everything handled,
            some of it stays yours.
          </p>
          <ul>
            <li>
              <strong>Approve the work and guard the voice.</strong>{" "}You know
              your business better than anyone they can hire. A quick review
              keeps the work sounding like you.
            </li>
            <li>
              <strong>Answer your customers.</strong>{" "}Replies to comments and
              DMs often sit with you unless you pay for them, so check
              what&apos;s and what isn&apos;t covered before you sign.
            </li>
            <li>
              <strong>Feed them raw material.</strong>{" "}Photos of your work, a
              few phone clips, the odd detail about a job. Good marketing needs
              real input from the real business.
            </li>
            <li>
              <strong>Tell them what&apos;s changing.</strong>{" "}A sale, a new
              product, a busy season. They can only push what they know about.
            </li>
          </ul>

          <hr className="blog-divider" />

          <h2 id="when-you-dont-need-one">When you don&apos;t need a marketing agency</h2>
          <p>
            An agency isn&apos;t always the answer, and I&apos;d rather tell you
            that than sell you something you don&apos;t need. Skip it, at least
            for now,
            when a few things are true.
          </p>
          <ul>
            <li>
              You have time, and you&apos;re really only on one channel. If you
              post to Instagram and that&apos;s it, you can keep doing that
              yourself.
            </li>
            <li>
              Your margins are thin and every dollar has a job already. Fix that
              first, then add marketing on top.
            </li>
            <li>
              You just need one thing built once, like a new email setup. A
              freelancer can do that without a monthly commitment.
            </li>
          </ul>
          <p>
            A flat{" "}
            <Link href="/blog/what-done-for-you-marketing-includes">
              done-for-you plan
            </Link>{" "}
            sits in the middle: more than a freelancer, less than a full agency.
            If you&apos;re close to the line, read{" "}
            <Link href="/blog/when-to-hire-a-marketing-agency">
              when it&apos;s time to hire a marketing agency
            </Link>
            . And before you sign anything, learn the{" "}
            <Link href="/blog/marketing-agency-red-flags">
              red flags to watch for
            </Link>
            .
          </p>

          <hr className="blog-divider" />

          <h2 id="what-this-costs">What this costs with me</h2>
          <p>
            Here&apos;s where I come in, so you know the bias. I&apos;m a one-person
            done-for-you service, which means you get the agency&apos;s work
            without the agency&apos;s overhead. Five services, each a flat
            monthly price: SEO and blog at {money(seo.monthly)} a month, social
            media at {money(social.monthly)}, email at {money(email.monthly)},
            ads management at {money(ads.monthly)} a channel, and video editing
            at {money(video.monthly)}. Setup is a one-time fee on top. Bundle two
            or more and the monthly comes down.
          </p>
          <p>
            That&apos;s the real answer to{" "}
            <Link href="/pricing">what does a marketing agency do</Link>{" "}
            for a small business, just priced in the open with nothing hidden.
            Not sure where to start? A lot of owners begin by sorting out their{" "}
            <Link href="/blog/how-much-does-seo-cost">SEO budget</Link>{" "}
            or their{" "}
            <Link href="/blog/social-media-marketing-cost">social media plan</Link>{" "}
            and build from there.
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

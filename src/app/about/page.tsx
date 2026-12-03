import type { Metadata } from 'next';
import './about.css';
import { Signature } from '@/components/Signature';
import { getPageBreadcrumbSchema } from '@/knowledge/schema';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://themergex.in';

/**
 * Founders shown in "A Note From The Founders".
 * Order matches their position in /about/founders.webp (left, right).
 * signatureSrc: path to a real handwritten signature (transparent PNG/SVG in
 * /public/about). Until one is set, the name is rendered in a script typeface
 * as a visual placeholder.
 */
const FOUNDERS: {
  name: string;
  fullName: string;
  signedAs: string;
  role: string;
  signatureSrc?: string;
}[] = [
  { name: 'Manikandan', fullName: 'Manikandan S', signedAs: 'Manikandan S', role: 'Founder & CEO' },
  { name: 'Sharukesh', fullName: 'Sharukesh Pachaiyappan', signedAs: 'Sharukesh P', role: 'Co-Founder & CINO' },
];

export const metadata: Metadata = {
  title: 'About - The MergeX Company',
  description:
    'MergeX is a software and AI company focused on creating technology that helps businesses operate more effectively in an increasingly digital world.',
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: 'About - The MergeX Company',
    description:
      'MergeX is a software and AI company focused on creating technology that helps businesses operate more effectively in an increasingly digital world.',
    url: `${siteUrl}/about`,
  },
};

/**
 * BreadcrumbList JSON-LD - Home → About.
 * Generated server-side via the schema builder; the About URL derives from
 * the same siteUrl as the canonical so the breadcrumb never drifts.
 */
const breadcrumbJsonLd = getPageBreadcrumbSchema('About', '/about');

const CAPABILITIES = [
  { label: 'SOFTWARE\nDEVELOPMENT' },
  { label: 'ARTIFICIAL\nINTELLIGENCE' },
  { label: 'AI CREATIVE\nPRODUCTION' },
];

/**
 * Client logo list - add new entries here as logos are placed in
 * public/brand logos/.  Each `src` is a root-relative URL.
 */
const CLIENT_LOGOS: { src: string; alt: string }[] = [
  { src: '/brand-logos/mic-and-mac.webp', alt: 'Mic & Mac' },
  { src: '/brand-logos/grapemaster.webp', alt: 'Grape Master' },
  { src: "/brand-logos/dude-mens-wear.webp", alt: "Dude Men's Wear" },
  { src: '/brand-logos/neidhal-logo.webp', alt: 'Neidhal FC' },
  { src: '/brand-logos/motofactory.webp', alt: 'Motor Factory' },
  { src: '/brand-logos/kuthakai.webp', alt: 'Kuthakai' },
  { src: '/brand-logos/cedar-elevators.webp', alt: 'Cedar Elevators' },
  { src: '/brand-logos/grace-and-grow.webp', alt: 'Grace and Grow' },
  { src: '/brand-logos/cinnastra-tech.webp', alt: 'CinnAstra Tech' },
  { src: '/brand-logos/pixel-draft-logo.webp', alt: 'Pixel Draft' },
];

export default function AboutPage() {
  return (
    <>
      {/* BreadcrumbList structured data - injected server-side */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className="about-page">

        {/* Background Gaussian Blur Orbs */}
        <div className="about-blur-bg" aria-hidden="true">
          <div className="about-blur-orb orb-1" />
          <div className="about-blur-orb orb-2" />
          <div className="about-blur-orb orb-3" />
        </div>

        {/* Top label */}
        <p className="about-label">About</p>

        {/* Main editorial grid */}
        <div className="about-grid">

          {/* ── Left column ── */}
          <div className="about-left">

            {/* Big editorial headline */}
            <h1 className="about-headline font-questrial">
              Building Better Digital Experiences Through Technology
            </h1>

            {/* Core capabilities - stacked label list */}
            <div className="about-capabilities">
              {CAPABILITIES.map((cap, i) => (
                <div key={i} className="about-cap-item">
                  {cap.label.split('\n').map((line, j) => (
                    <p key={j} className="about-cap-label">{line}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Closing statement - moved to left column */}
            <p className="about-closing">
              Good Technology Feels Effortless.
            </p>
          </div>

          {/* ── Right column ── */}
          <div className="about-right">
            <p className="about-body-p">
              MergeX is a software and AI company focused on creating technology that helps businesses operate more effectively in an increasingly digital world. Our work combines software engineering, artificial intelligence, and creative production to build digital experiences that are functional, reliable, and designed for long-term value.
            </p>

            <p className="about-body-p">
              We believe good technology is defined by usefulness rather than complexity. Every product, system, or creative asset should solve a real problem, integrate naturally into existing workflows, and remain practical as businesses continue to evolve. This philosophy shapes every decision we make-from architecture and automation to design and execution.
            </p>

            <p className="about-body-p">
              Although we are a focused team, we approach every project with careful attention to quality, clarity, and craftsmanship. Whether building software, implementing AI, or producing AI-powered creative content, our objective remains the same: to create digital solutions that businesses can depend on with confidence.
            </p>
          </div>

        </div>

        {/* ── Trusted by Growing Businesses ── */}
        <section className="wwb-section" aria-labelledby="wwb-heading">
          {/* BG image layer */}
          <div className="wwb-bg" aria-hidden="true" />
          {/* Noise grain overlay */}
          <div className="wwb-noise" aria-hidden="true" />
          {/* Dark gradient scrim */}
          <div className="wwb-scrim" aria-hidden="true" />

          <div className="wwb-inner">

            {/* ── Section header ── */}
            <div className="wwb-header">
              <h2 id="wwb-heading" className="wwb-title font-questrial">
                Trusted by Growing Businesses
              </h2>
              <p className="wwb-desc">
                From AI systems and business software to automation, digital platforms, and custom solutions, we&apos;ve partnered with businesses across multiple industries.
              </p>
            </div>

            {/* ── Stats bar ── */}
            <div className="wwb-stats" aria-label="Portfolio statistics">
              <div className="wwb-stat">
                <span className="wwb-stat-num">40+</span>
                <span className="wwb-stat-lbl">Projects Delivered</span>
              </div>
              <div className="wwb-stat-divider" aria-hidden="true" />
              <div className="wwb-stat">
                <span className="wwb-stat-num">10+</span>
                <span className="wwb-stat-lbl">Industries Served</span>
              </div>
              <div className="wwb-stat-divider wwb-stat-divider--hide-sm" aria-hidden="true" />
              <p className="wwb-stat-tags">
                AI&nbsp;&bull;&nbsp;Automation&nbsp;&bull;&nbsp;Business Software&nbsp;&bull;&nbsp;Digital Platforms
              </p>
            </div>

            {/* ── Logo grid ── */}
            <ul className="wwb-logo-grid" role="list" aria-label="Client logos">
              {CLIENT_LOGOS.map(({ src, alt }) => (
                <li key={src} className="wwb-logo-card" role="listitem">
                  <div className="wwb-logo-card-inner">
                    <img
                      src={src}
                      alt={alt}
                      className="wwb-logo-img"
                      loading="lazy"
                      draggable={false}
                      width={160}
                      height={80}
                    />
                  </div>
                </li>
              ))}

              {/* ── "30+ More Projects" card ── */}
              <li className="wwb-logo-card wwb-logo-card--more" role="listitem" aria-label="30 or more additional projects">
                <div className="wwb-logo-card-inner wwb-more-inner">
                  <span className="wwb-more-num">30+</span>
                  <span className="wwb-more-lbl">More Projects</span>
                </div>
              </li>
            </ul>

          </div>
        </section>

        {/* ── A Note from the Founders ── */}
        <section className="founder-section" aria-labelledby="founder-heading">
          <div className="founder-stack">

            {/* Shared photograph - both founders, equal weight */}
            <figure className="founder-photo-card founder-photo-card--wide">
              <div className="founder-photo-noise" aria-hidden="true" />
              <img
                src="/about/founders.webp"
                alt="Manikandan S, Founder & CEO, and Sharukesh Pachaiyappan, Co-Founder & CINO, the founders of MergeX"
                className="founder-photo-img founder-photo-img--wide"
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              {/* Caption bar - each name sits under its founder (left / right in the photo) */}
              <figcaption className="founder-photo-caption founder-photo-caption--pair">
                {FOUNDERS.map((founder) => (
                  <div key={founder.name} className="founder-caption-item">
                    <p className="founder-caption-name">{founder.fullName}</p>
                    <p className="founder-caption-role">{founder.role}</p>
                  </div>
                ))}
              </figcaption>
            </figure>

            <div className="founder-inner">
              {/* Left - label */}
              <div className="founder-label-col">
                <h2 id="founder-heading" className="founder-eyebrow">A Note From The Founders</h2>
              </div>

              {/* Right - shared note */}
              <div className="founder-content-col">
                <div className="founder-body">
                  <p>
                    Technology is changing faster than ever, yet many businesses still struggle with disconnected systems, inefficient workflows, and digital experiences that no longer meet modern expectations.
                  </p>
                  <p>
                    We started MergeX with a simple belief: technology should solve problems, not create them.
                  </p>
                  <p>
                    We don&apos;t aim to do everything. We focus on a carefully selected set of disciplines &mdash; software, artificial intelligence, and creative production &mdash; and approach every project with curiosity, precision, and long-term thinking.
                  </p>
                  <p>
                    We believe in clarity over complexity, quality over quantity, and meaningful outcomes over short-term trends.
                  </p>
                  <p>
                    MergeX is still at the beginning of its journey, but the standard we want to build with is already clear. Our goal is to create work that remains useful, reliable, and relevant long after it is delivered.
                  </p>
                  <p>
                    Thank you for taking the time to learn about us. We hope to have the opportunity to build something meaningful together.
                  </p>
                </div>

                {/* Two signatures, side by side */}
                <div className="founder-signatures">
                  {FOUNDERS.map((founder, i) => (
                    <div key={founder.name} className="founder-signature">
                      <div className="founder-sig-mark">
                        {founder.signatureSrc ? (
                          <img
                            src={founder.signatureSrc}
                            alt={`Signature of ${founder.fullName}`}
                            className="founder-sig-img"
                            draggable={false}
                          />
                        ) : (
                          /* Placeholder: the founder's name set in a script typeface,
                             not a handwritten signature. Replace by setting signatureSrc. */
                          <div aria-hidden="true">
                            <Signature
                              text={founder.name}
                              color="currentColor"
                              fontSize={44}
                              duration={2}
                              delay={0.3 + i * 0.6}
                              inView={true}
                              once={true}
                              className="founder-sig-svg"
                            />
                          </div>
                        )}
                      </div>
                      <p className="founder-sig-name">{founder.signedAs}</p>
                      <p className="founder-sig-role">{founder.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>
    </>
  );
}

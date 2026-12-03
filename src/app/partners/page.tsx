import type { Metadata } from 'next';
import Link from 'next/link';
import { getPageBreadcrumbSchema } from '@/knowledge/schema';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://themergex.in';

const TITLE = 'Partners - White-Label Engineering for Agencies';
const DESCRIPTION =
    'MergeX is the white-label engineering team behind agencies. Web development, AI workflow automation, and AI creative production, delivered under your brand and under NDA.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
        canonical: `${siteUrl}/partners`,
    },
    openGraph: {
        title: `${TITLE} - MergeX`,
        description: DESCRIPTION,
        url: `${siteUrl}/partners`,
    },
};

const breadcrumbJsonLd = getPageBreadcrumbSchema('Partners', '/partners');

const PARTNER_EMAIL = 'hello@themergex.in';
const PARTNER_MAILTO = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent('Agency partnership')}`;

const SERVICES = [
    {
        title: 'Web Development',
        body: 'Marketing sites, e-commerce, web apps, and client portals. Built from your designs or from scratch, handed over clean and documented.',
        items: ['Next.js and React builds', 'Shopify and e-commerce', 'Custom platforms and dashboards', 'Performance and SEO structure'],
    },
    {
        title: 'AI Workflow Automation',
        body: 'The AI work your clients keep asking about. We scope it, build it, and make it reliable enough to hand over.',
        items: ['n8n and API automations', 'AI chat and voice assistants', 'CRM, lead, and ops workflows', 'LLM integrations (OpenAI, Claude, Gemini)'],
    },
    {
        title: 'AI Creative Production',
        body: 'Brand films, product visuals, and campaign assets produced with AI, without the cost and scheduling of a traditional shoot.',
        items: ['AI commercials and brand films', 'Product visuals and motion', 'Campaign asset sets', 'Edits to your creative direction'],
    },
];

const TERMS = [
    { title: 'Your brand, not ours', body: 'Deliverables, repos, and handover documents carry your name. MergeX does not appear anywhere your client can see.' },
    { title: 'NDA before the brief', body: 'We sign your NDA, or ours, before you share client details.' },
    { title: 'No client contact', body: 'We never contact your client unless you ask us to join a call. The relationship stays yours.' },
    { title: 'You own the work', body: 'Code, files, and IP transfer to you on payment. No lock-in and no licence fees.' },
];

const ENGAGEMENTS = [
    {
        label: 'Start here',
        title: 'Pilot project',
        body: 'One small, fixed-price job, such as a landing page or a single automation, so you can judge our quality and communication before committing to more.',
    },
    {
        label: 'Most common',
        title: 'Per project',
        body: 'You send a brief. We return a written scope, a fixed quote, and a timeline before any work starts.',
    },
    {
        label: 'Ongoing',
        title: 'Monthly capacity',
        body: 'A reserved block of engineering or production time each month for agencies with a steady flow of work.',
    },
];

const PROCESS = [
    { step: '01', title: 'Brief', body: 'Share the requirement, designs, and deadline, under NDA.' },
    { step: '02', title: 'Scope and quote', body: 'A written scope, fixed price, and timeline you can resell with confidence.' },
    { step: '03', title: 'Build', body: 'Regular progress updates in your Slack, email, or project tool.' },
    { step: '04', title: 'Handover', body: 'Clean code or final files, documentation, and support after launch.' },
];

const STACK = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Shopify', 'n8n', 'OpenAI', 'Claude', 'Gemini', 'Vercel'];

const eyebrow = 'text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-tertiary)] block font-questrial';
const sectionHeading = 'text-3xl md:text-5xl font-questrial font-bold tracking-tight text-[var(--text-primary)]';

export default function PartnersPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            <main className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] font-body">
                {/* Hero */}
                <section className="pt-40 pb-20">
                    <div className="container mx-auto max-w-[1200px] px-6 md:px-8">
                        <span className={eyebrow}>For agencies</span>
                        <h1 className="mt-6 text-5xl md:text-7xl lg:text-[5.5vw] font-questrial font-bold leading-[1.05] tracking-tight max-w-5xl">
                            Your white-label engineering team.
                        </h1>
                        <p className="mt-8 text-lg md:text-xl text-[var(--text-secondary)] font-light leading-relaxed max-w-2xl">
                            Say yes to the web, automation, and AI production work your clients ask for, without hiring for it.
                            MergeX builds it under your brand and under NDA, and stays out of sight.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                href="/book"
                                className="inline-flex items-center rounded-full bg-[var(--text-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-85"
                            >
                                Book a partner call
                            </Link>
                            <a
                                href={PARTNER_MAILTO}
                                className="inline-flex items-center rounded-full border border-[var(--border-primary)] px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-black/5"
                            >
                                Email {PARTNER_EMAIL}
                            </a>
                        </div>
                    </div>
                </section>

                {/* Services */}
                <section className="py-20 border-t border-[var(--border-primary)]/40">
                    <div className="container mx-auto max-w-[1200px] px-6 md:px-8">
                        <span className={eyebrow}>What we deliver</span>
                        <h2 className={`mt-4 ${sectionHeading}`}>Three disciplines you can resell.</h2>
                        <div className="mt-12 grid gap-6 md:grid-cols-3">
                            {SERVICES.map((service) => (
                                <div key={service.title} className="rounded-2xl border border-[var(--border-primary)]/60 bg-[var(--bg-secondary)] p-8">
                                    <h3 className="text-xl font-questrial font-semibold">{service.title}</h3>
                                    <p className="mt-3 text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">{service.body}</p>
                                    <ul className="mt-6 space-y-2 text-sm text-[var(--text-secondary)]">
                                        {service.items.map((item) => (
                                            <li key={item} className="flex gap-2">
                                                <span aria-hidden="true" className="text-[var(--text-tertiary)]">-</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* White-label terms */}
                <section className="py-20 border-t border-[var(--border-primary)]/40">
                    <div className="container mx-auto max-w-[1200px] px-6 md:px-8">
                        <span className={eyebrow}>How white-label works</span>
                        <h2 className={`mt-4 ${sectionHeading}`}>Invisible by design.</h2>
                        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
                            {TERMS.map((term) => (
                                <div key={term.title} className="border-t border-[var(--border-primary)]/60 pt-6">
                                    <h3 className="text-lg font-questrial font-semibold">{term.title}</h3>
                                    <p className="mt-2 text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">{term.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Engagement models */}
                <section className="py-20 border-t border-[var(--border-primary)]/40">
                    <div className="container mx-auto max-w-[1200px] px-6 md:px-8">
                        <span className={eyebrow}>Ways to work together</span>
                        <h2 className={`mt-4 ${sectionHeading}`}>Start small. Scale when it works.</h2>
                        <div className="mt-12 grid gap-6 md:grid-cols-3">
                            {ENGAGEMENTS.map((e) => (
                                <div key={e.title} className="rounded-2xl border border-[var(--border-primary)]/60 p-8">
                                    <span className={eyebrow}>{e.label}</span>
                                    <h3 className="mt-3 text-xl font-questrial font-semibold">{e.title}</h3>
                                    <p className="mt-3 text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">{e.body}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-8 text-sm text-[var(--text-tertiary)]">
                            Pricing is quoted per brief, in USD, GBP, AED, or INR, with partner rates that leave room for your margin.
                        </p>
                    </div>
                </section>

                {/* Process */}
                <section className="py-20 border-t border-[var(--border-primary)]/40">
                    <div className="container mx-auto max-w-[1200px] px-6 md:px-8">
                        <span className={eyebrow}>Process</span>
                        <h2 className={`mt-4 ${sectionHeading}`}>From brief to handover.</h2>
                        <ol className="mt-12 grid gap-8 md:grid-cols-4">
                            {PROCESS.map((p) => (
                                <li key={p.step}>
                                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--text-tertiary)]">{p.step}</span>
                                    <h3 className="mt-3 text-lg font-questrial font-semibold">{p.title}</h3>
                                    <p className="mt-2 text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">{p.body}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Stack + team */}
                <section className="py-20 border-t border-[var(--border-primary)]/40">
                    <div className="container mx-auto max-w-[1200px] px-6 md:px-8 grid gap-16 md:grid-cols-2">
                        <div>
                            <span className={eyebrow}>Stack</span>
                            <h2 className="mt-4 text-2xl md:text-3xl font-questrial font-bold tracking-tight">Tools we work in.</h2>
                            <ul className="mt-8 flex flex-wrap gap-2">
                                {STACK.map((tool) => (
                                    <li key={tool} className="rounded-full border border-[var(--border-primary)]/60 px-4 py-1.5 text-sm text-[var(--text-secondary)]">
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <span className={eyebrow}>Who does the work</span>
                            <h2 className="mt-4 text-2xl md:text-3xl font-questrial font-bold tracking-tight">A founder-led team in Chennai.</h2>
                            <p className="mt-6 text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">
                                Your work is led directly by the MergeX founders, not passed down a chain. We are based in India (IST),
                                with working hours that overlap UK and UAE business days and US mornings.
                            </p>
                            <Link href="/#works" className="mt-6 inline-block text-sm font-semibold underline underline-offset-4 hover:opacity-70">
                                See selected work
                            </Link>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 border-t border-[var(--border-primary)]/40">
                    <div className="container mx-auto max-w-[1200px] px-6 md:px-8 text-center">
                        <h2 className={sectionHeading}>Have a brief you can&apos;t staff?</h2>
                        <p className="mt-6 text-lg text-[var(--text-secondary)] font-light max-w-xl mx-auto">
                            Send it over. You&apos;ll get a scope and a fixed quote before any commitment.
                        </p>
                        <div className="mt-10 flex flex-wrap justify-center gap-4">
                            <Link
                                href="/book"
                                className="inline-flex items-center rounded-full bg-[var(--text-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-85"
                            >
                                Book a partner call
                            </Link>
                            <a
                                href={PARTNER_MAILTO}
                                className="inline-flex items-center rounded-full border border-[var(--border-primary)] px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-black/5"
                            >
                                Send a brief by email
                            </a>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

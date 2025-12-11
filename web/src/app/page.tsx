import Link from "next/link";
import {
  ArrowRightIcon,
  ChartBarIcon,
  CloudArrowUpIcon,
  GlobeAltIcon,
  LightBulbIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

const navigation = [
  { name: "Solutions", href: "#solutions" },
  { name: "Industries", href: "#industries" },
  { name: "Case Studies", href: "#case-studies" },
  { name: "Insights", href: "#insights" },
  { name: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Intelligent Platforms",
    description:
      "Composable enterprise systems powered by AI agents, microservices, and zero-trust architecture.",
    icon: GlobeAltIcon,
  },
  {
    title: "AI Transformation",
    description:
      "Predictive analytics, generative AI copilots, and automation programs aligned to measurable ROI.",
    icon: LightBulbIcon,
  },
  {
    title: "Cloud Native Delivery",
    description:
      "Resilient multi-cloud infrastructure with observability, FinOps governance, and global scaling.",
    icon: CloudArrowUpIcon,
  },
  {
    title: "Cyber Resilience",
    description:
      "Adaptive security, continuous threat modeling, and compliance automation for regulated industries.",
    icon: ShieldCheckIcon,
  },
];

const metrics = [
  { stat: "42+", label: "Countries Launched" },
  { stat: "3.2B", label: "Monthly Active Users" },
  { stat: "99.99%", label: "Platform Availability" },
  { stat: "68%", label: "Faster Time-To-Market" },
];

const industries = [
  {
    name: "Financial Services",
    headline: "Regulated innovation with AI compliance copilots.",
    description:
      "Accelerate open banking, embedded finance, and digital assets with hardened security patterns.",
    outcomes: [
      "Real-time risk intelligence",
      "Composable banking APIs",
      "Hyper-personalized experiences",
    ],
  },
  {
    name: "Energy & Sustainability",
    headline: "Operational intelligence for critical infrastructure.",
    description:
      "Unlock predictive maintenance, demand forecasting, and carbon intelligence across global fleets.",
    outcomes: [
      "Net-zero orchestration",
      "Digital twin command centers",
      "Edge-to-cloud integrations",
    ],
  },
  {
    name: "Public Sector & Smart Cities",
    headline: "Citizen-centric platforms that scale securely.",
    description:
      "Transform mobility, healthcare, and education journeys with inclusive digital services.",
    outcomes: [
      "Unified city operating systems",
      "Secure data exchange hubs",
      "AI policy frameworks",
    ],
  },
];

const caseStudies = [
  {
    industry: "Financial Services",
    title: "Global Payments Reimagined",
    summary:
      "Redesigned a cross-border banking platform with AI-powered compliance and open-banking APIs.",
    impact: ["7x fraud detection", "24 markets live", "€1.1B revenue uplift"],
  },
  {
    industry: "Smart Cities",
    title: "Urban Mobility OS",
    summary:
      "Delivered a unified mobility orchestration layer, integrating transport, energy, and citizen services.",
    impact: ["92% satisfaction", "Real-time digital twin", "Net-zero alignment"],
  },
  {
    industry: "Healthcare",
    title: "AI Clinical Intelligence",
    summary:
      "Built privacy-preserving AI models to accelerate diagnostics while maintaining HIPAA and GDPR compliance.",
    impact: ["43% faster triage", "85% accuracy", "Validated across 5 regions"],
  },
];

const testimonials = [
  {
    quote:
      "Aurora Tech Global helped us architect a scalable, AI-native platform that now powers operations across five continents. Their delivery velocity is unmatched.",
    name: "Layla Al-Harbi",
    title: "Chief Product Officer, Horizon Fintech",
  },
  {
    quote:
      "The team translated a complex vision into a resilient digital ecosystem. From ideation to launch, their craftsmanship and strategic insight were world-class.",
    name: "David Turner",
    title: "CEO, MetroPulse Mobility",
  },
];

const insights = [
  {
    title: "2025 Digital Fluency Outlook",
    description:
      "Executive blueprint for embedding AI copilots across product, engineering, and customer touchpoints.",
  },
  {
    title: "Zero-Trust Cloud at Global Scale",
    description:
      "A practical guide for CTOs shipping secure experiences across hybrid, multi-cloud environments.",
  },
  {
    title: "From Data Lakes to Decision Engines",
    description:
      "How to activate enterprise knowledge graphs and deliver real-time intelligence to every workflow.",
  },
];

const partners = [
  "AWS Premier Tier",
  "Microsoft Intelligent Cloud",
  "Google Cloud",
  "Snowflake Elite",
  "Palantir Foundry",
  "NVIDIA Inception",
];

export default function Home() {
  return (
    <div className="page-shell">
      <header className="relative">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/25 via-indigo-500/20 to-transparent blur-3xl"></div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-20 pt-10">
          <nav className="flex items-center justify-between rounded-full border border-slate-700/60 bg-slate-900/60 px-6 py-4 backdrop-blur">
            <div className="flex items-center gap-2">
              <span className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500"></span>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Aurora Tech Global
                </p>
                <p className="text-xs text-slate-500">
                  Intelligent Digital Transformation
                </p>
              </div>
            </div>
            <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="transition hover:text-sky-300"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              حجز استشارة
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[3fr,2fr] lg:items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 rounded-full border border-slate-700/60 bg-slate-900/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                Future-Proof Experiences
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl font-semibold leading-tight text-slate-50 md:text-6xl">
                  Engineering intelligent products that scale from
                  <span className="block bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                    Riyadh to Silicon Valley.
                  </span>
                </h1>
                <p className="text-lg text-slate-300 md:text-xl">
                  نبتكر منصات رقمية ذكية، تعتمد على الذكاء الاصطناعي والسحابة، لنمو
                  الشركات الطموحة حول العالم. From strategy to launch, we unite
                  Arabic craftsmanship with global engineering excellence.
                </p>
              </div>
              <div className="flex flex-wrap gap-6">
                <Link
                  href="#case-studies"
                  className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Explore case studies
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/60"
                >
                  Meet our strategists
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-4">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4 text-center shadow-lg shadow-slate-900/40"
                  >
                    <p className="text-2xl font-semibold text-white">
                      {metric.stat}
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass relative overflow-hidden rounded-3xl p-8">
                <div className="pointer-events-none absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-sky-500/20 blur-3xl"></div>
                <div className="pointer-events-none absolute -top-20 -left-12 h-56 w-56 rounded-full bg-indigo-500/30 blur-3xl"></div>
                <h2 className="text-sm uppercase text-slate-300">
                  Global Delivery Framework
                </h2>
                <p className="mt-4 text-3xl font-semibold text-white">
                  Strategy studios in Riyadh, London, and San Francisco. Cloud
                  execution hubs on every continent.
                </p>
                <div className="mt-8 grid gap-6 text-sm text-slate-300">
                  <div className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-3">
                    <span>Follow the sun delivery</span>
                    <span className="text-slate-400">24/7</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-3">
                    <span>Design Systems & Research Labs</span>
                    <span className="text-slate-400">4 Labs</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-3">
                    <span>Strategic technology alliances</span>
                    <span className="text-slate-400">30+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32">
        <section id="solutions" className="space-y-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-title text-xs font-semibold uppercase tracking-[0.4em] text-sky-400">
                Solutions
              </p>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold text-white md:text-4xl">
                Modular capabilities engineered for mission-critical impact.
              </h2>
            </div>
            <p className="max-w-xl text-slate-300">
              Unified strategy, design, and engineering teams unlock durable product velocity.
              Each engagement blends AI, cloud-native, and human-centered craft to launch faster
              and operate smarter.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group flex flex-col gap-6 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-8 transition hover:-translate-y-1 hover:border-sky-500/40 hover:bg-slate-900/80"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
                    Explore playbooks
                    <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="industries"
          className="grid gap-10 rounded-[2.5rem] border border-slate-800/70 bg-slate-900/60 p-10 lg:grid-cols-[1.15fr_1fr]"
        >
          <div className="space-y-6">
            <p className="section-title text-xs font-semibold uppercase tracking-[0.4em] text-emerald-400">
              Industries
            </p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Sector-specialist squads with deep regulatory and cultural fluency.
            </h2>
            <p className="text-slate-300">
              We embed bilingual strategists and domain architects within your teams, ensuring
              rapid adoption across regions while honoring local nuance and regulation.
            </p>
            <div className="flex flex-wrap gap-4">
              {partners.slice(0, 3).map((partner) => (
                <span
                  key={partner}
                  className="rounded-full border border-slate-700/70 px-4 py-2 text-xs font-medium text-slate-300"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-6">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="rounded-3xl border border-slate-800/70 bg-slate-950/60 p-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white">
                    {industry.name}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                    {industry.headline}
                  </span>
                </div>
                <p className="mt-4 text-sm text-slate-300">{industry.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  {industry.outcomes.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <ChartBarIcon className="h-4 w-4 text-sky-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="case-studies" className="space-y-12">
          <div className="flex flex-col gap-4">
            <p className="section-title text-xs font-semibold uppercase tracking-[0.4em] text-indigo-400">
              Case Studies
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold text-white md:text-4xl">
              Proven transformation programs delivering measurable outcomes.
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                key={study.title}
                className="flex flex-col gap-6 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-8 shadow-lg shadow-slate-950/40"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                  {study.industry}
                </span>
                <h3 className="text-2xl font-semibold text-white">{study.title}</h3>
                <p className="text-sm text-slate-300">{study.summary}</p>
                <div className="space-y-2 text-sm text-slate-200">
                  {study.impact.map((point) => (
                    <div
                      key={point}
                      className="flex items-center justify-between rounded-2xl border border-slate-800/60 bg-slate-950/50 px-4 py-2"
                    >
                      <span>{point}</span>
                      <ArrowRightIcon className="h-4 w-4 text-sky-300" />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-[2.5rem] border border-slate-800/70 bg-slate-900/60 p-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4">
            <p className="section-title text-xs font-semibold uppercase tracking-[0.4em] text-rose-400">
              Testimonials
            </p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Trusted by visionary leaders building the future.
            </h2>
            <p className="text-slate-300">
              Our partnership model blends executive strategy, deep engineering, and relentless
              delivery discipline. Clients stay with us across product lifecycles.
            </p>
          </div>
          <div className="grid gap-6">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="rounded-3xl border border-slate-800/70 bg-slate-950/60 p-6 text-slate-200"
              >
                <p className="text-sm leading-relaxed text-slate-100">
                  “{testimonial.quote}”
                </p>
                <footer className="mt-4 space-y-1 text-sm">
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-slate-400">{testimonial.title}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="insights" className="space-y-12">
          <div className="flex flex-col gap-4">
            <p className="section-title text-xs font-semibold uppercase tracking-[0.4em] text-sky-400">
              Insights
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold text-white md:text-4xl">
              Navigate what’s next with our executive intelligence reports.
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {insights.map((insight) => (
              <div
                key={insight.title}
                className="group flex h-full flex-col justify-between rounded-3xl border border-slate-800/70 bg-slate-900/60 p-8 transition hover:border-sky-400/50"
              >
                <div className="space-y-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-300">
                    <ChartBarIcon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{insight.title}</h3>
                  <p className="text-sm text-slate-300">{insight.description}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-300">
                  Download report
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-10 rounded-[2.5rem] border border-slate-800/70 bg-slate-900/60 p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="section-title text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                Strategic Alliances
              </p>
              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                Partnering with the world’s leading technology ecosystems.
              </h2>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 px-5 py-3 text-sm font-semibold text-sky-200 transition hover:border-sky-300/80 hover:text-white"
            >
              Request alliance briefing
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <div
                key={partner}
                className="flex h-28 items-center justify-center rounded-3xl border border-slate-800/70 bg-slate-950/60 text-center text-sm font-semibold text-slate-200"
              >
                {partner}
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="grid gap-12 rounded-[2.5rem] border border-slate-800/70 bg-slate-900/60 p-10 lg:grid-cols-[1.1fr_1fr]"
        >
          <div className="space-y-6">
            <p className="section-title text-xs font-semibold uppercase tracking-[0.4em] text-emerald-400">
              Contact
            </p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Schedule a strategy immersion with our executive team.
            </h2>
            <p className="text-slate-300">
              Tell us about your transformation vision and we’ll assemble a bespoke squad within
              72 hours. All engagements include discovery workshops, opportunity maps, and ROI
              modeling.
            </p>
            <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-sm text-emerald-200">
              <p className="font-semibold text-emerald-100">Global HQ — Riyadh</p>
              <p>KAFD Innovation Tower, Level 42 • +966 11 000 4321</p>
              <p className="mt-2 text-emerald-300">
                Satellite studios: Dubai • London • San Francisco • Singapore
              </p>
            </div>
          </div>
          <form className="grid gap-4">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Sara Al-Mutairi"
                className="rounded-2xl border border-slate-800/70 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Work email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@enterprise.com"
                className="rounded-2xl border border-slate-800/70 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="region" className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Region of focus
              </label>
              <input
                id="region"
                name="region"
                type="text"
                placeholder="MENA, Europe, North America..."
                className="rounded-2xl border border-slate-800/70 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                Transformation goals
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Share outcomes you need to unlock..."
                className="rounded-2xl border border-slate-800/70 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Launch discovery
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <p className="text-xs text-slate-500">
              We respond within one business day. NDA execution available on request.
            </p>
          </form>
        </section>
      </main>

      <footer className="border-t border-slate-800/70 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              Aurora Tech Global
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Designing intelligent futures across continents.
            </p>
          </div>
          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} Aurora Tech Global. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

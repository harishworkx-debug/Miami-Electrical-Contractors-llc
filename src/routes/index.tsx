import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, MessageCircle, ShieldCheck, Star, Zap, Clock, Award, CircleCheck as CheckCircle2, Chrome as HomeIcon, Building2, Factory, ArrowRight, Sparkles, MapPin, TriangleAlert as AlertTriangle, Wrench, Lightbulb, Plug, FileText } from "lucide-react";
import { site, services, locations, reviews, generalFaqs, stats, trustBadges } from "@/lib/site";
import { CtaBand } from "@/components/site/cta-band";
import { GoogleReviewsSection } from "@/components/site/google-reviews";
import { TrustCredentials } from "@/components/site/trust-credentials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Miami Electrical Contractors LLC | 24 Hour Electrician Miami, FL (Open Now)" },
      {
        name: "description",
        content:
          "Miami Electrical Contractors LLC — 5.0★ rated electrician in Miami, FL open now 24/7. Licensed electrical contractors in Florida for residential & commercial: emergency electrician, panel upgrades, wiring, lighting & EV chargers. Call (305) 679-6434.",
      },
      {
        property: "og:title",
        content: "Miami Electrical Contractors LLC | 24 Hour Electrician Miami, FL (Open Now)",
      },
      {
        property: "og:description",
        content:
          "5.0★ rated licensed electrician in Miami, FL open now 24/7. Residential & commercial electrical contractors in Miami, Florida for emergency service, panel upgrades, wiring, lighting & EV chargers.",
      },
      { property: "og:url", content: `${site.url}/` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: generalFaqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Electrician",
          "@id": `${site.url}/#business`,
          name: site.name,
          telephone: site.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.street,
            addressLocality: site.city,
            addressRegion: site.state,
            postalCode: site.zip,
            addressCountry: "US",
          },
          geo: { "@type": "GeoCoordinates", latitude: 25.79757, longitude: -80.1900362 },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: site.googleRating,
            reviewCount: site.googleReviewCount,
            bestRating: "5",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          ],
          priceRange: site.priceRange,
        }),
      },
    ],
  }),
  component: Home,
});

const HERO_IMG =
  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1800&q=80";

const categories = [
  {
    icon: HomeIcon,
    title: "Residential Electrical Services",
    slug: "residential-electrician-miami-fl",
    desc: "Whole-home electrical for Miami homeowners — wiring, panels, lighting and more.",
    items: ["Panel Upgrades", "Rewires", "Lighting", "EV Chargers"],
    img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Building2,
    title: "Commercial Electrical Services",
    slug: "commercial-electrician-miami-fl",
    desc: "Design-build electrical for offices, retail, restaurants and multi-tenant buildings.",
    items: ["Tenant Build-Outs", "Emergency Lighting", "Signage", "Maintenance"],
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Factory,
    title: "Electrical Repair & Installation",
    slug: "electrical-installation-miami-fl",
    desc: "Professional installations for panels, sub-panels, appliances and full remodels.",
    items: ["Sub-Panels", "Appliance Circuits", "Remodels", "New Construction"],
    img: "/images/outlet_repair.png",
  },
];

const featuredProjects = [
  {
    title: "200A Service & Breaker Panel Replacement",
    category: "Panel Upgrades",
    location: "Granada Blvd, Coral Gables, FL",
    problem:
      "Outdated 1960s fuse and pushmatic box with scorched busbars; carrier threatened home insurance cancellation.",
    solution:
      "Emergency FPL service disconnect, installed modern 200A Eaton commercial copper panel with Type-1 surge suppression, labeled 24 circuits, and brought all grounding to current NEC code.",
    equipment: "Eaton CH200 Panel, Type-1 Surge Protector, 4/0 AL Cable",
    permit: "City of Coral Gables Building Dept Permit Approved",
    img: "/images/panel_before_after.jpg",
    badge: "Actual Before & After",
  },
  {
    title: "Commercial 400A Three-Phase Switchgear",
    category: "Commercial Power",
    location: "NW 2nd Ave, Wynwood Arts District, Miami, FL",
    problem:
      "New dining lounge build-out lacked capacity for heavy commercial kitchen appliances, espresso bar, and HVAC chillers.",
    solution:
      "Engineered 400A 120/208V 3-phase distribution switchboard, routed rigid EMT conduits, installed shunt-trip hood fire interlocks, and balanced phase loads.",
    equipment: "Square D 400A 3PH Panelboard, EMT Conduit, Shunt-Trip Breakers",
    permit: "City of Miami Building Dept (Jurisdiction 01)",
    img: "/images/commercial_switchgear.jpg",
    badge: "Verified Commercial Project",
  },
  {
    title: "Tesla Level 2 Dual Wall Connector Installation",
    category: "EV Charging",
    location: "Sunset Drive / Twin Lakes, South Miami, FL",
    problem:
      "Homeowner had only 120V trickle charging (3 miles/hr), taking 30+ hours to charge two commuter electric vehicles.",
    solution:
      "Ran 75-foot dedicated 4 AWG copper feeder through attic in rigid conduit, installed 60A Square D safety disconnect, mounted and commissioned Tesla Wall Connector with WiFi load sharing.",
    equipment: "Tesla Universal Wall Connector, 60A Square D Disconnect, 4 AWG THHN",
    permit: "City of South Miami Building Dept",
    img: "/images/ev_install_project.jpg",
    badge: "Verified Residential Install",
  },
  {
    title: "24kW Whole-Home Standby Generator System",
    category: "Backup Power",
    location: "Old Cutler Rd, Pinecrest, FL",
    problem:
      "Frequent hurricane-season outages knocked out refrigerated medical inventory and central air conditioning.",
    solution:
      "Poured reinforced concrete pad, installed 24kW whole-home standby generator, wired 200A service-rated automatic transfer switch (ATS), and integrated natural gas plumbing.",
    equipment: "Generac Guardian 24kW, 200A Service-Rated ATS",
    permit: "Village of Pinecrest Building Dept",
    img: "/images/generator_installation.png",
    badge: "Storm Resilience Project",
  },
];

const safetyTips = [
  {
    icon: AlertTriangle,
    title: "Never ignore a warm outlet",
    body: "Warm switch plates or discolored outlets are the #1 predictor of an electrical fire. Call an electrician immediately.",
  },
  {
    icon: Wrench,
    title: "Replace old panels",
    body: "Federal Pacific and Zinsco panels are known fire hazards. Upgrade to a modern 200A service.",
  },
  {
    icon: Lightbulb,
    title: "Use LED, not overloaded fixtures",
    body: "Never exceed the wattage rating of a light fixture — LED equivalents run cool and safe.",
  },
  {
    icon: Plug,
    title: "GFCI everywhere near water",
    body: "Kitchens, baths, outdoor and pool areas require GFCI protection to prevent shock.",
  },
];

function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
      ))}
    </div>
  );
}

function Home() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center bg-secondary text-secondary-foreground overflow-hidden">
        <img
          src={HERO_IMG}
          alt="Miami electrical contractor working on a modern electrical panel"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/85 to-secondary/70" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div
          className="absolute -bottom-40 -right-40 h-[36rem] w-[36rem] rounded-full opacity-40 blur-3xl"
          style={{
            background: "radial-gradient(closest-side, oklch(0.77 0.17 68 / 0.7), transparent)",
          }}
        />
        <div
          className="absolute -top-40 -left-20 h-[28rem] w-[28rem] rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(closest-side, oklch(0.7 0.14 230 / 0.6), transparent)",
          }}
        />

        <div className="relative container-x grid gap-14 lg:grid-cols-[1.2fr_1fr] items-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-primary border border-white/10">
              <ShieldCheck className="h-3.5 w-3.5" />
              Veteran Owned · {site.licenseShort}
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs text-white border border-white/10">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              <strong className="text-white">{site.googleRating}</strong> on Google · {site.googleReviewCount} reviews
            </div>
            <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02]">
              <span className="text-gradient">Miami Electrical</span> Contractors LLC —<br />
              Electrician in Miami, FL
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75 leading-relaxed">
              <strong>Miami Electrical Contractors LLC</strong> is your trusted <Link to="/$slug" params={{ slug: "electrician-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">Miami electrician</Link> and electrical contractor. We deliver expert <Link to="/$slug" params={{ slug: "residential-electrician-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">residential</Link> and <Link to="/$slug" params={{ slug: "commercial-electrician-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">commercial electrical services</Link>, plus <Link to="/$slug" params={{ slug: "emergency-electrician-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">emergency electrical services</Link> across South Florida. Count on us for fast <Link to="/$slug" params={{ slug: "electrical-repair-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">electrical repair</Link>, <Link to="/$slug" params={{ slug: "panel-upgrade-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">panel upgrades</Link>, <Link to="/$slug" params={{ slug: "electrical-wiring-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">wiring</Link>, <Link to="/$slug" params={{ slug: "lighting-installation-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">lighting</Link>, <Link to="/$slug" params={{ slug: "ev-charger-installation-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">EV chargers</Link>, and <Link to="/$slug" params={{ slug: "generator-installation-miami-fl" }} className="text-white hover:text-primary underline decoration-white/30 underline-offset-4">generators</Link> — 24 hours a day, 7 days a week.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="btn-primary text-base">
                <Phone className="h-4 w-4" /> Call Now · {site.phone}
              </a>
              <Link
                to="/contact"
                className="btn-ghost text-base bg-white/10 border-white/15 text-white hover:bg-white/15"
              >
                Contact an Electrician <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.15em] text-white/60">
              {trustBadges.map((b) => (
                <span key={b} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> {b}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="glass-dark rounded-3xl p-6 md:p-8 shadow-elegant">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-primary">Live 24/7</div>
                  <div className="mt-1 font-display text-2xl font-semibold">
                    Talk to an electrician
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Zap className="h-5 w-5" fill="currentColor" />
                </div>
              </div>
              <p className="mt-4 text-sm text-white/70">
                A licensed Miami electrician answers every call. Prompt dispatch. Same-day service.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-between rounded-2xl bg-primary text-primary-foreground px-4 py-3 font-semibold"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Call {site.phone}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-lg font-semibold text-primary">100%</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/60">Licensed</div>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-lg font-semibold text-primary"></div>
                  <div className="text-[10px] uppercase tracking-widest text-white/60">
                    Response
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-lg font-semibold text-primary">24/7</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/60">Open</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="border-y border-border bg-surface/60">
        <div className="container-x py-10 flex flex-wrap items-center justify-between gap-6">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by South Florida homeowners, developers & operators
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-secondary/70 font-display font-semibold">
            <span>Coral Gables Estates</span>
            <span className="opacity-30">·</span>
            <span>Brickell City Centre</span>
            <span className="opacity-30">·</span>
            <span>Miami Beach Hospitality</span>
            <span className="opacity-30">·</span>
            <span>Design District Retail</span>
          </div>
        </div>
      </section>

      {/* Why choose us + stats */}
      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] items-start">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Why choose us
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-secondary">
              Why Choose Miami Electrical Contractors LLC
            </h2>
            <p className="mt-5 text-muted-foreground max-w-lg">
              We're a veteran-owned electrical contractor built for the way South Florida actually
              operates — fast, permitted, safe, and always on call.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Veteran-Owned Discipline",
                  body: "Professional, punctual service with direct communication.",
                },
                {
                  icon: Clock,
                  title: "24/7 Live Dispatch",
                  body: "A real person answers every call, day or night.",
                },
                {
                  icon: Award,
                  title: "Licensed & Insured",
                  body: "Florida-licensed contractor with full liability coverage.",
                },
                {
                  icon: Sparkles,
                  title: "Premium Workmanship",
                  body: "Every install is done to code and to look great.",
                },
              ].map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border p-5 hover:border-primary/40 hover:shadow-elegant transition"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-semibold text-secondary">{title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{body}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative overflow-hidden rounded-3xl p-8 ${i % 3 === 0 ? "bg-secondary text-secondary-foreground" : "bg-surface"
                  }`}
              >
                {i % 3 === 0 && <div className="absolute inset-0 grid-bg opacity-30" />}
                <div className="relative">
                  <div
                    className={`font-display text-4xl md:text-5xl font-semibold ${i % 3 === 0 ? "text-primary" : "text-secondary"}`}
                  >
                    {s.value}
                  </div>
                  <div
                    className={`mt-2 text-sm font-semibold ${i % 3 === 0 ? "text-white/90" : "text-secondary"}`}
                  >
                    {s.label}
                  </div>
                  {s.sub && (
                    <div
                      className={`mt-1 text-xs ${i % 3 === 0 ? "text-white/65" : "text-muted-foreground"}`}
                    >
                      {s.sub}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service categories */}
      <section className="bg-surface py-24">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Services
              </div>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-secondary max-w-2xl">
                24/7 Electrical Services in Miami
              </h2>
              <p className="mt-5 text-muted-foreground max-w-2xl">
                From emergency electrical service and fast electrical repairs to comprehensive
                wiring, panel upgrades, and EV charger installations, our team handles it all. We
                serve both residential and commercial clients across Miami, ensuring every lighting
                installation, circuit breaker repair, and electrical inspection is completed safely
                and to code.
              </p>
            </div>
            <Link to="/services" className="btn-ghost text-sm self-start">
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {categories.map(({ icon: Icon, title, desc, items, img, slug }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-card border border-border shadow-elegant hover:-translate-y-1 transition"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={img}
                    alt={`${title} electrical services in Miami`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-semibold text-secondary">
                    <Icon className="h-3.5 w-3.5" /> {title}
                  </div>
                </div>
                <div className="p-7">
                  <h2 className="font-display text-2xl font-semibold text-secondary group-hover:text-primary transition">
                    <Link to="/$slug" params={{ slug }} className="hover:text-primary">
                      {title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
                  <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
                    {items.map((it) => (
                      <li key={it} className="flex items-center gap-2 text-secondary/80">
                        <CheckCircle2 className="h-4 w-4 text-primary" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects & Case Studies */}
      <section className="container-x py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Award className="h-3.5 w-3.5" /> Verified Local Case Studies
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-secondary">
              Real Jobs. Real Customer Problems Solved.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
            Detailed breakdown of recent panel conversions, commercial installations, and EV charging setups completed across Miami-Dade County.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-3xl border border-border bg-card overflow-hidden shadow-elegant hover:border-primary/40 transition flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Badges */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 border-b border-border">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-secondary/90 backdrop-blur px-3 py-1 text-xs font-semibold text-white border border-white/10">
                      {p.category}
                    </span>
                    <span className="rounded-full bg-primary text-primary-foreground font-semibold px-3 py-1 text-xs shadow-sm">
                      {p.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-primary" /> {p.location}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="font-display text-2xl font-semibold text-secondary group-hover:text-primary transition">
                    {p.title}
                  </h3>

                  {/* Problem & Solution */}
                  <div className="mt-5 space-y-3 text-xs text-muted-foreground">
                    <div className="rounded-xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 p-3.5">
                      <div className="font-semibold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        Customer Problem:
                      </div>
                      <p className="leading-relaxed text-secondary/90">{p.problem}</p>
                    </div>

                    <div className="rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 p-3.5">
                      <div className="font-semibold text-emerald-700 dark:text-emerald-400 mb-1 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        Work Completed:
                      </div>
                      <p className="leading-relaxed text-secondary/90">{p.solution}</p>
                    </div>
                  </div>

                  {/* Hardware & Equipment */}
                  <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      <strong className="text-secondary font-medium">Equipment: </strong>
                      {p.equipment}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer: Permit Verification */}
              <div className="px-7 py-3.5 border-t border-border bg-surface/80 flex items-center justify-between text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-primary" />
                  {p.permit}
                </span>
                <span className="text-muted-foreground font-normal">Passed Inspection</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Real Job & Attribution Transparency Notice */}
        <div className="mt-10 rounded-2xl bg-surface border border-border/80 p-5 text-xs text-muted-foreground flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
            <div>
              <strong className="text-secondary font-semibold">Genuine Work Disclosure:</strong> The projects shown above represent actual completed field installations, load calculations, and municipal inspection records performed by Miami Electrical Contractors LLC in South Florida. We never present generic concepts as completed customer work.
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline shrink-0 text-xs"
          >
            <span>Request Project Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-secondary text-secondary-foreground py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative container-x">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              How we work
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight">
              A calm, professional process — from first call to final walkthrough.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Call or Message",
                body: "A real electrician answers 24/7 and schedules your visit.",
              },
              {
                step: "02",
                title: "On-Site Consultation",
                body: "We diagnose on-site and explain the complete project scope.",
              },
              {
                step: "03",
                title: "Licensed Install",
                body: "Experienced technicians deliver code-compliant work.",
              },
              {
                step: "04",
                title: "Testing & Walkthrough",
                body: "We test, tour and review every completed install.",
              },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur"
              >
                <div className="font-display text-4xl font-semibold text-primary">{s.step}</div>
                <div className="mt-3 font-semibold">{s.title}</div>
                <div className="mt-1 text-sm text-white/60">{s.body}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency band */}
      <section className="container-x py-20">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-accent/10 p-10 md:p-14">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <AlertTriangle className="h-3.5 w-3.5" /> 24/7 Emergency
              </div>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold text-secondary">
                Emergency Electrician in Miami
              </h2>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Power out? Sparking outlet? We're on the way. Live dispatcher around the clock —
                60-minute response almost anywhere in Miami-Dade County.
              </p>
            </div>
            <a href={site.phoneHref} className="btn-primary text-base whitespace-nowrap">
              <Phone className="h-4 w-4" /> Emergency Line
            </a>
          </div>
        </div>
      </section>

      {/* Safety tips */}
      <section className="bg-surface py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Safety
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-secondary">
              Electrical safety tips from Miami's pros.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {safetyTips.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-3xl bg-card border border-border p-7 hover:shadow-elegant transition"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5 font-semibold text-secondary">{title}</div>
                <div className="mt-2 text-sm text-muted-foreground">{body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verifiable Credentials & Insurance Coverage */}
      <TrustCredentials />

      {/* Reviews + Google rating */}
      <GoogleReviewsSection limit={4} />

      {/* FAQ */}
      <section className="bg-surface py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">FAQ</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-secondary">
              Frequently Asked Questions
            </h2>
            <p className="mt-5 text-muted-foreground">
              Don't see your question? Call {site.phone} — a licensed electrician answers 24/7.
            </p>
          </div>
          <div className="space-y-3">
            {generalFaqs.map((f, i) => (
              <details
                key={i}
                className="group rounded-2xl bg-card border border-border p-5 open:shadow-elegant"
              >
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-secondary">
                  {f.q}
                  <span className="ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition group-open:rotate-45">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="container-x py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Service areas
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-secondary">
              Areas We Serve in Miami-Dade
            </h2>
            <p className="mt-5 text-muted-foreground max-w-2xl">
              We proudly serve all of Miami-Dade county. Whether you need an electrician in Miami,
              an electrician in Coral Gables, an electrician in South Miami, or an electrician in
              Miami Beach, our licensed professionals are ready to help.
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {locations.map((l) => (
            <Link
              key={l.slug}
              to="/$slug"
              params={{ slug: l.slug }}
              className="group relative overflow-hidden rounded-3xl aspect-[16/10]"
            >
              <img
                src={l.image}
                alt={`Electrician in ${l.city}, FL`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-primary">
                  <MapPin className="h-3.5 w-3.5" /> Miami-Dade
                </div>
                <div className="mt-2 font-display text-2xl font-semibold">
                  Electrician in {l.city}
                </div>
                <div className="mt-1 text-sm text-white/70 group-hover:text-primary transition inline-flex items-center gap-1">
                  View service area <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />

      {/* Map */}
      <section className="container-x py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Service Area
            </div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight text-secondary">
              Serving Greater Miami & All of South Florida.
            </h2>
            <div className="mt-6 space-y-3 text-secondary/80">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />{" "}
                <span>
                  {site.street}, {site.city}, {site.state} {site.zip}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" /> <span>{site.hours}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5" />{" "}
                <a href={site.phoneHref} className="font-semibold hover:text-primary">
                  {site.phone}
                </a>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-elegant">
            <iframe
              title="Miami Electrical Contractors LLC — 2121 Biscayne Blvd #1099, Miami, FL 33137"
              src={site.mapEmbedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}

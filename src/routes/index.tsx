import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import heroPanels from "@/assets/hero-panels.jpg";
import fiberRaw from "@/assets/fiber-raw.jpg";
import fiberComposite from "@/assets/fiber-composite.jpg";
import studioInterior from "@/assets/studio-interior.jpg";
import workspaceInterior from "@/assets/workspace-interior.jpg";
import { Reveal } from "@/components/reveal";
import { SectionHeading, StatRow } from "@/components/editorial";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Resha Technologies — Waste fibers, engineered into smarter spaces" },
      {
        name: "description",
        content:
          "Resha transforms textile waste into sustainable acoustic and thermal panels designed for modern interiors. A materials innovation company for architects, businesses and homes.",
      },
      { property: "og:title", content: "Resha Technologies — Waste fibers, engineered" },
      {
        property: "og:description",
        content:
          "Sustainable acoustic and thermal panels engineered from discarded textile fibers.",
      },
    ],
  }),
  component: Home,
});

const testimonials = [
  {
    quote:
      "The acoustic drop in our open studio was immediate — and the panels read as a design feature, not a treatment.",
    name: "Aditi Rao",
    role: "Principal Architect, Studio Kavi",
  },
  {
    quote:
      "We diverted eleven tonnes of factory offcuts into our own campus interiors. That story does a lot of work in a sustainability report.",
    name: "Marcus Hale",
    role: "Head of Facilities, Northline Group",
  },
  {
    quote:
      "Mixing beige and forest tiles across the back wall changed the room. It sounds tighter and looks considered.",
    name: "Rhea Menon",
    role: "Producer, Foglamp Records",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative px-6 pt-32 pb-0 lg:px-10 lg:pt-40">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <p className="eyebrow text-clay">Materials innovation · India</p>
              <h1 className="mt-8 text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.98]">
                Waste fibers.
                <br />
                Engineered into
                <br />
                <em className="italic text-primary">smarter spaces.</em>
              </h1>
              <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Resha transforms textile waste into sustainable acoustic and thermal panels
                designed for modern interiors.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="eyebrow border border-primary bg-primary px-8 py-4 text-primary-foreground transition-colors hover:bg-transparent hover:text-primary"
                >
                  Explore Solutions
                </Link>
                <Link
                  to="/business"
                  className="eyebrow group inline-flex items-center gap-2 border border-foreground/25 px-8 py-4 transition-colors hover:border-primary hover:text-primary"
                >
                  For Businesses
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:pb-2">
              <figure className="relative">
                <img
                  src={heroPanels}
                  alt="Modular Resha acoustic panels in forest green and fiber beige on a sunlit interior wall"
                  width={1600}
                  height={1200}
                  className="h-[52vh] w-full object-cover lg:h-[68vh]"
                />
                <figcaption className="eyebrow mt-4 text-muted-foreground">
                  Resha Panel System 01 · 600 × 600 mm modules
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Marquee statement */}
      <section className="mt-24 border-y border-rule py-8">
        <p className="mx-auto max-w-[1400px] px-6 font-display text-[clamp(1.2rem,2.4vw,2rem)] italic lg:px-10">
          “Transforming discarded fibers into smarter spaces.”
        </p>
      </section>

      {/* Problem / solution */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="The problem"
              title="Two waste streams, one material answer."
              intro="Garment factories discard offcuts and rejected fabric by the tonne — most of it landfilled or burned. Meanwhile buildings get louder, hotter and harder to cool."
            />
            <ul className="mt-10 space-y-6">
              {[
                ["92 Mt", "Textile waste generated globally each year"],
                ["70%", "Of office workers report noise as their top distraction"],
                ["+40%", "Cooling load in poorly insulated urban interiors"],
              ].map(([value, label]) => (
                <li key={label} className="rule-line flex gap-8 pt-6">
                  <span className="w-28 shrink-0 font-display text-3xl text-clay">{value}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="grid gap-6">
            <img
              src={fiberRaw}
              alt="Macro view of shredded recycled textile fibers"
              loading="lazy"
              width={1200}
              height={1200}
              className="aspect-4/3 w-full object-cover"
            />
            <img
              src={fiberComposite}
              alt="Cross-section of an engineered recycled fiber composite board"
              loading="lazy"
              width={1200}
              height={1200}
              className="aspect-4/3 w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Process strip */}
      <section className="bg-primary px-6 py-24 text-primary-foreground lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow text-fiber">The Resha process</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.08]">
            Fiber to façade in four engineered steps.
          </h2>
          <ol className="mt-16 grid gap-px bg-primary-foreground/20 md:grid-cols-4">
            {[
              ["01", "Recovered fiber", "Sorted offcuts and post-consumer textiles by colour and blend."],
              ["02", "Opened & cleaned", "Mechanically opened into a homogeneous, low-energy fiber batt."],
              ["03", "Engineered composite", "Density-tuned, needle-bonded and pressed to spec."],
              ["04", "Finished panel", "Cut, edge-sealed and finished for wall or ceiling systems."],
            ].map(([n, title, body], i) => (
              <Reveal key={n} delay={i * 90} className="bg-primary p-8">
                <span className="eyebrow text-fiber">{n}</span>
                <h3 className="mt-6 text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Product preview */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="Product families"
            title="Built for the rooms people actually work, record and live in."
          />
          <div className="mt-16 grid gap-px border border-rule bg-rule lg:grid-cols-2">
            {[
              {
                img: studioInterior,
                title: "Resha Studio",
                body: "Sound absorption and geometric wall design for creators, home studios and gamers.",
                alt: "Recording studio with charcoal and terracotta acoustic panels",
              },
              {
                img: workspaceInterior,
                title: "Resha Workspace",
                body: "Ceiling baffles and large-format panels for offices, schools and hospitality.",
                alt: "Open-plan office with beige recycled fiber acoustic baffles",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="group bg-background">
                <Link to="/products" className="block">
                  <div className="overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.alt}
                      loading="lazy"
                      width={1400}
                      height={1000}
                      className="aspect-16/11 w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-6 p-8">
                    <div>
                      <h3 className="text-3xl">{item.title}</h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-2 size-5 shrink-0 text-clay transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact numbers */}
      <section className="px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading eyebrow="Measured impact" title="Every panel carries a diverted-waste record." />
          <div className="mt-12">
            <StatRow
              items={[
                { value: "14 kg", label: "Textile waste diverted per m²" },
                { value: "0.85", label: "NRC at 50 mm thickness" },
                { value: "−32%", label: "Reverberation in pilot rooms" },
                { value: "100%", label: "Recovered fiber core" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-fiber px-6 py-24 text-fiber-foreground lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow text-fiber-foreground/60">From site</p>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <blockquote className="font-display text-xl leading-snug italic">
                  “{t.quote}”
                </blockquote>
                <p className="eyebrow mt-6">{t.name}</p>
                <p className="mt-2 text-sm text-fiber-foreground/70">{t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink px-6 py-28 text-ink-foreground lg:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl text-[clamp(2rem,4vw,3.6rem)] leading-[1.05]">
            Specifying a quieter, lower-carbon interior?
          </h2>
          <Link
            to="/contact"
            search={{ topic: "business" }}
            className="eyebrow shrink-0 border border-clay bg-clay px-8 py-4 text-clay-foreground transition-colors hover:bg-transparent hover:text-clay"
          >
            Request a Sustainable Material Consultation
          </Link>
        </div>
      </section>
    </>
  );
}

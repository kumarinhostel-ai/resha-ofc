import { createFileRoute, Link } from "@tanstack/react-router";
import fiberRaw from "@/assets/fiber-raw.jpg";
import fiberComposite from "@/assets/fiber-composite.jpg";
import heroPanels from "@/assets/hero-panels.jpg";
import wasteSorting from "@/assets/waste-sorting.jpg";
import { PageHero, SectionHeading } from "@/components/editorial";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/science")({
  head: () => ({
    meta: [
      { title: "Material Science — Why textile fibers absorb sound | Resha" },
      {
        name: "description",
        content:
          "Porosity, tortuosity and density: how recovered textile fiber becomes an acoustic and thermal insulation material, explained without the jargon.",
      },
      { property: "og:title", content: "Resha Material Science" },
      {
        property: "og:description",
        content: "Why textile fibers absorb sound and insulate — and how Resha engineers them.",
      },
    ],
  }),
  component: Science,
});

const principles = [
  {
    title: "Porosity",
    body: "A recovered fiber batt is mostly air held in place by millions of thin filaments. Sound entering that structure has to push air through narrow, irregular channels — and pushing air costs energy.",
  },
  {
    title: "Sound absorption",
    body: "That energy converts to a tiny amount of heat through friction against the fiber surfaces. Mixed-blend textile waste is unusually good at this: varied filament diameters absorb across a wider frequency band than a uniform foam.",
  },
  {
    title: "Thermal insulation",
    body: "The same trapped air resists heat transfer. At engineered density our composite performs on par with conventional insulation batts, reducing cooling load in hot-climate interiors.",
  },
];

const chain = [
  ["Waste textile fibers", "Offcuts, rejects and post-consumer fabric, sorted by blend and colour.", fiberRaw],
  ["Processed fibers", "Mechanically opened to a clean, lofty batt. No solvents, no dye stripping.", wasteSorting],
  ["Engineered composite", "Layered, needle-bonded and pressed to a target density between 60 and 180 kg/m³.", fiberComposite],
  ["Acoustic panel", "Cut, edge-sealed and finished for wall, ceiling or freestanding systems.", heroPanels],
];

function Science() {
  return (
    <>
      <PageHero
        eyebrow="Material science"
        title={
          <>
            Why a shredded shirt makes a <em className="italic text-primary">better absorber</em> than foam.
          </>
        }
        intro="Acoustic performance is mostly geometry at a very small scale. Textile waste happens to have exactly the right geometry — irregular, porous and fibrous — once you engineer it properly."
      />

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading eyebrow="Why textile fibers?" title="Three properties doing all the work." />
          <div className="mt-16 grid gap-px border border-rule bg-rule md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="bg-background p-10">
                <span className="eyebrow text-clay">0{i + 1}</span>
                <h3 className="mt-6 text-3xl">{p.title}</h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary px-6 py-24 text-primary-foreground lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow text-fiber">How Resha works</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.08]">
            One material chain, four controlled states.
          </h2>
          <div className="mt-16 grid gap-px bg-primary-foreground/20 md:grid-cols-2 lg:grid-cols-4">
            {chain.map(([title, body, img], i) => (
              <Reveal key={title as string} delay={i * 90} className="bg-primary">
                <img
                  src={img as string}
                  alt={title as string}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-4/3 w-full object-cover"
                />
                <div className="p-7">
                  <span className="eyebrow text-fiber">Step {i + 1}</span>
                  <h3 className="mt-4 text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Reading the numbers"
              title="What NRC actually tells you."
              intro="Noise Reduction Coefficient is the share of sound energy a surface absorbs rather than reflects, averaged across speech frequencies. 0.0 is a mirror; 1.0 is an open window."
            />
            <dl className="mt-12 divide-y divide-rule border-y border-rule">
              {[
                ["Painted drywall", "0.05 — almost everything bounces back"],
                ["Carpet on concrete", "0.30 — helps footfall, not voices"],
                ["Resha 25 mm", "0.75 — meaningful speech clarity gain"],
                ["Resha 50 mm", "0.85–0.90 — studio-grade control"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 py-5">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-display text-xl text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={fiberComposite}
              alt="Detail of the engineered fiber composite edge"
              loading="lazy"
              width={1200}
              height={1200}
              className="aspect-square w-full object-cover"
            />
            <p className="eyebrow mt-4 text-muted-foreground">
              Composite edge, 50 mm · density-tuned core
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-rule px-6 py-20 lg:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <p className="max-w-xl font-display text-2xl italic">
            Want the full technical dossier, test methodology and CAD library?
          </p>
          <Link
            to="/contact"
            search={{ topic: "business" }}
            className="eyebrow shrink-0 border border-primary px-8 py-4 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Request technical documents
          </Link>
        </div>
      </section>
    </>
  );
}

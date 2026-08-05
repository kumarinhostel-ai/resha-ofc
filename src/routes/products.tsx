import { createFileRoute, Link } from "@tanstack/react-router";
import studioInterior from "@/assets/studio-interior.jpg";
import workspaceInterior from "@/assets/workspace-interior.jpg";
import heroPanels from "@/assets/hero-panels.jpg";
import fiberComposite from "@/assets/fiber-composite.jpg";
import fiberRaw from "@/assets/fiber-raw.jpg";
import wasteSorting from "@/assets/waste-sorting.jpg";
import { PageHero, SectionHeading } from "@/components/editorial";
import { Reveal } from "@/components/reveal";
import { InquiryForm } from "@/components/inquiry-form";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Resha Studio, Workspace & Custom Panels" },
      {
        name: "description",
        content:
          "Acoustic and thermal panel systems engineered from recovered textile fiber: Resha Studio for creators, Resha Workspace for institutions, and custom architectural projects.",
      },
      { property: "og:title", content: "Resha Products — Acoustic panels from recovered fiber" },
      {
        property: "og:description",
        content: "Studio, Workspace and Custom panel systems with full acoustic specifications.",
      },
    ],
  }),
  component: Products,
});

const families = [
  {
    id: "studio",
    name: "Resha Studio",
    img: studioInterior,
    alt: "Home studio wall with charcoal and terracotta Resha panels",
    audience: "Creators · Home studios · Gamers",
    body: "A compact tile system for rooms where sound matters and the wall is on camera. Six colourways, three geometries, mounted in an afternoon.",
    features: [
      ["Sound absorption", "NRC 0.75–0.85 across speech frequencies"],
      ["Aesthetic wall design", "Modular geometry, mix-and-match colourways"],
      ["Easy installation", "Peel-and-press mounts, no fixings or dust"],
    ],
  },
  {
    id: "workspace",
    name: "Resha Workspace",
    img: workspaceInterior,
    alt: "Open plan office with large beige Resha ceiling baffles",
    audience: "Offices · Schools · Hotels · Co-working",
    body: "Large-format panels, ceiling baffles and desk dividers specified for whole floors. Class-rated, contractor-friendly and traceable to source waste.",
    features: [
      ["Noise reduction", "Up to 32% reverberation cut in open plans"],
      ["Sustainable interiors", "Documented diverted-waste reporting per project"],
      ["Large-scale installation", "Grid, baffle and direct-fix systems"],
    ],
  },
  {
    id: "custom",
    name: "Custom Projects",
    img: heroPanels,
    alt: "Custom composed wall of green and beige acoustic modules",
    audience: "Architects · Interior designers · Developers",
    body: "Bespoke densities, dimensions, colours and CNC profiles developed with our materials team, from concept sample to site delivery.",
    features: [
      ["Bespoke geometry", "CNC profiling and curved substrates"],
      ["Colour development", "Pigment matched to your palette"],
      ["Specification support", "Acoustic modelling and CAD blocks"],
    ],
  },
];

const specs = [
  ["Material composition", "84% recovered textile fiber, 16% bio-based binder. No formaldehyde, no mineral wool."],
  ["Acoustic performance", "NRC 0.75 (25 mm) to 0.90 (50 mm). Tested to ASTM C423 methodology."],
  ["Thermal performance", "Thermal conductivity ≈ 0.038 W/mK, comparable to conventional batt insulation."],
  ["Fire behaviour", "Class B-s1,d0 treated variant available for institutional projects."],
  ["Installation options", "Adhesive mount, concealed clip rail, suspended baffle, framed panel."],
  ["Sustainability metrics", "14 kg waste diverted and ~9 kg CO₂e avoided per m² versus virgin foam."],
];

function Products() {
  return (
    <>
      <PageHero
        eyebrow="Product systems"
        title={
          <>
            Panels engineered for <em className="italic text-primary">how a room sounds</em>.
          </>
        }
        intro="Three families, one core material. Every Resha panel is built from a density-tuned recovered fiber composite and finished for the space it lives in."
      />

      {families.map((family, i) => (
        <section key={family.id} id={family.id} className="border-b border-rule px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
            <Reveal className={i % 2 === 1 ? "lg:order-2" : undefined}>
              <img
                src={family.img}
                alt={family.alt}
                loading="lazy"
                width={1400}
                height={1000}
                className="aspect-4/3 w-full object-cover"
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="eyebrow text-clay">{family.audience}</p>
              <h2 className="mt-6 text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">{family.name}</h2>
              <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{family.body}</p>
              <dl className="mt-10 space-y-6">
                {family.features.map(([title, body]) => (
                  <div key={title} className="rule-line pt-6">
                    <dt className="eyebrow">{title}</dt>
                    <dd className="mt-2 text-sm text-muted-foreground">{body}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to="/contact"
                search={{ topic: "product" }}
                className="eyebrow mt-10 inline-block border border-primary px-8 py-4 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Enquire about {family.name}
              </Link>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Gallery */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading eyebrow="Gallery" title="Surface, section and site." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [heroPanels, "Panel System 01 in a daylit living room"],
              [fiberComposite, "Composite cross-section, 50 mm"],
              [studioInterior, "Studio geometry in charcoal and terracotta"],
              [workspaceInterior, "Ceiling baffle array, corporate floor"],
              [fiberRaw, "Recovered fiber before opening"],
              [wasteSorting, "Sorted feedstock bales at intake"],
            ].map(([src, caption], i) => (
              <Reveal key={caption as string} delay={i * 70}>
                <img
                  src={src as string}
                  alt={caption as string}
                  loading="lazy"
                  width={1400}
                  height={1000}
                  className="aspect-4/3 w-full object-cover"
                />
                <p className="eyebrow mt-3 text-muted-foreground">{caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="bg-ink px-6 py-24 text-ink-foreground lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow text-fiber">Specifications</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(1.9rem,3.6vw,3.2rem)]">
            The technical sheet, in plain terms.
          </h2>
          <dl className="mt-14 divide-y divide-ink-foreground/15 border-y border-ink-foreground/15">
            {specs.map(([title, body]) => (
              <div key={title} className="grid gap-4 py-7 md:grid-cols-[280px_1fr]">
                <dt className="eyebrow text-fiber">{title}</dt>
                <dd className="text-sm leading-relaxed text-ink-foreground/75">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Product inquiry */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Product inquiry"
            title="Request samples or a quote."
            intro="Tell us the room and we'll send swatches, an acoustic estimate and pricing."
          />
          <InquiryForm topic="product" submitLabel="Send product inquiry" />
        </div>
      </section>
    </>
  );
}

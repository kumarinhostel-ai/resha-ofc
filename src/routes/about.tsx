import { createFileRoute, Link } from "@tanstack/react-router";
import fiberRaw from "@/assets/fiber-raw.jpg";
import heroPanels from "@/assets/hero-panels.jpg";
import { PageHero, SectionHeading } from "@/components/editorial";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Resha Technologies, a materials innovation company" },
      {
        name: "description",
        content:
          "Resha redefines waste as a valuable material resource, engineering discarded textile fiber into premium acoustic and thermal panels for the circular economy.",
      },
      { property: "og:title", content: "About Resha Technologies" },
      {
        property: "og:description",
        content: "A design and materials innovation company building premium products from waste.",
      },
    ],
  }),
  component: About,
});

const values = [
  ["Design first", "If it doesn't earn its place on the wall, it isn't finished. Function and finish arrive together."],
  ["Evidence over claims", "Every performance and impact figure we publish is tested, sourced and reviewable."],
  ["Low-intervention processing", "Mechanical, water-free recovery. The fewer inputs a circular material needs, the more circular it is."],
  ["Local supply chains", "Feedstock and manufacturing within the same region as the projects we serve."],
];

const timeline = [
  ["2023", "Material research begins with garment-cluster offcuts in Tiruppur and Bengaluru."],
  ["2024", "First density-tuned composite prototypes reach NRC 0.75 at 25 mm."],
  ["2025", "Pilot installations in studios, a school and a co-working floor. 86 tonnes diverted."],
  ["2026", "Commercial launch of the Studio and Workspace systems with full impact reporting."],
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Resha"
        title={
          <>
            A materials company that happens to start with <em className="italic text-primary">waste</em>.
          </>
        }
        intro="Resha Technologies is not a recycling business. We are a design and materials innovation company creating premium functional products from streams the industry has written off."
      />

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-clay">Mission</p>
            <p className="mt-6 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-snug">
              To redefine waste as a valuable material resource.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow text-clay">Vision</p>
            <p className="mt-6 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-snug">
              A future where every building material contributes to a circular economy.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-rule">
        <img
          src={heroPanels}
          alt="Resha panel composition on a sunlit wall"
          loading="lazy"
          width={1600}
          height={1200}
          className="h-[40vh] w-full object-cover lg:h-[60vh]"
        />
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="The story"
              title="It started with a question about a bin."
              intro="Standing in a garment unit, we watched clean cotton offcuts — soft, uniform, perfectly good fiber — being baled for incineration. A few kilometres away, an office was installing imported petrochemical foam to fix its noise problem."
            />
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                Both problems were physical, and they were solvable with the same material. What
                was missing wasn't goodwill — it was engineering, consistency and a product people
                actually wanted on their walls.
              </p>
              <p>
                So we built the process rather than the campaign: sorting discipline at source,
                density control in pressing, and a design language borrowed from architecture
                rather than from sustainability marketing.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <img
              src={fiberRaw}
              alt="Recovered textile fiber sample"
              loading="lazy"
              width={1200}
              height={1200}
              className="aspect-square w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink px-6 py-24 text-ink-foreground lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow text-fiber">What we hold to</p>
          <div className="mt-14 grid gap-px bg-ink-foreground/15 md:grid-cols-2">
            {values.map(([title, body], i) => (
              <Reveal key={title} delay={i * 80} className="bg-ink p-10">
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-foreground/70">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading eyebrow="Timeline" title="From bench sample to commercial launch." />
          <ol className="mt-14 divide-y divide-rule border-y border-rule">
            {timeline.map(([year, body]) => (
              <li key={year} className="grid gap-4 py-8 md:grid-cols-[200px_1fr]">
                <span className="font-display text-3xl text-clay">{year}</span>
                <p className="leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
          <Link
            to="/contact"
            className="eyebrow mt-14 inline-block border border-primary bg-primary px-8 py-4 text-primary-foreground transition-colors hover:bg-transparent hover:text-primary"
          >
            Talk to the team
          </Link>
        </div>
      </section>
    </>
  );
}

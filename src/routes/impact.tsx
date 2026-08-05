import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import wasteSorting from "@/assets/waste-sorting.jpg";
import fiberRaw from "@/assets/fiber-raw.jpg";
import fiberComposite from "@/assets/fiber-composite.jpg";
import heroPanels from "@/assets/hero-panels.jpg";
import workspaceInterior from "@/assets/workspace-interior.jpg";
import { Reveal } from "@/components/reveal";
import { StatRow } from "@/components/editorial";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Impact — The Journey of a Fiber | Resha Technologies" },
      {
        name: "description",
        content:
          "Follow a discarded garment from waste bale to finished acoustic panel inside a building, and see the waste diverted and emissions avoided along the way.",
      },
      { property: "og:title", content: "The Journey of a Fiber — Resha Impact" },
      {
        property: "og:description",
        content: "A scroll story from discarded garment waste to a finished Resha panel.",
      },
    ],
  }),
  component: Impact,
});

const steps = [
  {
    n: "01",
    title: "Discarded garment waste",
    body: "A rejected shirt, a roll end, a cutting-room floor. In India alone, over a million tonnes of textile waste never reaches a second use — it is landfilled or burned within weeks of being made.",
    img: wasteSorting,
    alt: "Bales of discarded garment offcuts in a sorting facility",
    stat: "1.2 Mt · annual textile waste, India",
  },
  {
    n: "02",
    title: "Collection and sorting",
    body: "We collect directly from garment manufacturers and sorting partners, then separate by fiber blend and colour family. Sorting at source is what lets us hold consistent batch colour later.",
    img: wasteSorting,
    alt: "Sorted fabric bales grouped by colour",
    stat: "9 supplier facilities",
  },
  {
    n: "03",
    title: "Fiber processing",
    body: "Fabric is mechanically opened back to loose fiber — no dissolving, no dye stripping, no water-heavy chemistry. The result is a soft, high-porosity fiber batt.",
    img: fiberRaw,
    alt: "Loose recovered textile fibers after mechanical opening",
    stat: "0 litres process water",
  },
  {
    n: "04",
    title: "Material engineering",
    body: "The batt is layered, needle-bonded and pressed to a target density. Density is the dial: lower for absorption, higher for structure and thermal mass.",
    img: fiberComposite,
    alt: "Cross section of the engineered fiber composite",
    stat: "60–180 kg/m³ tuned density",
  },
  {
    n: "05",
    title: "A finished panel, in a building",
    body: "The fiber ends its journey on a wall in a classroom, a studio, an office floor — absorbing sound, holding heat and quietly carrying its own waste record.",
    img: heroPanels,
    alt: "Finished Resha panels installed on an interior wall",
    stat: "14 kg waste diverted per m²",
  },
];

function Impact() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = steps.map((_, i) => document.getElementById(`fiber-step-${i}`));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset["index"]);
            setActive(index);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    nodes.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="relative flex min-h-[80vh] items-end bg-ink px-6 pt-40 pb-16 text-ink-foreground lg:px-10">
        <div className="mx-auto w-full max-w-[1400px]">
          <p className="eyebrow text-clay">Impact</p>
          <h1 className="mt-8 max-w-4xl text-[clamp(2.6rem,7vw,6rem)] leading-[0.98]">
            The Journey
            <br />
            of a <em className="italic text-fiber">Fiber</em>.
          </h1>
          <p className="mt-10 max-w-xl leading-relaxed text-ink-foreground/70">
            Five stages between a discarded garment and a quieter room. Scroll to follow one fiber
            through the whole of it.
          </p>
        </div>
      </section>

      {/* Scroll journey */}
      <section className="px-6 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Sticky counter */}
          <div className="hidden lg:block">
            <div className="sticky top-0 flex h-screen flex-col justify-center">
              <p className="eyebrow text-clay">Stage</p>
              <p className="font-display text-[10rem] leading-none text-primary">
                {steps[active]?.n}
              </p>
              <p className="mt-4 font-display text-3xl">{steps[active]?.title}</p>
              <p className="eyebrow mt-8 text-muted-foreground">{steps[active]?.stat}</p>
              <div className="mt-10 flex gap-2">
                {steps.map((s, i) => (
                  <span
                    key={s.n}
                    className={`h-px flex-1 transition-colors duration-500 ${
                      i <= active ? "bg-clay" : "bg-rule"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Steps */}
          <div>
            {steps.map((step, i) => (
              <div
                key={step.n}
                id={`fiber-step-${i}`}
                data-index={i}
                className="flex min-h-[85vh] flex-col justify-center py-16"
              >
                <Reveal>
                  <p className="eyebrow text-clay lg:hidden">Stage {step.n}</p>
                  <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-tight">
                    {step.title}
                  </h2>
                  <img
                    src={step.img}
                    alt={step.alt}
                    loading="lazy"
                    width={1400}
                    height={1000}
                    className="mt-8 aspect-4/3 w-full object-cover"
                  />
                  <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">{step.body}</p>
                  <p className="eyebrow mt-6 text-primary lg:hidden">{step.stat}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-t border-rule px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow text-clay">Where we are today</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.08]">
            Waste diverted, material reused, emissions avoided.
          </h2>
          <div className="mt-14">
            <StatRow
              items={[
                { value: "86 t", label: "Textile waste diverted to date" },
                { value: "6,100 m²", label: "Panel area delivered" },
                { value: "54 t", label: "CO₂e avoided vs virgin foam" },
                { value: "9", label: "Supplier facilities in the network" },
              ]}
            />
          </div>
          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            Figures reflect pilot production and are independently reviewed each quarter. Full
            methodology is shared with project clients as part of the impact dossier.
          </p>
        </div>
      </section>

      <section className="bg-fiber px-6 py-24 text-fiber-foreground lg:px-10 lg:py-28">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <img
              src={workspaceInterior}
              alt="Finished interior treated with Resha panels"
              loading="lazy"
              width={1400}
              height={1000}
              className="mb-10 aspect-21/9 w-full max-w-2xl object-cover"
            />
            <h2 className="max-w-2xl text-[clamp(2rem,4vw,3.4rem)] leading-[1.05]">
              Put your building's waste story on the wall.
            </h2>
          </div>
          <Link
            to="/contact"
            search={{ topic: "business" }}
            className="eyebrow shrink-0 border border-fiber-foreground bg-fiber-foreground px-8 py-4 text-fiber transition-colors hover:bg-transparent hover:text-fiber-foreground"
          >
            Start a project
          </Link>
        </div>
      </section>
    </>
  );
}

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
  component: Science;
});

function Science() {
  return null;
}

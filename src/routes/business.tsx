import { createFileRoute } from "@tanstack/react-router";
import workspaceInterior from "@/assets/workspace-interior.jpg";
import { PageHero, SectionHeading, StatRow } from "@/components/editorial";
import { Reveal } from "@/components/reveal";
import { InquiryForm } from "@/components/inquiry-form";

export const Route = createFileRoute("/business")({
  head: () => ({
    meta: [
      { title: "For Businesses — Resha material consultation & bulk supply" },
      {
        name: "description",
        content:
          "Bulk acoustic panel supply, custom design, sustainability reporting and project consultation for architects, offices, schools, hotels and developers.",
      },
      { property: "og:title", content: "Resha for Businesses" },
      {
        property: "og:description",
        content:
          "Sustainability reporting, bulk ordering, custom design and consultation for enterprise interiors.",
      },
    ],
  }),
  component: Business,
});

const reasons = [
  [
    "Documented circularity",
    "Every order ships with a diverted-waste statement: tonnes recovered, source stream, and avoided emissions — formatted for ESG and GRI reporting.",
  ],
  [
    "Specification-ready",
    "Acoustic data, fire classification, CAD blocks and installation details available to your consultant before tender.",
  ],
  [
    "Design without compromise",
    "Matte, textured surfaces in a considered palette. Panels read as an architectural finish, not a foam treatment.",
  ],
  [
    "Reliable at volume",
    "Feedstock contracts with garment manufacturers give us stable supply and repeatable batch colour across phases.",
  ],
];

const services = [
  ["Sustainability reporting", "Project-level waste diversion and carbon avoidance dossiers, third-party methodology."],
  ["Bulk ordering", "Tiered pricing from 100 m², staged delivery aligned with site programme."],
  ["Custom designs", "Bespoke geometry, colour matching, branding inlays and CNC profiling."],
  ["Project consultation", "On-site acoustic assessment, room modelling and material selection with our team."],
];

function Business() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise & institutions"
        title={
          <>
            Material partners for teams building <em className="italic text-primary">quieter, lower-carbon</em> spaces.
          </>
        }
        intro="We work with architects, facilities teams, schools, hotel groups and developers from early specification through installation and impact reporting."
      />

      <section className="border-b border-rule">
        <img
          src={workspaceInterior}
          alt="Corporate floor finished with Resha acoustic baffles and panels"
          loading="lazy"
          width={1400}
          height={1000}
          className="h-[42vh] w-full object-cover lg:h-[62vh]"
        />
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading eyebrow="Why businesses choose Resha" title="Performance you can specify. Impact you can report." />
          <div className="mt-16 grid gap-px border border-rule bg-rule md:grid-cols-2">
            {reasons.map(([title, body], i) => (
              <Reveal key={title} delay={i * 80} className="bg-background p-10">
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary px-6 py-24 text-primary-foreground lg:px-10 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <p className="eyebrow text-fiber">How we work with you</p>
          <dl className="mt-14 divide-y divide-primary-foreground/20 border-y border-primary-foreground/20">
            {services.map(([title, body]) => (
              <div key={title} className="grid gap-4 py-8 md:grid-cols-[320px_1fr]">
                <dt className="font-display text-2xl">{title}</dt>
                <dd className="text-sm leading-relaxed text-primary-foreground/75">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <StatRow
            items={[
              { value: "100 m²", label: "Minimum bulk tier" },
              { value: "4 weeks", label: "Typical lead time at volume" },
              { value: "1.4 t", label: "Waste diverted per 100 m² supplied" },
              { value: "12", label: "Standard colourways, unlimited custom" },
            ]}
          />
        </div>
      </section>

      <section id="consultation" className="border-t border-rule px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Business inquiry"
            title="Request a Sustainable Material Consultation"
            intro="Share your project and our materials team will come back with an acoustic approach, indicative pricing and a diverted-waste estimate."
          />
          <InquiryForm topic="business" submitLabel="Request consultation" />
        </div>
      </section>
    </>
  );
}

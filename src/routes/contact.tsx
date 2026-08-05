import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageHero } from "@/components/editorial";
import { InquiryForm, type InquiryTopic } from "@/components/inquiry-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { Reveal } from "@/components/reveal";

const searchSchema = z.object({
  topic: z.enum(["general", "business", "product"]).catch("general").optional(),
});

export const Route = createFileRoute("/contact")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Contact — Resha Technologies" },
      {
        name: "description",
        content:
          "Talk to the Resha materials team about product inquiries, bulk supply, custom projects or a sustainable material consultation.",
      },
      { property: "og:title", content: "Contact Resha Technologies" },
      {
        property: "og:description",
        content: "Product inquiries, business consultations and custom material projects.",
      },
    ],
  }),
  component: Contact,
});

const tabs: { id: InquiryTopic; label: string; blurb: string }[] = [
  { id: "general", label: "General", blurb: "Press, partnerships and everything else." },
  { id: "business", label: "Business", blurb: "Bulk supply, specification and consultation." },
  { id: "product", label: "Product", blurb: "Samples, pricing and single-room projects." },
];

function Contact() {
  const { topic } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = tabs.find((t) => t.id === topic) ?? tabs[0]!;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us about the <em className="italic text-primary">room</em>.
          </>
        }
        intro="Our materials team replies within two working days with an acoustic approach, indicative pricing and a diverted-waste estimate."
      />

      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate({ search: { topic: tab.id } })}
                  className={`eyebrow border px-5 py-3 transition-colors ${
                    tab.id === active.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">{active.blurb}</p>

            <dl className="mt-14 divide-y divide-rule border-y border-rule">
              {[
                ["Product & samples", "hello@resha.tech"],
                ["Projects & specification", "projects@resha.tech"],
                ["Studio", "Bengaluru, Karnataka, India"],
              ].map(([label, value]) => (
                <div key={label} className="py-6">
                  <dt className="eyebrow text-clay">{label}</dt>
                  <dd className="mt-2 text-lg">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12">
              <p className="eyebrow text-muted-foreground">Field notes</p>
              <NewsletterForm className="mt-4 max-w-sm" />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="border border-rule bg-paper p-8 lg:p-12">
              <h2 className="text-3xl">{active.label} inquiry</h2>
              <InquiryForm
                key={active.id}
                topic={active.id}
                className="mt-10"
                submitLabel={active.id === "business" ? "Request consultation" : "Send inquiry"}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

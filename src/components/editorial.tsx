import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-rule px-6 pt-36 pb-16 lg:px-10 lg:pt-48 lg:pb-24">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="eyebrow text-clay">{eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,6vw,5rem)] leading-[1.02]">{title}</h1>
          {intro ? (
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <p className="eyebrow text-clay">{eyebrow}</p> : null}
      <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.08]">{title}</h2>
      {intro ? <p className="mt-6 text-base leading-relaxed text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

export function StatRow({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={item.label} delay={i * 80} className="bg-background p-8">
          <dt className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-none text-primary">
            {item.value}
          </dt>
          <dd className="eyebrow mt-4 text-muted-foreground">{item.label}</dd>
        </Reveal>
      ))}
    </dl>
  );
}

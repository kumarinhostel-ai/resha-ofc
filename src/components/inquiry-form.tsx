import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export type InquiryTopic = "general" | "business" | "product";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  organisation: z.string().trim().max(120).optional(),
  interest: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, "Tell us a little more").max(1500),
});

const labelClass = "eyebrow block text-foreground/60";
const fieldClass =
  "mt-2 h-12 w-full border border-border bg-transparent px-3 text-sm outline-none transition-colors focus:border-primary";

export function InquiryForm({
  topic = "general",
  className,
  submitLabel = "Send inquiry",
}: {
  topic?: InquiryTopic;
  className?: string;
  submitLabel?: string;
}) {
  const [pending, setPending] = useState(false);

  const interestOptions =
    topic === "business"
      ? ["Office / co-working", "School or institution", "Hotel / hospitality", "Architecture studio", "Green building project"]
      : ["Resha Studio", "Resha Workspace", "Custom Projects", "Samples & swatches"];

  return (
    <form
      className={cn("space-y-6", className)}
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const parsed = schema.safeParse({
          name: form.get("name"),
          email: form.get("email"),
          organisation: form.get("organisation") ?? "",
          interest: form.get("interest") ?? "",
          message: form.get("message"),
        });
        if (!parsed.success) {
          toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
          return;
        }
        setPending(true);
        const el = e.currentTarget;
        window.setTimeout(() => {
          setPending(false);
          el.reset();
          toast.success("Inquiry received. Our materials team replies within two working days.");
        }, 600);
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${topic}-name`}>
            Name
          </label>
          <input id={`${topic}-name`} name="name" maxLength={100} required className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor={`${topic}-email`}>
            Email
          </label>
          <input
            id={`${topic}-email`}
            name="email"
            type="email"
            maxLength={255}
            required
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${topic}-org`}>
            {topic === "business" ? "Organisation" : "Organisation (optional)"}
          </label>
          <input id={`${topic}-org`} name="organisation" maxLength={120} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor={`${topic}-interest`}>
            Interest
          </label>
          <select id={`${topic}-interest`} name="interest" className={cn(fieldClass, "pr-2")}>
            {interestOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor={`${topic}-message`}>
          Project brief
        </label>
        <textarea
          id={`${topic}-message`}
          name="message"
          rows={5}
          maxLength={1500}
          required
          placeholder="Room type, approximate area, acoustic goals, timeline…"
          className="mt-2 w-full border border-border bg-transparent p-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="eyebrow border border-primary bg-primary px-8 py-4 text-primary-foreground transition-colors hover:bg-transparent hover:text-primary disabled:opacity-60"
      >
        {pending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}

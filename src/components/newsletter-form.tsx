import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const schema = z.string().trim().email("Enter a valid email address").max(255);

export function NewsletterForm({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const [email, setEmail] = useState("");

  return (
    <form
      className={cn("flex items-center gap-0", className)}
      onSubmit={(e) => {
        e.preventDefault();
        const result = schema.safeParse(email);
        if (!result.success) {
          toast.error(result.error.issues[0]?.message ?? "Invalid email");
          return;
        }
        setEmail("");
        toast.success("You're on the list. Field notes land quarterly.");
      }}
    >
      <input
        type="email"
        required
        maxLength={255}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        aria-label="Email address"
        className={cn(
          "h-11 w-full min-w-0 border px-3 text-sm outline-none transition-colors placeholder:text-current/40 focus:border-clay",
          tone === "dark"
            ? "border-ink-foreground/25 bg-transparent text-ink-foreground"
            : "border-border bg-transparent text-foreground",
        )}
      />
      <button
        type="submit"
        className={cn(
          "eyebrow h-11 shrink-0 border px-4 transition-colors",
          tone === "dark"
            ? "border-fiber bg-fiber text-fiber-foreground hover:bg-transparent hover:text-fiber"
            : "border-primary bg-primary text-primary-foreground hover:bg-transparent hover:text-primary",
        )}
      >
        Join
      </button>
    </form>
  );
}

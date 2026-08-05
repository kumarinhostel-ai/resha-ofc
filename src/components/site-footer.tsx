import { Link } from "@tanstack/react-router";
import logo from "@/assets/resha-logo-trim.png.asset.json";
import { NewsletterForm } from "@/components/newsletter-form";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="w-56 bg-background/95 p-4">
              <img
                src={logo.url}
                alt="Resha Technologies"
                loading="lazy"
                width={1087}
                height={264}
                className="h-auto w-full"
              />
            </div>
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug">
              Where every fiber finds a second life.
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-3">
            <div>
              <p className="eyebrow text-fiber">Explore</p>
              <ul className="mt-5 space-y-3 text-sm text-ink-foreground/70">
                <li>
                  <Link to="/products" className="hover:text-fiber">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/business" className="hover:text-fiber">
                    For Businesses
                  </Link>
                </li>
                <li>
                  <Link to="/impact" className="hover:text-fiber">
                    Impact
                  </Link>
                </li>
                <li>
                  <Link to="/science" className="hover:text-fiber">
                    Material Science
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-fiber">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-fiber">Contact</p>
              <ul className="mt-5 space-y-3 text-sm text-ink-foreground/70">
                <li>hello@resha.tech</li>
                <li>projects@resha.tech</li>
                <li>Bengaluru, India</li>
              </ul>
            </div>
            <div className="sm:col-span-1">
              <p className="eyebrow text-fiber">Field Notes</p>
              <p className="mt-5 text-sm text-ink-foreground/70">
                Material releases, project studies and circular-design research. Quarterly.
              </p>
              <NewsletterForm className="mt-5" tone="dark" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-ink-foreground/15 pt-8 text-xs text-ink-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Resha Technologies. All rights reserved.</p>
          <p>Transforming discarded fibers into smarter spaces.</p>
        </div>
      </div>
    </footer>
  );
}

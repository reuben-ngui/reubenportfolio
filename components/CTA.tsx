import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/data/site-data";

export default function CTA() {
  const { cta } = site;

  return (
    <section id="contact" className="bg-navy-900 py-14 text-white">
      <div className="container-page flex flex-col items-center justify-between gap-8 sm:flex-row">
        <div className="flex items-center gap-5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-navy-900">
            <Mail className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold sm:text-2xl">
              {cta.heading}
            </h2>
            <p className="mt-1 max-w-md text-sm text-white/70">{cta.body}</p>
          </div>
        </div>

        <a
          href={cta.button.href}
          className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-transform hover:-translate-y-0.5"
        >
          {cta.button.label}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

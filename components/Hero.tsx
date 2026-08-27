import Image from "next/image";
import { ArrowRight, UserRound } from "lucide-react";
import { site } from "@/data/site-data";

export default function Hero() {
  const { hero } = site;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-900 text-white"
    >
      {/* ambient grid + metric accents, purely decorative */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/2 lg:block"
      >
        {hero.floatingMetrics.map((metric, i) => (
          <span
            key={metric}
            className="absolute font-display text-sm text-white/25"
            style={{
              top: `${14 + i * 16}%`,
              left: `${8 + (i % 2) * 60}%`,
            }}
          >
            {metric}
          </span>
        ))}
      </div>

      <div className="container-page relative grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <div>
          <span className="inline-flex items-center rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/85">
            {hero.eyebrow}
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.12] sm:text-5xl lg:text-[3.4rem]">
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            {hero.subhead}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={hero.primaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-transform hover:-translate-y-0.5"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {hero.secondaryCta.label}
              <UserRound className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-navy-800 shadow-2xl">
            <Image
              src={hero.portraitSrc}
              alt={hero.portraitAlt}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  ArrowRight,
  Briefcase,
  ShieldCheck,
  BarChart3,
  Award,
  GraduationCap,
  Clock,
  Code2,
  User,
  type LucideIcon,
} from "lucide-react";
import { site, type Stat } from "@/data/site-data";

const statIcons: Record<Stat["icon"], LucideIcon> = {
  briefcase: Briefcase,
  shield: ShieldCheck,
  chart: BarChart3,
  award: Award,
};

const bulletIcons: Record<string, LucideIcon> = {
  cap: GraduationCap,
  clock: Clock,
  code: Code2,
  user: User,
};

export default function About() {
  const { about } = site;

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-navy-700">
              {about.eyebrow}
              <span className="h-px w-8 bg-navy-700" />
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl">
              {about.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-navy-600">
              {about.body}
            </p>

            <ul className="mt-6 space-y-3">
              {about.bullets.map((bullet) => {
                const Icon = bulletIcons[bullet.icon] ?? User;
                return (
                  <li
                    key={bullet.text}
                    className="flex items-center gap-3 text-sm text-navy-800"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-navy-700" />
                    {bullet.text}
                  </li>
                );
              })}
            </ul>

            <a
              href={about.cta.href}
              className="focus-ring mt-8 inline-flex items-center gap-2 rounded-md bg-navy-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-700"
            >
              {about.cta.label}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {about.stats.map((stat) => {
              const Icon = statIcons[stat.icon];
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-navy-100 p-6 transition-shadow hover:shadow-md"
                >
                  <Icon className="h-6 w-6 text-navy-800" />
                  <p className="mt-5 font-display text-3xl font-semibold text-navy-900">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-navy-600">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

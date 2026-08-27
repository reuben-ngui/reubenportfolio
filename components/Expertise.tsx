import {
  Calculator,
  TriangleAlert,
  HeartPulse,
  Users,
  Coins,
  PieChart,
  type LucideIcon,
} from "lucide-react";
import { site, type ExpertiseItem } from "@/data/site-data";

const icons: Record<ExpertiseItem["icon"], LucideIcon> = {
  calculator: Calculator,
  alertTriangle: TriangleAlert,
  heartPulse: HeartPulse,
  users: Users,
  coins: Coins,
  pieChart: PieChart,
};

export default function Expertise() {
  const { expertise } = site;

  return (
    <section id="expertise" className="bg-navy-50 py-16 lg:py-20">
      <div className="container-page">
        <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-800">
          {expertise.eyebrow}
          <span className="mx-auto mt-2 block h-px w-10 bg-navy-800" />
        </p>

        <div className="grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {expertise.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <div
                key={item.label}
                className="flex flex-col items-center gap-3 px-2 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-navy-200 text-navy-800">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm text-navy-700">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

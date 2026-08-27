import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site-data";

export default function Projects() {
  const { projects } = site;

  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <div className="container-page">
        <p className="mb-12 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-800">
          {projects.eyebrow}
          <span className="mx-auto mt-2 block h-px w-10 bg-navy-800" />
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.items.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-xl border border-navy-100 transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-navy-900">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={projects.cta.href}
            className="focus-ring inline-flex items-center gap-2 rounded-md bg-navy-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-700"
          >
            {projects.cta.label}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

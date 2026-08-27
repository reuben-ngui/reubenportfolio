import { Linkedin, Mail, MapPin, Github, Twitter, type LucideIcon } from "lucide-react";
import { site, type SocialLink } from "@/data/site-data";

const socialIcons: Record<SocialLink["icon"], LucideIcon> = {
  linkedin: Linkedin,
  mail: Mail,
  mapPin: MapPin,
  github: Github,
  twitter: Twitter,
};

export default function Footer() {
  const { footer, brand } = site;

  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 font-display text-lg font-semibold text-white">
              {brand.initials}
            </span>
            <span className="font-display text-base font-semibold tracking-wide text-white">
              {brand.name.toUpperCase()}
            </span>
          </a>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            {footer.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footer.columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 text-sm font-semibold text-white">
                {column.title}
              </h3>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="focus-ring text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Connect</h3>
            <ul className="space-y-2.5">
              {footer.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      className="focus-ring flex items-center gap-2 text-sm transition-colors hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-page text-center text-xs text-white/50">
          {footer.copyright}
        </p>
      </div>
    </footer>
  );
}

import { ExternalLink, MessageCircle, Settings2 } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';

interface FooterProps {
  config: SiteConfig;
  onOpenEditor: () => void;
}

export function Footer({ config, onOpenEditor }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#06281c] text-emerald-100/85">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold text-white">
              {config.brand.name}
            </p>
            <p className="mt-2 text-sm text-[#eab308]">{config.brand.positioning}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-emerald-100/75">
              Designing and building reliable websites, mobile applications, e-commerce
              platforms, and custom software solutions for businesses and entrepreneurs.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Me
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="transition-colors hover:text-white">
                  Projects
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-white">
                  Work Process
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Socials & Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">Connect</p>
            <div className="mt-3 space-y-2.5 text-sm">
              <a
                href={config.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-50 transition-colors hover:text-[#eab308]"
              >
                <MessageCircle className="h-4 w-4 text-[#eab308]" aria-hidden="true" />
                <span>WhatsApp: {config.contact.phoneDisplay}</span>
              </a>

              <div className="pt-2">
                <p className="text-xs font-medium text-emerald-200/75">Social Profiles</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {config.contact.socials.map((social) =>
                    social.url ? (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-emerald-50 transition-colors hover:text-[#eab308]"
                        >
                          <span>{social.label}</span>
                          <span className="text-xs text-emerald-200/75">
                            ({social.handlePlaceholder})
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ) : (
                      <li key={social.id} className="text-xs text-emerald-200/70">
                        {social.label} —{' '}
                        <button
                          type="button"
                          onClick={onOpenEditor}
                          className="cursor-pointer underline decoration-emerald-500 underline-offset-2 hover:text-white"
                        >
                          {social.handlePlaceholder}
                        </button>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Mobile Content Manager Trigger */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-emerald-200/75 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {config.brand.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-emerald-50 transition-colors hover:border-[#eab308] hover:text-white"
          >
            <Settings2 className="h-3.5 w-3.5 text-[#eab308]" aria-hidden="true" />
            <span>Manage Content (Android-Friendly Editor)</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  brand: SiteConfig['brand'];
  hero: SiteConfig['hero'];
  onExploreClick: () => void;
  onHireClick: () => void;
}

export function Hero({ brand, hero, onExploreClick, onHireClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#06281c] text-white"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #34d399 1px, transparent 1px), linear-gradient(to bottom, #34d399 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#059669]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-sm font-medium tracking-wide text-[#eab308]">
              {brand.positioning} · {brand.locationLabel}
            </p>

            <h1 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-emerald-100/85 sm:text-lg">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#047857] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#059669] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eab308] sm:text-base"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onHireClick}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:border-[#eab308] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eab308] sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-[#eab308]" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Personalized Founder Portrait + Laptop & Smartphone Digital Products Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6"
          >
            {/* Main Laptop & Smartphone Digital Products Visual */}
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0a3827] sm:col-span-8">
              <ResilientImage
                src={hero.showcaseImageUrl}
                alt={hero.showcaseImageAlt}
                fallbackTitle="Modern Web & Mobile Products"
                fallbackSubtitle="Responsive websites, apps, and digital platforms"
                className="h-64 w-full object-cover sm:h-full sm:min-h-[340px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041d14]/90 via-[#041d14]/45 to-transparent p-4">
                <p className="text-xs font-medium text-emerald-50">
                  Web Platforms · Mobile Apps · E-Commerce
                </p>
              </div>
            </div>

            {/* Founder Portrait Card */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-[#eab308]/35 bg-[#0a3827] sm:col-span-4">
              <div className="relative flex-1 overflow-hidden">
                <ResilientImage
                  src={brand.founderImageUrl}
                  alt={brand.founderImageAlt}
                  fallbackTitle="Ismail"
                  fallbackSubtitle={brand.positioning}
                  className="h-64 w-full object-cover object-top sm:h-full sm:min-h-[250px]"
                />
              </div>
              <div className="border-t border-white/10 bg-[#041d14] px-4 py-3">
                <p className="font-display text-sm font-semibold text-white">Ismail</p>
                <p className="mt-0.5 text-xs text-[#eab308]">Founder & Developer</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Discipline Strip Below Split */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-sm text-emerald-100/85">
            <span className="font-medium text-white">Core Focus Areas</span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-emerald-100/85">
              {hero.disciplines.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-4">
                  <span>{item}</span>
                  {idx < hero.disciplines.length - 1 ? (
                    <span aria-hidden="true" className="text-[#eab308]">
                      /
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import type { SiteConfig } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  about: SiteConfig['about'];
  brand: SiteConfig['brand'];
}

export function AboutSection({ about, brand }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-emerald-200/70 bg-[#edf7f1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Visual & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-sm font-semibold text-[#047857]">About Me</p>
              <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#06281c] sm:text-4xl">
                {about.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#254739]">
                {about.intro}
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-emerald-200 bg-white">
              <ResilientImage
                src={about.workspaceImageUrl}
                alt={about.workspaceImageAlt}
                fallbackTitle={brand.name}
                fallbackSubtitle={brand.positioning}
                className="h-60 w-full object-cover sm:h-72"
              />
              <div className="border-t border-emerald-100 bg-white px-5 py-3.5">
                <p className="text-xs font-medium text-[#254739]">
                  {brand.name} · Focused on clarity, speed, and dependable business software
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Editable Profile Sections */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {about.blocks.map((block, index) => (
              <motion.article
                key={block.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-emerald-200/80 bg-white p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-emerald-100 pb-3">
                    <h3 className="font-display text-lg font-bold text-[#06281c]">
                      {block.title}
                    </h3>
                    <span className="tabular-nums text-xs font-semibold text-[#d4a017]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#254739]">
                    {block.summary}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-emerald-100 pt-4 text-xs leading-relaxed text-[#1a3a2d]">
                  {block.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#047857]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

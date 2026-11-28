import { motion } from 'motion/react';
import type { SiteConfig } from '../data/siteConfig';

interface WhyChooseAndProcessProps {
  whyChooseMe: SiteConfig['whyChooseMe'];
  workProcess: SiteConfig['workProcess'];
}

export function WhyChooseAndProcess({
  whyChooseMe,
  workProcess,
}: WhyChooseAndProcessProps) {
  return (
    <>
      {/* WHY CHOOSE ME */}
      <section
        id="why-choose-me"
        className="scroll-mt-20 border-b border-emerald-200/70 bg-[#f4fbf7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">Why Choose Me</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#06281c] sm:text-4xl">
              {whyChooseMe.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#254739]">
              {whyChooseMe.intro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseMe.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-emerald-200/80 bg-white p-6"
              >
                <span className="tabular-nums text-xs font-bold text-[#d4a017]">
                  {pillar.number}
                </span>
                <h3 className="font-display mt-3 text-lg font-bold text-[#06281c]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#254739]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MY WORK PROCESS */}
      <section
        id="process"
        className="scroll-mt-20 bg-[#06281c] py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#eab308]">My Work Process</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {workProcess.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-emerald-100/85">
              {workProcess.intro}
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workProcess.steps.map((item, index) => (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0a3827] p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="tabular-nums text-sm font-bold text-[#eab308]">
                      Step {item.step}
                    </span>
                    <span className="text-xs text-emerald-200/75">Phase {item.step} of 06</span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/85">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

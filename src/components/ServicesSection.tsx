import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';

interface ServicesSectionProps {
  services: SiteConfig['services'];
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ services, onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-emerald-200/70 bg-[#f4fbf7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#047857]">My Services</p>
          <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#06281c] sm:text-4xl">
            {services.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#254739]">
            {services.intro}
          </p>
        </div>

        {/* Asymmetric Grid for 7 Services */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, index) => {
            const isFeatured = index === 0;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-150 ${
                  isFeatured
                    ? 'border-[#06281c] bg-[#06281c] text-white md:col-span-2 lg:col-span-2'
                    : 'border-emerald-200/80 bg-white text-[#06281c] hover:border-[#047857]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`tabular-nums text-sm font-bold ${
                        isFeatured ? 'text-[#eab308]' : 'text-[#047857]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <span
                      className={`text-xs ${
                        isFeatured ? 'text-emerald-100/80' : 'text-slate-500'
                      }`}
                    >
                      {service.deliverables}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold tracking-tight">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isFeatured ? 'max-w-2xl text-emerald-100/85' : 'text-[#254739]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eab308] ${
                      isFeatured
                        ? 'text-[#eab308] hover:text-white'
                        : 'text-[#047857] hover:text-[#06281c]'
                    }`}
                  >
                    <span>Request This Service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

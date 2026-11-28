import { motion } from 'motion/react';
import { PencilLine } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';

interface TestimonialsSectionProps {
  testimonials: SiteConfig['testimonials'];
  onOpenEditor: () => void;
}

export function TestimonialsSection({
  testimonials,
  onOpenEditor,
}: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-b border-emerald-200/70 bg-[#edf7f1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">Client Testimonials</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#06281c] sm:text-4xl">
              {testimonials.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#254739]">
              {testimonials.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex min-h-[42px] w-fit shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-[#06281c] whitespace-nowrap transition-colors hover:border-[#047857]"
          >
            <PencilLine className="h-4 w-4 text-[#047857]" aria-hidden="true" />
            <span>Edit Testimonial Slots</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.slots.map((slot, index) => (
            <motion.blockquote
              key={slot.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-emerald-300 bg-white p-6"
            >
              <div>
                <p className="text-xs font-semibold text-[#047857]">
                  {slot.slotLabel}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#254739]">
                  “{slot.placeholderQuote}”
                </p>
              </div>

              <footer className="mt-6 border-t border-emerald-100 pt-4">
                {slot.isPublished && slot.clientName ? (
                  <div>
                    <p className="font-display text-sm font-bold text-[#06281c]">
                      {slot.clientName}
                    </p>
                    <p className="text-xs text-[#254739]">{slot.clientRole}</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-semibold text-[#06281c]">
                      {slot.clientCategory}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{slot.statusNote}</p>
                  </div>
                )}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

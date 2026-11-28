import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';

interface ContactSectionProps {
  contact: SiteConfig['contact'];
  services: SiteConfig['services']['items'];
  preselectedService: string;
}

interface FormState {
  name: string;
  email: string;
  service: string;
  description: string;
}

export function ContactSection({
  contact,
  services,
  preselectedService,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    service: preselectedService || services[0]?.title || 'Website Development',
    description: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [showBackendInfo, setShowBackendInfo] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please choose a service.';
    }
    if (form.description.trim().length < 15) {
      nextErrors.description = 'Please describe your project (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppSummaryUrl = (): string => {
    const text = [
      `Hello Ismail Digital Solutions,`,
      `Name: ${form.name.trim() || 'Prospective Client'}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `Service Required: ${form.service}`,
      `Project Details: ${form.description.trim() || 'I would like to discuss a digital project.'}`,
    ].join('\n');
    return `${contact.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        setSubmitStatus({
          type: 'error',
          message:
            data?.error ||
            'Could not send via the form endpoint right now. Please use the WhatsApp button below for instant delivery.',
        });
      } else {
        setSubmitStatus({
          type: 'success',
          message:
            data.message ||
            'Your inquiry has been submitted. You can also message directly on WhatsApp for immediate discussion.',
        });
        setForm({
          name: '',
          email: '',
          service: services[0]?.title || 'Website Development',
          description: '',
        });
        setErrors({});
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Unable to reach the server endpoint. Use the WhatsApp button to send your inquiry directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeSocials = contact.socials.filter((s) => Boolean(s.url));

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#f4fbf7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct WhatsApp, Phone & Social Handles */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#047857]">Contact & Inquiries</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#06281c] sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#254739]">
              {contact.intro}
            </p>

            {/* Prominent Direct WhatsApp Card */}
            <div className="mt-8 rounded-2xl border border-[#06281c]/15 bg-[#06281c] p-6 text-white">
              <p className="text-xs font-semibold text-[#eab308]">
                Direct WhatsApp & Phone
              </p>
              <p className="font-display tabular-nums mt-2 text-2xl font-bold text-white">
                {contact.phoneDisplay}
              </p>
              <p className="mt-2 text-sm text-emerald-100/85">
                {contact.availabilityNote}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#047857] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#059669]"
                >
                  <MessageCircle className="h-5 w-5 text-[#eab308]" aria-hidden="true" />
                  <span>Chat on WhatsApp Now</span>
                </a>

                <a
                  href={`tel:${contact.phoneDisplay}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#eab308]"
                >
                  <Phone className="h-4 w-4 text-[#eab308]" aria-hidden="true" />
                  <span>Call {contact.phoneDisplay}</span>
                </a>
              </div>

              {activeSocials.length > 0 ? (
                <div className="mt-6 border-t border-white/15 pt-4">
                  <p className="text-xs font-semibold text-emerald-200/80">
                    Connect on Social Media
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeSocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#eab308] hover:text-[#eab308]"
                      >
                        <span>{social.label}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Free Backend / Email Forwarding Explanation */}
            <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-4">
              <button
                type="button"
                onClick={() => setShowBackendInfo((prev) => !prev)}
                aria-expanded={showBackendInfo}
                className="flex w-full cursor-pointer items-center justify-between gap-3 text-left text-xs font-semibold text-[#06281c]"
              >
                <span className="inline-flex items-center gap-2">
                  <Info className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                  <span>How the Contact Form & Free Email Forwarding Work</span>
                </span>
                <span className="text-[#047857]">{showBackendInfo ? 'Hide' : 'Read'}</span>
              </button>

              {showBackendInfo ? (
                <div className="mt-3 space-y-2 border-t border-emerald-100 pt-3 text-xs leading-relaxed text-[#254739]">
                  <p>
                    Submissions go directly to the built-in Express endpoint (<code>/api/contact</code>)
                    which validates inputs and stores inquiries safely on the server.
                  </p>
                  <p>
                    Visitors can also tap <strong>Send via WhatsApp</strong> to deliver their
                    filled project brief straight to your WhatsApp number (<code>08034415491</code>)
                    with zero extra setup.
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right Column: Validated Project Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-emerald-200/80 bg-white p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-[#06281c]">
                Send a Project Brief
              </h3>
              <p className="mt-1 text-sm text-[#254739]">
                Tell me what you need built and I will follow up with next steps.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#06281c]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Amina Bello"
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-emerald-200 bg-white px-4 py-2.5 text-sm text-[#06281c] placeholder:text-slate-400 focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20 focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#06281c]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@yourbusiness.com"
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-emerald-200 bg-white px-4 py-2.5 text-sm text-[#06281c] placeholder:text-slate-400 focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20 focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#06281c]"
                  >
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, service: e.target.value }));
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-emerald-200 bg-white px-4 py-2.5 text-sm text-[#06281c] focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20 focus:outline-none"
                  >
                    {services.map((svc) => (
                      <option key={svc.number} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="Custom Consultation / Other">
                      Custom Consultation / Other
                    </option>
                  </select>
                  {errors.service ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.service}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-sm font-semibold text-[#06281c]"
                  >
                    Project Description
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, description: e.target.value }));
                      if (errors.description)
                        setErrors((prev) => ({ ...prev, description: undefined }));
                    }}
                    placeholder="Briefly describe your business, what you want to build, and your preferred timeline..."
                    className="mt-1.5 w-full rounded-lg border border-emerald-200 bg-white px-4 py-3 text-sm text-[#06281c] placeholder:text-slate-400 focus:border-[#047857] focus:ring-2 focus:ring-[#047857]/20 focus:outline-none"
                  />
                  {errors.description ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.description}
                    </p>
                  ) : null}
                </div>
              </div>

              {submitStatus ? (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                    submitStatus.type === 'success'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium">{submitStatus.message}</p>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#047857] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Project Inquiry</span>
                    </>
                  )}
                </button>

                <a
                  href={buildWhatsAppSummaryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-white px-5 py-3 text-sm font-semibold text-[#06281c] whitespace-nowrap transition-colors hover:border-[#06281c]"
                >
                  <MessageCircle className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

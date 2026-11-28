import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';

interface ContentEditorModalProps {
  isOpen: boolean;
  config: SiteConfig;
  onSave: (updated: SiteConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

type EditorTab = 'brand' | 'about' | 'projects' | 'testimonials' | 'contact';

export function ContentEditorModal({
  isOpen,
  config,
  onSave,
  onReset,
  onClose,
}: ContentEditorModalProps) {
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [activeTab, setActiveTab] = useState<EditorTab>('brand');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDraft(config);
  }, [config, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(draft, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#041d14]/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-emerald-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-emerald-100 px-5 py-4">
          <div>
            <h3
              id="editor-modal-title"
              className="font-display text-lg font-bold text-[#06281c]"
            >
              Manage Site Content
            </h3>
            <p className="text-xs text-[#254739]">
              Edit brand details, About Me, projects, and testimonials directly from mobile or desktop.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close site content editor"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-emerald-200 text-[#06281c] hover:bg-emerald-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-emerald-100 bg-[#f4fbf7] px-5 py-2.5">
          {(
            [
              ['brand', 'Brand & Hero'],
              ['about', 'About Me'],
              ['projects', 'Projects'],
              ['testimonials', 'Testimonials'],
              ['contact', 'Contact & Socials'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`min-h-[36px] shrink-0 cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === id
                  ? 'bg-[#06281c] text-white'
                  : 'text-[#254739] hover:bg-emerald-100/70 hover:text-[#06281c]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {activeTab === 'brand' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#06281c]">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={draft.brand.name}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      brand: { ...prev.brand, name: e.target.value },
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#06281c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#06281c]">
                  Brand Positioning
                </label>
                <input
                  type="text"
                  value={draft.brand.positioning}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      brand: { ...prev.brand, positioning: e.target.value },
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#06281c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#06281c]">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={draft.hero.headline}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, headline: e.target.value },
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#06281c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#06281c]">
                  Hero Subtitle
                </label>
                <textarea
                  rows={3}
                  value={draft.hero.subtitle}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, subtitle: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#06281c]"
                />
              </div>
            </div>
          ) : null}

          {activeTab === 'about' ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#06281c]">
                  About Introduction
                </label>
                <textarea
                  rows={3}
                  value={draft.about.intro}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      about: { ...prev.about, intro: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#06281c]"
                />
              </div>
              {draft.about.blocks.map((block, idx) => (
                <div
                  key={block.id}
                  className="rounded-xl border border-slate-200 bg-[#f4fbf7] p-4"
                >
                  <p className="text-xs font-bold text-[#047857]">{block.title}</p>
                  <textarea
                    rows={3}
                    value={block.summary}
                    onChange={(e) => {
                      const nextBlocks = [...draft.about.blocks];
                      nextBlocks[idx] = { ...block, summary: e.target.value };
                      setDraft((prev) => ({
                        ...prev,
                        about: { ...prev.about, blocks: nextBlocks },
                      }));
                    }}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#06281c]"
                  />
                  <label className="mt-2 block text-[11px] font-medium text-slate-600">
                    Bullet Highlights (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={block.highlights.join('\n')}
                    onChange={(e) => {
                      const nextBlocks = [...draft.about.blocks];
                      nextBlocks[idx] = {
                        ...block,
                        highlights: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setDraft((prev) => ({
                        ...prev,
                        about: { ...prev.about, blocks: nextBlocks },
                      }));
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#06281c]"
                  />
                </div>
              ))}
            </div>
          ) : null}

          {activeTab === 'projects' ? (
            <div className="space-y-4">
              {draft.projects.items.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="space-y-3 rounded-xl border border-slate-200 bg-[#f4fbf7] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#047857]">
                      Project 0{idx + 1}
                    </p>
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={!proj.isPlaceholder}
                        onChange={(e) => {
                          const next = [...draft.projects.items];
                          next[idx] = {
                            ...proj,
                            isPlaceholder: !e.target.checked,
                            category: e.target.checked ? 'Web Platform' : 'Upcoming Slot',
                          };
                          setDraft((prev) => ({
                            ...prev,
                            projects: { ...prev.projects, items: next },
                          }));
                        }}
                      />
                      <span>Mark as Active Project</span>
                    </label>
                  </div>

                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => {
                      const next = [...draft.projects.items];
                      next[idx] = { ...proj, title: e.target.value };
                      setDraft((prev) => ({
                        ...prev,
                        projects: { ...prev.projects, items: next },
                      }));
                    }}
                    placeholder="Project Title"
                    className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#06281c]"
                  />

                  <textarea
                    rows={3}
                    value={proj.description}
                    onChange={(e) => {
                      const next = [...draft.projects.items];
                      next[idx] = { ...proj, description: e.target.value };
                      setDraft((prev) => ({
                        ...prev,
                        projects: { ...prev.projects, items: next },
                      }));
                    }}
                    placeholder="Project Description"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#06281c]"
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="url"
                      value={proj.liveDemoUrl}
                      onChange={(e) => {
                        const next = [...draft.projects.items];
                        next[idx] = { ...proj, liveDemoUrl: e.target.value };
                        setDraft((prev) => ({
                          ...prev,
                          projects: { ...prev.projects, items: next },
                        }));
                      }}
                      placeholder="Live Demo URL (optional)"
                      className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#06281c]"
                    />
                    <input
                      type="text"
                      value={proj.technologies.join(', ')}
                      onChange={(e) => {
                        const next = [...draft.projects.items];
                        next[idx] = {
                          ...proj,
                          technologies: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setDraft((prev) => ({
                          ...prev,
                          projects: { ...prev.projects, items: next },
                        }));
                      }}
                      placeholder="Technologies (comma-separated)"
                      className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#06281c]"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {activeTab === 'testimonials' ? (
            <div className="space-y-4">
              {draft.testimonials.slots.map((slot, idx) => (
                <div
                  key={slot.id}
                  className="space-y-3 rounded-xl border border-slate-200 bg-[#f4fbf7] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#047857]">{slot.slotLabel}</p>
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={slot.isPublished}
                        onChange={(e) => {
                          const next = [...draft.testimonials.slots];
                          next[idx] = { ...slot, isPublished: e.target.checked };
                          setDraft((prev) => ({
                            ...prev,
                            testimonials: { ...prev.testimonials, slots: next },
                          }));
                        }}
                      />
                      <span>Published Client Review</span>
                    </label>
                  </div>

                  <textarea
                    rows={3}
                    value={slot.placeholderQuote}
                    onChange={(e) => {
                      const next = [...draft.testimonials.slots];
                      next[idx] = { ...slot, placeholderQuote: e.target.value };
                      setDraft((prev) => ({
                        ...prev,
                        testimonials: { ...prev.testimonials, slots: next },
                      }));
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#06281c]"
                  />

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={slot.clientName}
                      onChange={(e) => {
                        const next = [...draft.testimonials.slots];
                        next[idx] = { ...slot, clientName: e.target.value };
                        setDraft((prev) => ({
                          ...prev,
                          testimonials: { ...prev.testimonials, slots: next },
                        }));
                      }}
                      placeholder="Verified Client Name"
                      className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#06281c]"
                    />
                    <input
                      type="text"
                      value={slot.clientRole}
                      onChange={(e) => {
                        const next = [...draft.testimonials.slots];
                        next[idx] = { ...slot, clientRole: e.target.value };
                        setDraft((prev) => ({
                          ...prev,
                          testimonials: { ...prev.testimonials, slots: next },
                        }));
                      }}
                      placeholder="Role / Business Name"
                      className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#06281c]"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {activeTab === 'contact' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#06281c]">
                    Phone / WhatsApp Display
                  </label>
                  <input
                    type="text"
                    value={draft.contact.phoneDisplay}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, phoneDisplay: e.target.value },
                      }))
                    }
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#06281c]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#06281c]">
                    WhatsApp Link
                  </label>
                  <input
                    type="url"
                    value={draft.contact.whatsappUrl}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, whatsappUrl: e.target.value },
                      }))
                    }
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#06281c]"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#06281c]">
                  Social Profile URLs
                </p>
                {draft.contact.socials.map((soc, idx) => (
                  <div key={soc.id} className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center">
                    <span className="text-xs font-medium text-slate-700">{soc.label}</span>
                    <input
                      type="url"
                      value={soc.url}
                      onChange={(e) => {
                        const next = [...draft.contact.socials];
                        next[idx] = { ...soc, url: e.target.value };
                        setDraft((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, socials: next },
                        }));
                      }}
                      placeholder="https://..."
                      className="min-h-[40px] rounded-lg border border-slate-300 px-3 py-2 text-xs text-[#06281c] sm:col-span-2"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#f4fbf7] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={handleCopyConfig}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Copied JSON</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Config</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onSave(draft);
              onClose();
            }}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-[#047857] px-5 py-2 text-sm font-semibold text-white hover:bg-[#059669]"
          >
            Save & Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
}

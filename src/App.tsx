import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ContentEditorModal } from './components/ContentEditorModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseAndProcess } from './components/WhyChooseAndProcess';
import { DEFAULT_SITE_CONFIG, type ProjectItem, type SiteConfig } from './data/siteConfig';

const STORAGE_KEY = 'ismail_digital_solutions_config_v3';

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SiteConfig>;
        const mergedSocials = DEFAULT_SITE_CONFIG.contact.socials.map((defSoc) => {
          const savedSoc = parsed.contact?.socials?.find((s) => s.id === defSoc.id);
          return savedSoc && savedSoc.url ? savedSoc : defSoc;
        });
        return {
          ...DEFAULT_SITE_CONFIG,
          ...parsed,
          brand: { ...DEFAULT_SITE_CONFIG.brand, ...parsed.brand },
          hero: { ...DEFAULT_SITE_CONFIG.hero, ...parsed.hero },
          about: { ...DEFAULT_SITE_CONFIG.about, ...parsed.about },
          projects: { ...DEFAULT_SITE_CONFIG.projects, ...parsed.projects },
          testimonials: { ...DEFAULT_SITE_CONFIG.testimonials, ...parsed.testimonials },
          contact: {
            ...DEFAULT_SITE_CONFIG.contact,
            ...parsed.contact,
            socials: mergedSocials,
          },
        };
      }
    } catch {
      // Fall back safely to default config
    }
    return DEFAULT_SITE_CONFIG;
  });

  const [selectedService, setSelectedService] = useState<string>(
    DEFAULT_SITE_CONFIG.services.items[0].title,
  );
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    document.title = `${config.brand.name} – ${config.brand.positioning}`;
  }, [config.brand.name, config.brand.positioning]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('#contact');
  };

  const handleInquireProject = (projectTitle: string) => {
    setSelectedService(`Similar to: ${projectTitle}`);
    scrollToSection('#contact');
  };

  const handleSaveConfig = (updated: SiteConfig) => {
    setConfig(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const serviceOptions = selectedService.startsWith('Similar to:')
    ? [
        ...config.services.items,
        {
          number: '08',
          title: selectedService,
          description: '',
          deliverables: '',
        },
      ]
    : config.services.items;

  return (
    <div className="min-h-screen bg-[#f4fbf7] text-[#06281c]">
      <Navbar
        brandName={config.brand.name}
        onHireClick={() => scrollToSection('#contact')}
      />

      <main>
        <Hero
          brand={config.brand}
          hero={config.hero}
          onExploreClick={() => scrollToSection('#projects')}
          onHireClick={() => scrollToSection('#contact')}
        />

        <AboutSection about={config.about} brand={config.brand} />

        <ServicesSection
          services={config.services}
          onSelectService={handleSelectService}
        />

        <ProjectsSection
          projects={config.projects}
          onOpenProject={(proj) => setActiveProject(proj)}
          onInquireProject={handleInquireProject}
        />

        <WhyChooseAndProcess
          whyChooseMe={config.whyChooseMe}
          workProcess={config.workProcess}
        />

        <TestimonialsSection
          testimonials={config.testimonials}
          onOpenEditor={() => setIsEditorOpen(true)}
        />

        <ContactSection
          contact={config.contact}
          services={serviceOptions}
          preselectedService={selectedService}
        />
      </main>

      <Footer
        config={config}
        onOpenEditor={() => setIsEditorOpen(true)}
      />

      <FloatingWhatsApp whatsappUrl={config.contact.whatsappUrl} />

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={handleInquireProject}
      />

      <ContentEditorModal
        isOpen={isEditorOpen}
        config={config}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
        onClose={() => setIsEditorOpen(false)}
      />
    </div>
  );
}

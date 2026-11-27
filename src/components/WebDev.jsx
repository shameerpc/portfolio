import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiExternalLink,
  FiChevronLeft,
  FiChevronRight,
  FiCheckCircle,
  FiLock,
  FiLayers,
  FiX,
} from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { SectionTitle } from './ui/SectionTitle';
import { GlassCard } from './ui/GlassCard';
import { Reveal } from './ui/Reveal';
import { cyberAudio } from '../utils/cyberAudio';
import { trackEvent } from '../utils/analytics';
import { GITHUB_URL } from '../utils/siteConfig';
import { useLanguage } from '../i18n';
import { useGame } from '../context';
import TiltCard from './extras/TiltCard';

const projects = [
  {
    id: 'value-fm',
    title: 'Value FM Operations Platform',
    category: 'Enterprise SaaS · Qatar & UAE',
    filterTags: ['Full-Stack (MERN)', 'Node.js / Backend', 'React / Next.js'],
    live: 'https://valuefm.com.qa',
    repoType: 'enterprise',
    repoLabel: 'Private Repo / NDA',
    problem: 'Facility operations had dispatch bottlenecks, manual paperwork, and SLA reporting delays.',
    solution: 'MERN platform with Redis caching, real-time ticket dispatch via Socket.IO, and automated SLA reporting.',
    result: 'Real-time dispatch dashboards and automated SLA compliance across Qatar/Dubai facilities.',
    architectureBullets: [
      'REST API design',
      'Redis caching',
      'MongoDB aggregation for SLA reports',
      'Socket.IO real-time dispatch',
      'Role-scoped routes',
    ],
    stack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Socket.IO', 'Tailwind CSS'],
    images: ['/images/webdev/valufm1.png', '/images/webdev/valuefm2.png'],
  },
  {
    id: 'al-shareef',
    title: 'Al Shareef Holding Group Portal',
    category: 'Multi-Division Corporate CMS · Qatar',
    filterTags: ['Full-Stack (MERN)', 'Node.js / Backend', 'React / Next.js'],
    live: 'https://alshareef.com.qa',
    repoType: 'enterprise',
    repoLabel: 'Private Repo / NDA',
    problem: 'Multi-division group needed a unified secure CMS.',
    solution: 'RBAC + JWT secured portal with division-scoped routing and webhooks.',
    result: 'Unified management across commercial divisions.',
    architectureBullets: [
      'Granular RBAC matrices',
      'JWT middleware',
      'Division-scoped data access',
      'Webhook event pipeline',
      'MongoDB schema design',
    ],
    stack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'RBAC', 'JWT', 'Webhooks'],
    images: ['/images/webdev/alshareefholding.png', '/images/webdev/alshareef2.png'],
  },
  {
    id: 'crm-dashboard',
    title: 'CRM Dashboard',
    category: 'SaaS Admin · Frontend / Full-Stack',
    filterTags: ['React / Next.js'],
    live: 'https://crm-dashboard-pi-lemon.vercel.app',
    repoType: 'private',
    repoLabel: 'Private Project',
    problem: 'Admin workflows needed typed, fast data-heavy UI.',
    solution: 'Typed Next.js dashboard with TanStack Query caching and a shadcn/ui component system.',
    result: 'Streamlined CRM administration workflows.',
    architectureBullets: [
      'TypeScript domain types',
      'Server/client data boundaries',
      'TanStack Query cache invalidation',
      'Reusable UI primitives',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query'],
    images: ['/images/webdev/crm-dashboard-preview.svg'],
  },
  {
    id: 'moestay',
    title: 'Moestay Travel Admin Dashboard',
    category: 'Travel Operations Admin',
    filterTags: ['Full-Stack (MERN)', 'React / Next.js'],
    live: 'https://moestay-admin.netlify.app/dashboard',
    repoType: 'github',
    githubUrl: GITHUB_URL,
    architectureBullets: [
      'Redux Toolkit slices for inventory/bookings',
      'REST API contracts',
      'Responsive analytics views',
    ],
    stack: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'REST APIs'],
    images: ['/images/webdev/moestay.png', '/images/webdev/moestay2.png', '/images/webdev/moestay3.png'],
  },
  {
    id: 'my-thoughts-hub',
    title: 'MyThoughtsHub Editorial Platform',
    category: 'Editorial / Publishing Platform',
    filterTags: ['Full-Stack (MERN)', 'Node.js / Backend', 'React / Next.js'],
    live: 'https://mythoughtshub.vercel.app',
    repoType: 'github',
    githubUrl: GITHUB_URL,
    architectureBullets: [
      'JWT auth flows',
      'Author/editor roles',
      'MongoDB article/comment models',
      'SEO-friendly rendering',
    ],
    stack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'JWT Auth'],
    images: ['/images/webdev/mythoughts.png', '/images/webdev/mythoughtshub2.png'],
  },
  {
    id: 'urban-vault',
    title: 'Urban Vault — WhatsApp Mini Store',
    category: 'E-Commerce Demo',
    filterTags: ['E-Commerce', 'React / Next.js'],
    live: 'https://urban-vault-five.vercel.app/',
    repoType: 'private',
    repoLabel: 'Private Project / Demo',
    architectureBullets: [
      'Product catalogue data model',
      'Client-side cart reducer/state',
      'WhatsApp deep-link query construction with product context',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Cart State', 'WhatsApp Deep Links'],
    images: [
      '/images/webdev/AdobeExpressPhotos_2d03b32c0f7344a2a8ba7c7d1ede762d_CopyEdited.png',
      '/images/webdev/AdobeExpressPhotos_7ea2fbea11ec4c329524bb5d2006d956_CopyEdited.png',
      '/images/webdev/AdobeExpressPhotos_ae29b7161c4b48a6b5a722bde00a85a8_CopyEdited.png',
    ],
  },
];

const filterOptions = ['All', 'Full-Stack (MERN)', 'Node.js / Backend', 'React / Next.js', 'E-Commerce'];

function ProjectCarousel({ images, title, onInteract }) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    cyberAudio.playSoftClick?.();
    onInteract?.();
    setCurrent((c) => (c + 1) % images.length);
  }, [images.length, onInteract]);

  const prev = useCallback(() => {
    cyberAudio.playSoftClick?.();
    onInteract?.();
    setCurrent((c) => (c - 1 + images.length) % images.length);
  }, [images.length, onInteract]);

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0D18] group">
      <AnimatePresence mode="wait">
        <motion.picture
          key={images[current]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="w-full h-full block"
        >
          {/\.(png|jpg|jpeg)$/.test(images[current]) && (
            <source
              srcSet={images[current].replace(/\.(png|jpg|jpeg)$/, '.webp')}
              type="image/webp"
            />
          )}
          <img
            src={images[current]}
            alt={`${title} screenshot ${current + 1}`}
            loading="lazy"
            decoding="async"
            width="1280"
            height="800"
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              e.currentTarget.src = '/images/webdev/valufm1.png';
            }}
          />
        </motion.picture>
      </AnimatePresence>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute start-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#070A12]/80 hover:bg-[#D4AF37] text-white hover:text-[#070A12] border border-white/10 opacity-0 group-hover:opacity-100 transition-all z-20 cursor-pointer"
            aria-label="Previous Slide"
          >
            <FiChevronLeft size={16} className="rtl:rotate-180" />
          </button>
          <button
            onClick={next}
            className="absolute end-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#070A12]/80 hover:bg-[#D4AF37] text-white hover:text-[#070A12] border border-white/10 opacity-0 group-hover:opacity-100 transition-all z-20 cursor-pointer"
            aria-label="Next Slide"
          >
            <FiChevronRight size={16} className="rtl:rotate-180" />
          </button>
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 bg-black/60 px-2.5 py-1 rounded-full">
            {images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === current ? 'w-4 bg-[#D4AF37]' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function WebDev() {
  const { t } = useLanguage();
  const { playerClass, unlockAchievement } = useGame();
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const closeButtonRef = useRef(null);

  const isDevClass = playerClass === 'developer';

  const filterLabels = {
    All: t('work.filterAll', 'All'),
    'Full-Stack (MERN)': t('work.filterFullStackMern', 'Full-Stack (MERN)'),
    'Node.js / Backend': t('work.filterNodeBackend', 'Node.js / Backend'),
    'React / Next.js': t('work.filterReactNext', 'React / Next.js'),
    'E-Commerce': t('work.filterEcommerce', 'E-Commerce'),
  };

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.filterTags.includes(activeFilter));

  const handleInteraction = () => {
    unlockAchievement('explorer');
  };

  const closeArchitecture = useCallback(() => {
    setActiveProject(null);
  }, []);

  const openArchitecture = (project) => {
    cyberAudio.playSoftClick?.();
    handleInteraction();
    setActiveProject(project);
  };

  // Escape to close, backdrop close (on the wrapper), and initial focus on the
  // close button keep the architecture drawer keyboard accessible.
  useEffect(() => {
    if (!activeProject) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeArchitecture();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (typeof previouslyFocused?.focus === 'function') previouslyFocused.focus();
    };
  }, [activeProject, closeArchitecture]);

  return (
    <section className="relative py-28 bg-[#070A12] border-t border-white/5 overflow-hidden scroll-mt-28" id="projects">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow={t('work.badge', 'Selected Work')}
            title={
              <>
                Production Web Platforms &{' '}
                <span className={isDevClass ? 'cyan-gradient-text' : 'gold-gradient-text'}>
                  Enterprise Solutions
                </span>
              </>
            }
            subtitle={t('work.subtitle', 'Real case studies deployed for commercial organizations in Qatar, the UAE, and global markets.')}
          />
        </Reveal>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {filterOptions.map((f) => (
            <button
              key={f}
              onClick={() => {
                cyberAudio.playSoftClick?.();
                setActiveFilter(f);
                handleInteraction();
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold transition-all duration-200 border cursor-pointer ${
                activeFilter === f
                  ? isDevClass
                    ? 'bg-[#22D3EE] text-[#070A12] border-[#22D3EE] shadow-sm font-bold'
                    : 'bg-[#D4AF37] text-[#070A12] border-[#D4AF37] shadow-sm'
                  : 'bg-[#0E1320] border-white/10 text-[#9AA4BC] hover:text-[#F4F6FB]'
              }`}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>

        {/* Case Studies List */}
        <div className="space-y-12">
          {filteredProjects.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.1}>
              <TiltCard maxTilt={5}>
                <GlassCard
                  className={`p-6 sm:p-8 rounded-3xl group relative overflow-hidden transition-all duration-300 ${
                    isDevClass
                      ? 'border-[#22D3EE]/50 shadow-[0_0_35px_rgba(34,211,238,0.2)]'
                      : 'border-white/10'
                  }`}
                  glow={isDevClass ? 'cyan' : 'gold'}
                >
                  {/* Hover Stamp: "Mission complete ✓" */}
                  <div className="absolute top-4 end-4 z-20 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981] text-[11px] font-mono font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1 shadow-sm">
                    <FiCheckCircle size={12} />
                    <span>{t('work.missionComplete', 'Mission complete ✓')}</span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Browser Mockup Visual (6 cols) */}
                    <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/10 bg-[#0E1320] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                      {/* Simulated Browser Chrome Bar */}
                      <div className="px-4 py-2.5 bg-[#141A2B] border-b border-white/10 flex items-center justify-between text-xs font-mono text-[#9AA4BC]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF3D8B]/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/70" />
                          <span className="ms-2 text-[11px] text-[#9AA4BC] truncate max-w-[200px]">
                            https://{new URL(p.live).hostname}
                          </span>
                        </div>
                      </div>

                      <ProjectCarousel images={p.images} title={p.title} onInteract={handleInteraction} />
                    </div>

                    {/* Case Study Details (6 cols) */}
                    <div className="lg:col-span-6 space-y-4 text-start">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-mono font-bold uppercase tracking-wider ${isDevClass ? 'text-[#22D3EE]' : 'text-[#D4AF37]'}`}>
                          {p.category}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold font-heading text-white">
                        {p.title}
                      </h3>

                      {/* Problem -> Solution -> Result (where published) */}
                      {(p.problem || p.solution || p.result) && (
                        <div className="space-y-2.5 text-xs sm:text-sm font-sans pt-1">
                          {p.problem && (
                            <div className="p-3 rounded-xl bg-[#070A12]/80 border border-white/5 space-y-1">
                              <span className="text-[10px] font-mono font-bold uppercase text-[#FF3D8B] tracking-wider block">
                                {t('work.problem', 'Challenge')}
                              </span>
                              <p className="text-[#9AA4BC] leading-relaxed">{p.problem}</p>
                            </div>
                          )}

                          {p.solution && (
                            <div className="p-3 rounded-xl bg-[#070A12]/80 border border-white/5 space-y-1">
                              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider block ${isDevClass ? 'text-[#22D3EE]' : 'text-[#D4AF37]'}`}>
                                {t('work.solution', 'Architecture')}
                              </span>
                              <p className="text-[#9AA4BC] leading-relaxed">{p.solution}</p>
                            </div>
                          )}

                          {p.result && (
                            <div className="p-3 rounded-xl bg-[#10B981]/5 border border-[#10B981]/20 space-y-1">
                              <span className="text-[10px] font-mono font-bold uppercase text-[#10B981] tracking-wider block">
                                {t('work.outcome', 'Impact')}
                              </span>
                              <p className="text-[#cbd5e1] leading-relaxed">{p.result}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {p.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-[#141A2B] border border-white/10 text-[11px] font-mono text-[#F4F6FB]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Architecture Drawer Trigger */}
                      <button
                        type="button"
                        onClick={() => openArchitecture(p)}
                        aria-haspopup="dialog"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141A2B]/80 hover:bg-[#1A2238] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-xs font-heading font-semibold text-[#F5E6A8] transition-all cursor-pointer"
                      >
                        <FiLayers size={14} className="shrink-0" />
                        <span>{t('work.architectureHighlights', 'Architecture & Backend Highlights')}</span>
                      </button>

                      {/* Action CTAs: Live Site + Code Transparency */}
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            cyberAudio.playSoftClick?.();
                            handleInteraction();
                            trackEvent('project_live_click', { project: p.title });
                          }}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-semibold text-xs transition-all ${
                            isDevClass
                              ? 'bg-[#22D3EE] text-[#070A12] hover:bg-[#67E8F9] shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                              : 'bg-gradient-to-r from-[#D4AF37] to-[#F5E6A8] text-[#070A12] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                          }`}
                        >
                          <span>{t('work.visitSite', 'Visit live site')}</span>
                          <FiExternalLink size={13} />
                        </a>

                        {p.repoType === 'github' ? (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              cyberAudio.playSoftClick?.();
                              handleInteraction();
                              trackEvent('github_click', { project: p.title });
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141A2B] hover:bg-[#1A2238] border border-white/10 hover:border-[#D4AF37]/50 text-xs font-heading font-medium text-[#F4F6FB] hover:text-[#F5E6A8] transition-all shadow-sm"
                            title="Inspect repository on GitHub"
                          >
                            <FaGithub size={13} className="text-[#9AA4BC]" />
                            <span>View Code (GitHub)</span>
                          </a>
                        ) : (
                          <div
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0E1320] border border-white/10 text-[11px] font-mono text-[#9AA4BC]"
                            title={p.repoLabel}
                          >
                            <FiLock size={12} className="text-[#D4AF37] shrink-0" />
                            <span>{p.repoLabel}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Architecture & Backend Highlights Drawer */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeArchitecture}
            className="fixed inset-0 z-[60] bg-[#070A12]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`architecture-title-${activeProject.id}`}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0E1320] border border-[#D4AF37]/30 shadow-2xl p-6 sm:p-8"
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeArchitecture}
                aria-label="Close architecture highlights"
                className="absolute top-4 end-4 z-20 p-2 rounded-full bg-[#141A2B] hover:bg-[#1A2238] text-[#F4F6FB] hover:text-[#F5E6A8] border border-white/10 transition-colors cursor-pointer"
              >
                <FiX size={18} />
              </button>

              <div className="pe-10 space-y-1">
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isDevClass ? 'text-[#22D3EE]' : 'text-[#D4AF37]'}`}>
                  {t('work.architectureEyebrow', 'Architecture & Backend Highlights')}
                </span>
                <h3
                  id={`architecture-title-${activeProject.id}`}
                  className="text-xl sm:text-2xl font-bold font-heading text-white"
                >
                  {activeProject.title}
                </h3>
                <p className="text-xs font-mono text-[#9AA4BC]">{activeProject.category}</p>
              </div>

              <ul className="mt-6 space-y-2.5">
                {activeProject.architectureBullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#070A12]/80 border border-white/5"
                  >
                    <FiCheckCircle
                      size={15}
                      className={`mt-0.5 shrink-0 ${isDevClass ? 'text-[#22D3EE]' : 'text-[#D4AF37]'}`}
                    />
                    <span className="text-sm font-sans text-[#cbd5e1] leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>

              {activeProject.repoType !== 'github' && (
                <p className="mt-6 pt-4 border-t border-white/10 text-xs font-sans text-[#9AA4BC] leading-relaxed">
                  Architecture overview only — source code and client-confidential implementation details are not published.
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

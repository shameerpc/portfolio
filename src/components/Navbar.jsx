import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FiVolume2, FiVolumeX, FiMenu, FiX, FiDownload, FiGithub } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { cyberAudio } from '../utils/cyberAudio';
import { useLanguage } from '../i18n';
import { usePortfolioMode } from '../context';
import { trackEvent } from '../utils/analytics';
import { CV_PATH, GITHUB_URL, whatsappUrl } from '../utils/siteConfig';

// Rendered section IDs used by both the nav links and the scroll-spy.
const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'projects',
  'services',
  'creative',
  'skills',
  'contact',
];

export default function Navbar() {
  const { t } = useLanguage();
  const { isEngineer, setMode } = usePortfolioMode();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [audioMuted, setAudioMuted] = useState(cyberAudio.isMuted());

  const navLinks = isEngineer
    ? [
        { label: 'Home', href: '#home', id: 'home' },
        { label: 'About', href: '#about', id: 'about' },
        { label: 'Experience', href: '#experience', id: 'experience' },
        { label: 'Projects', href: '#projects', id: 'projects' },
        { label: 'Skills', href: '#skills', id: 'skills' },
        { label: 'Contact', href: '#contact', id: 'contact' },
      ]
    : [
        { label: 'Home', href: '#home', id: 'home' },
        { label: 'About', href: '#about', id: 'about' },
        { label: 'Experience', href: '#experience', id: 'experience' },
        { label: 'Projects', href: '#projects', id: 'projects' },
        { label: 'Services', href: '#services', id: 'services' },
        { label: 'Creative', href: '#creative', id: 'creative' },
        { label: 'Skills', href: '#skills', id: 'skills' },
        { label: 'Contact', href: '#contact', id: 'contact' },
      ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy based on each section's position relative to the fixed header.
  useEffect(() => {
    let frame = null;
    const HEADER_OFFSET = 120;

    const updateActiveSection = () => {
      frame = null;
      let current = SECTION_IDS[0];

      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        if (section.getBoundingClientRect().top <= HEADER_OFFSET) current = id;
      });

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isEngineer]);

  const handleAudioToggle = () => {
    const isNowMuted = cyberAudio.toggleMute();
    setAudioMuted(isNowMuted);
    if (!isNowMuted) cyberAudio.playCoin();
  };

  const handleCvDownload = () => {
    cyberAudio.playCoin();
    trackEvent('cv_download', { source: 'navbar' });
  };

  const handleWhatsAppClick = () => {
    cyberAudio.playSoftClick();
    trackEvent('whatsapp_click', { source: 'navbar' });
  };

  const handleModeChange = (nextMode) => {
    cyberAudio.playSoftClick?.();
    setMode(nextMode);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 font-sans ${
          scrolled
            ? 'bg-[#070A12]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.6)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 flex items-center justify-between gap-1.5 xl:gap-2">
          <a
            href="#home"
            onClick={() => cyberAudio.playSoftClick()}
            className="flex items-center gap-2 xl:gap-3 group focus:outline-none shrink-0"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-[#0E1320] border border-[#D4AF37]/30 shadow-[0_0_15px_rgba(212,175,55,0.15)] group-hover:border-[#D4AF37] transition-all duration-200">
              <span className="text-[#D4AF37] font-orbitron font-black text-sm tracking-wider">SP</span>
            </div>
            <div className="hidden xl:flex flex-col">
              <span className="font-heading font-bold text-sm tracking-wide text-[#F4F6FB] group-hover:text-[#F5E6A8] transition-colors">
                Shamseer PC
              </span>
              <span className="text-[10px] font-mono text-[#9AA4BC] tracking-wider uppercase">
                {t('hero.role', 'Full-Stack Software Developer')}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0 xl:gap-0.5 bg-[#0E1320]/70 border border-white/10 px-1 xl:px-1.5 py-1 rounded-full backdrop-blur-md"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onMouseEnter={() => cyberAudio.playHover?.()}
                onClick={() => cyberAudio.playSoftClick?.()}
                aria-current={activeSection === link.id ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 text-[10px] xl:text-[11px] font-heading font-medium tracking-wide px-1 xl:px-2 py-1 rounded-full transition-all duration-200 ${
                  activeSection === link.id
                    ? 'text-[#070A12] bg-[#D4AF37] font-bold shadow-[0_2px_10px_rgba(212,175,55,0.3)]'
                    : 'text-[#9AA4BC] hover:text-[#F4F6FB] hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center justify-end gap-1 xl:gap-1.5 shrink-0">
            {/* Single-line audience switcher */}
            <div
              role="group"
              aria-label="Portfolio mode"
              className="flex items-center flex-nowrap gap-0 p-0.5 rounded-full bg-[#0E1320] border border-white/10"
            >
              <button
                type="button"
                onClick={() => handleModeChange('engineer')}
                aria-pressed={isEngineer}
                className={`whitespace-nowrap shrink-0 px-1.5 xl:px-2 py-1 rounded-full text-[10px] xl:text-[11px] font-heading font-semibold transition-all ${
                  isEngineer
                    ? 'bg-[#22D3EE] text-[#070A12] shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                    : 'text-[#9AA4BC] hover:text-white'
                }`}
              >
                Engineering
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('freelance')}
                aria-pressed={!isEngineer}
                className={`whitespace-nowrap shrink-0 px-1.5 xl:px-2 py-1 rounded-full text-[10px] xl:text-[11px] font-heading font-semibold transition-all ${
                  !isEngineer
                    ? 'bg-[#D4AF37] text-[#070A12] shadow-[0_0_12px_rgba(212,175,55,0.25)]'
                    : 'text-[#9AA4BC] hover:text-white'
                }`}
              >
                Studio
              </button>
            </div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('github_click', { profile: 'Shamseer PC' })}
              className="hidden xl:inline-flex p-1.5 rounded-full bg-[#0E1320] border border-white/10 text-[#9AA4BC] hover:text-white hover:border-[#D4AF37]/50 transition-all"
              aria-label="GitHub profile"
            >
              <FiGithub size={15} />
            </a>

            <button
              onClick={handleAudioToggle}
              className={`hidden xl:inline-flex p-1.5 rounded-full border text-xs transition-all cursor-pointer ${
                !audioMuted
                  ? 'border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#D4AF37]'
                  : 'border-white/10 bg-[#0E1320] text-[#9AA4BC] hover:text-[#F4F6FB]'
              }`}
              title={audioMuted ? 'Turn Sound ON' : 'Turn Sound OFF'}
              aria-label="Toggle Audio SFX"
            >
              {!audioMuted ? <FiVolume2 size={15} /> : <FiVolumeX size={15} />}
            </button>

            <a
              href={whatsappUrl('Hello Shamseer, I would like to discuss a project or a full-time role.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="p-1.5 xl:p-2 rounded-full bg-[#10B981]/15 hover:bg-[#10B981] text-[#10B981] hover:text-[#070A12] border border-[#10B981]/40 transition-all duration-200"
              title="Chat on WhatsApp (+91 7012819002)"
              aria-label="Chat on WhatsApp"
            >
              <FaWhatsapp size={16} />
            </a>

            <a
              href={CV_PATH}
              download="Shamseer_PC_Resume.pdf"
              onClick={handleCvDownload}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-full bg-gradient-to-r from-[#F5E6A8] via-[#D4AF37] to-[#C59B27] text-[#070A12] font-heading font-bold text-[11px] xl:text-xs shadow-[0_4px_18px_rgba(212,175,55,0.25)] hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)] transition-all"
            >
              <FiDownload size={13} />
              <span>CV</span>
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2 shrink-0">
            <a
              href={whatsappUrl('Hello Shamseer, I would like to discuss a project or a full-time role.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="p-2 bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 rounded-full"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={16} />
            </a>
            <button
              onClick={() => {
                cyberAudio.playSoftClick?.();
                setMobileOpen(!mobileOpen);
              }}
              className="p-2 bg-[#0E1320] border border-white/10 text-[#F4F6FB] rounded-full"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F5E6A8] to-[#D4AF37] origin-left"
          style={{ scaleX }}
        />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-30 bg-[#070A12]/95 border-b border-white/10 p-6 backdrop-blur-2xl md:hidden space-y-4"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-heading font-medium ${
                    activeSection === link.id
                      ? 'bg-[#D4AF37]/15 text-[#F5E6A8]'
                      : 'bg-white/5 text-[#cbd5e1] hover:text-white hover:bg-[#D4AF37]/15'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-2 border-t border-white/10">
              <div className="text-[11px] font-mono text-[#94a3b8] mb-2 uppercase">
                View this portfolio as
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleModeChange('engineer')}
                  className={`whitespace-nowrap px-3 py-2 rounded-xl border text-xs font-heading font-semibold ${
                    isEngineer
                      ? 'bg-[#22D3EE]/15 border-[#22D3EE] text-[#67E8F9]'
                      : 'bg-white/5 border-white/10 text-[#94a3b8]'
                  }`}
                >
                  Engineering
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('freelance')}
                  className={`whitespace-nowrap px-3 py-2 rounded-xl border text-xs font-heading font-semibold ${
                    !isEngineer
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F5E6A8]'
                      : 'bg-white/5 border-white/10 text-[#94a3b8]'
                  }`}
                >
                  Studio
                </button>
              </div>
            </div>

            <a
              href={CV_PATH}
              download="Shamseer_PC_Resume.pdf"
              onClick={() => {
                handleCvDownload();
                setMobileOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#F5E6A8] via-[#D4AF37] to-[#C59B27] text-[#070A12] font-heading font-bold text-xs flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <FiDownload />
              <span>Download Resume (PDF)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

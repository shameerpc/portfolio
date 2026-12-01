import { useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiGithub, FiServer } from 'react-icons/fi';
import { FaWhatsapp, FaReact, FaNodeJs } from 'react-icons/fa';
import { SiMongodb, SiTypescript } from 'react-icons/si';
import { cyberAudio } from '../utils/cyberAudio';
import { Button } from './ui/Button';
import { usePortfolioMode } from '../context';
import HiddenCoin from './extras/HiddenCoin';
import MagneticButton from './extras/MagneticButton';
import { trackEvent } from '../utils/analytics';
import { CV_PATH, GITHUB_URL, whatsappUrl } from '../utils/siteConfig';

const engineeringChips = [
  { name: 'React.js', icon: <FaReact className="text-[#22D3EE]" aria-hidden="true" />, pos: 'top-2 -start-6 sm:-start-8' },
  { name: 'Node.js', icon: <FaNodeJs className="text-[#10B981]" aria-hidden="true" />, pos: 'top-1/3 -end-6 sm:-end-8' },
  { name: 'MongoDB', icon: <SiMongodb className="text-[#10B981]" aria-hidden="true" />, pos: 'bottom-24 -start-6 sm:-start-8' },
  { name: 'TypeScript', icon: <SiTypescript className="text-[#3b82f6]" aria-hidden="true" />, pos: '-bottom-3 end-8' },
  { name: 'Express', icon: <FiServer className="text-[#F5E6A8]" aria-hidden="true" />, pos: 'bottom-8 -end-4 sm:-end-6' },
];

const metrics = [
  { value: '2+ Years', label: 'Production Experience' },
  { value: '40+', label: 'RESTful APIs Built' },
  { value: '35%', label: 'Faster MongoDB Queries' },
  { value: '4+', label: 'Production Platforms' },
];

const engineeringPlatforms = [
  { name: 'Value FM', domain: 'Facility operations · Qatar & UAE' },
  { name: 'Al Shareef Holding', domain: 'Corporate portal · Qatar' },
  { name: 'Moestay', domain: 'Travel administration' },
  { name: 'MyThoughtsHub', domain: 'Editorial publishing' },
];

const freelanceDeliveries = [
  { name: 'Web & SaaS', domain: 'Full-stack product builds' },
  { name: 'Urban Vault', domain: 'WhatsApp Mini Store · E-commerce' },
  { name: 'Reign Beauty Bar', domain: 'Salon & recruitment posters' },
  { name: 'SM Travels', domain: 'Intercity booking campaign' },
];

// Total entrance stays under 0.8s: 0.42s duration + max 0.34s stagger delay.
function HeroReveal({ children, delay = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const { isFreelance } = usePortfolioMode();
  const shouldReduceMotion = useReducedMotion();
  const platforms = isFreelance ? freelanceDeliveries : engineeringPlatforms;

  const handleMouseMove = useCallback(() => {
    // Reserved for the subtle ambient interaction layer; no state update means
    // no per-mousemove re-render on the critical first paint path.
  }, []);

  const headline = isFreelance ? (
    <>
      Web apps, SaaS &amp; e-commerce —{' '}
      <span className="gold-gradient-text">built with an engineer&apos;s discipline.</span>
    </>
  ) : (
    <>
      Full-Stack Software Developer —{' '}
      <span className="gold-gradient-text">MERN · Node.js · React.js · Express · MongoDB</span>
    </>
  );

  const tagline = isFreelance
    ? 'From brief to launch: product engineering, WhatsApp commerce and creative packages for clients across the GCC, India and remote teams.'
    : 'I design and ship production web platforms — typed APIs, secure auth, fast React interfaces and optimized MongoDB data layers — for teams in India, the GCC and remote.';

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#070A12] scroll-mt-28"
    >
      <div className="absolute top-1/4 start-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 end-1/4 w-[450px] h-[450px] bg-[#22D3EE]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-7 text-start">
            <HeroReveal delay={0} className="flex items-center gap-3">
              <div className="inline-flex items-start gap-2.5 max-w-full min-w-0 px-3.5 py-1.5 rounded-full bg-[#0E1320] border border-[#D4AF37]/30 text-[11px] sm:text-xs font-mono text-[#D4AF37] shadow-[0_2px_12px_rgba(212,175,55,0.12)]">
                <span className="w-2 h-2 mt-1 rounded-full bg-[#10B981] animate-pulse shrink-0" />
                <span className="leading-snug">
                  Immediate Joiner · Open to Full-Time Roles in India (Bengaluru / Kerala), GCC (Dubai
                  / Qatar) &amp; Remote
                </span>
              </div>
              <HiddenCoin id="coin-hero" />
            </HeroReveal>

            <HeroReveal delay={0.06} className="space-y-3">
              <div className="text-xs sm:text-sm font-mono font-bold tracking-wider text-[#D4AF37] uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                <span>
                  {isFreelance
                    ? 'Freelance & Client Services · Web / SaaS / E-commerce / Creative'
                    : 'Software Engineering · MERN Stack'}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black font-heading tracking-tight text-[#F4F6FB] leading-[1.18] max-w-4xl">
                {headline}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <p className="text-base sm:text-lg text-[#9AA4BC] font-sans font-normal leading-relaxed max-w-2xl">
                {tagline}
              </p>
            </HeroReveal>

            <div className="flex flex-wrap items-center gap-2 lg:gap-1.5 xl:gap-2.5 pt-1">
              <HeroReveal delay={0.16} className="shrink-0">
                <MagneticButton className="shrink-0">
                  <Button
                    as="a"
                    href="#projects"
                    variant="primary"
                    size="md"
                    className="shrink-0 lg:gap-1 lg:px-2.5 lg:py-1.5 lg:text-[10px] xl:gap-2 xl:px-3.5 xl:py-2 xl:text-xs"
                    onClick={() => cyberAudio.playSoftClick?.()}
                    iconRight={<FiArrowRight className="text-xs rtl:rotate-180" />}
                  >
                    View Projects
                  </Button>
                </MagneticButton>
              </HeroReveal>

              <HeroReveal delay={0.19} className="shrink-0">
                <Button
                  as="a"
                  href={CV_PATH}
                  download="Shamseer_PC_Resume.pdf"
                  variant="glass"
                  size="md"
                  className="shrink-0 lg:gap-1 lg:px-2.5 lg:py-1.5 lg:text-[10px] xl:gap-2 xl:px-3.5 xl:py-2 xl:text-xs"
                  onClick={() => {
                    cyberAudio.playCoin?.();
                    trackEvent('cv_download', { source: 'hero' });
                  }}
                  icon={<FiDownload className="text-sm text-[#D4AF37]" />}
                >
                  <span>Download Resume (PDF)</span>
                </Button>
              </HeroReveal>

              <HeroReveal delay={0.22} className="shrink-0">
                <Button
                  as="a"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="cyan"
                  size="md"
                  className="shrink-0 lg:gap-1 lg:px-2.5 lg:py-1.5 lg:text-[10px] xl:gap-2 xl:px-3.5 xl:py-2 xl:text-xs"
                  onClick={() => trackEvent('github_click', { profile: 'Shamseer PC' })}
                  icon={<FiGithub className="text-sm" />}
                >
                  GitHub
                </Button>
              </HeroReveal>

              <HeroReveal delay={0.25} className="shrink-0">
                <Button
                  as="a"
                  href={whatsappUrl(
                    'Hello Shamseer, I would like to discuss a full-time role or a project.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="md"
                  className="shrink-0 lg:gap-1 lg:px-2.5 lg:py-1.5 lg:text-[10px] xl:gap-2 xl:px-3.5 xl:py-2 xl:text-xs"
                  onClick={() => {
                    cyberAudio.playSoftClick?.();
                    trackEvent('whatsapp_click', { source: 'hero' });
                  }}
                  icon={<FaWhatsapp className="text-base" />}
                >
                  WhatsApp / Contact
                </Button>
              </HeroReveal>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="text-[11px] font-mono text-[#9AA4BC] uppercase tracking-wider">
                {isFreelance ? 'Selected client deliveries' : 'Production platforms delivered'}
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs font-heading font-semibold text-[#F4F6FB]/85">
                {platforms.map((platform) => (
                  <div
                    key={platform.name}
                    className="px-3 py-1.5 rounded-lg bg-[#0E1320]/80 border border-white/5"
                  >
                    <span className="text-[#F5E6A8]">{platform.name}</span>
                    <span className="ms-2 text-[10px] font-mono text-[#9AA4BC] hidden sm:inline">
                      {platform.domain}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {metrics.map((metric, idx) => (
                  <HeroReveal
                    key={metric.label}
                    delay={0.24 + idx * 0.03}
                    className="p-3 rounded-xl bg-[#0E1320]/60 border border-white/5"
                  >
                    <div className="text-lg sm:text-xl font-black font-heading text-[#F4F6FB]">
                      {metric.value}
                    </div>
                    <div className="text-[11px] font-mono text-[#9AA4BC]">{metric.label}</div>
                  </HeroReveal>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <HeroReveal
              delay={0.1}
              className="relative w-[280px] sm:w-[340px] xl:w-[380px] aspect-square"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#D4AF37]/20 via-[#F5E6A8]/10 to-transparent blur-2xl pointer-events-none" />
              <div className="absolute inset-0 rounded-full border border-[#D4AF37]/25 animate-spin-slow pointer-events-none" />

              <div className="relative w-full h-full rounded-full p-2.5 bg-gradient-to-b from-[#D4AF37]/40 via-white/5 to-[#0E1320] shadow-[0_0_50px_rgba(212,175,55,0.2)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#0A0D18] relative">
                  <picture>
                    <source srcSet="/images/about/shamseer-photo.webp" type="image/webp" />
                    <img
                      src="/images/about/shamseer-photo.jpg"
                      alt="Shamseer PC — Full-Stack Software Developer"
                      width="400"
                      height="400"
                      decoding="async"
                      fetchPriority="high"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.src = '/images/about/profile.jpg';
                      }}
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/80 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {engineeringChips.map((chip, idx) => {
                const chipContent = (
                  <>
                    <span className="text-sm">{chip.icon}</span>
                    <span className="hidden sm:inline font-semibold">{chip.name}</span>
                  </>
                );
                const chipPosition = `absolute ${chip.pos} z-20`;
                const chipPill =
                  'px-3 py-1.5 rounded-full bg-[#0E1320]/90 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.6)] backdrop-blur-md flex items-center gap-2 text-xs font-mono text-[#F4F6FB]';

                if (shouldReduceMotion) {
                  return (
                    <div key={chip.name} className={chipPosition}>
                      <div className={chipPill}>{chipContent}</div>
                    </div>
                  );
                }

                return (
                  <HeroReveal
                    key={chip.name}
                    delay={0.2 + idx * 0.035}
                    className={chipPosition}
                  >
                    <motion.div
                      className={chipPill}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {chipContent}
                    </motion.div>
                  </HeroReveal>
                );
              })}
            </HeroReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

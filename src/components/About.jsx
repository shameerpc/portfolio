import {
  FiMapPin,
  FiGlobe,
  FiClock,
  FiBriefcase,
  FiCalendar,
  FiAward,
  FiCheck,
} from 'react-icons/fi';
import { SectionTitle } from './ui/SectionTitle';
import { GlassCard } from './ui/GlassCard';
import { Reveal } from './ui/Reveal';
import { useLanguage } from '../i18n';
import HiddenCoin from './extras/HiddenCoin';

const factCards = [
  {
    icon: <FiMapPin className="text-[#D4AF37]" />,
    label: 'Primary Location',
    value: 'Kozhikode, Kerala, India · Open to India, GCC & Remote',
  },
  {
    icon: <FiGlobe className="text-[#22D3EE]" />,
    label: 'Languages',
    value: 'English (Professional), Malayalam (Native), Hindi (Working)',
  },
  {
    icon: <FiClock className="text-[#10B981]" />,
    label: 'Response Time',
    value: 'Typically within 24 business hours',
  },
  {
    icon: <FiBriefcase className="text-[#FF3D8B]" />,
    label: 'Core Focus',
    value: 'MERN Stack · React.js · Node.js · MongoDB',
  },
];

// Employment history mirrors the official CV exactly. Client platforms are
// listed separately below — they are deliveries, not employers.
const employment = [
  {
    id: 'pokak',
    period: 'Aug 2025 – Aug 2026',
    role: 'Software Developer',
    company: 'Pokak Technology · Kochi',
    desc: 'Built responsive React.js interfaces and reusable Tailwind CSS components for a supermarket billing application. Developed role-based admin dashboards and contributed to Node.js/Express.js REST API integration.',
    tags: ['React.js', 'Tailwind CSS', 'REST APIs'],
  },
  {
    id: 'prowebic',
    period: 'Feb 2025 – Jun 2025',
    role: 'Node.js Developer',
    company: 'Prowebic Pvt. Ltd. · Bengaluru (Remote)',
    desc: 'Developed authentication and subscription APIs for the Shaadi4India platform. Built real-time chat, WebRTC video calling and Socket.IO notification services; improved MongoDB query performance by 35% with aggregation optimization and Redis caching.',
    tags: ['Node.js', 'WebRTC', 'Socket.IO', 'Redis'],
  },
  {
    id: 'freelance',
    period: 'Mar 2024 – Present',
    role: 'Independent Freelance Developer',
    company: 'Remote · India, UAE & Qatar',
    desc: 'Delivered Node.js/Express.js backends with JWT authentication, RBAC and automated alert-email workflows. Built React.js admin dashboards with role management and monitoring views for remote client platforms.',
    tags: ['Node.js', 'Express.js', 'React.js', 'RBAC'],
  },
  {
    id: 'webandcrafts',
    period: 'Nov 2023 – Mar 2024',
    role: 'Node.js Developer',
    company: 'Webandcrafts · Thrissur',
    desc: 'Integrated Razorpay payment workflows with secure webhook verification. Built MongoDB aggregation reporting APIs and centralized error-handling middleware.',
    tags: ['Node.js', 'Razorpay', 'Webhooks', 'MongoDB'],
  },
  {
    id: 'seeroo',
    period: 'Jan 2022 – Oct 2023',
    role: 'Node.js Developer',
    company: 'Seeroo IT Solutions · Kochi',
    desc: 'Designed and documented 40+ RESTful APIs with Swagger UI. Built JWT-protected CMS modules with RBAC and an image-optimization pipeline using Multer and Sharp.',
    tags: ['REST APIs', 'Swagger', 'JWT', 'RBAC'],
  },
];

const clientProjects = [
  {
    name: 'Al Shareef Holding Portal',
    detail: 'Node.js, Express.js, MongoDB · Remote client project, Qatar',
    note: 'Backend for facility management, real estate, trading and F&B workflows with role-based access control.',
  },
  {
    name: 'Value FM',
    detail: 'Node.js, Redis, Socket.IO · Remote client project, Qatar/UAE',
    note: 'Facility management platform with JWT authentication, caching, real-time updates and alert emails.',
  },
  {
    name: 'Shaadi4India',
    detail: 'Node.js, MongoDB, Redis, WebRTC, Socket.IO',
    note: 'Subscription billing, video calling and real-time chat.',
  },
  {
    name: 'Moestay Admin',
    detail: 'React.js, Tailwind CSS · Demo',
    note: 'Admin portal with role management and monitoring dashboards.',
  },
  {
    name: 'CRM Dashboard & KICKS E-Commerce',
    detail: 'Next.js, TypeScript, Tailwind CSS · Demo',
    note: 'Analytics dashboard and e-commerce storefront interfaces.',
  },
  {
    name: 'Urban Vault — WhatsApp Mini Store',
    detail: 'React.js, Tailwind CSS · Demo',
    note: 'Product catalogue, cart state and WhatsApp deep-link inquiries.',
  },
];

const engineeringFocus = [
  'RESTful APIs with Swagger documentation',
  'JWT authentication & role-based access control',
  'Real-time features with Socket.IO and WebRTC',
  'MongoDB aggregation pipelines & Redis caching',
  'Razorpay payments & verified webhooks',
];

const engineeringStack = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'TypeScript',
  'Redis',
  'Socket.IO',
  'JWT / RBAC',
];

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="relative py-28 bg-[#070A12] border-t border-white/5 overflow-hidden" id="about">
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow={t('about.badge', 'Professional Profile')}
            title={
              <>
                Engineering Discipline With{' '}
                <span className="gold-gradient-text">Product Ownership</span>
              </>
            }
            subtitle={t(
              'about.subtitle',
              'Software Developer with 2+ years building full-stack React and Node.js applications.'
            )}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Portrait & quick facts */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1} className="h-full">
              <GlassCard className="p-6 sm:p-7 h-full" glow="gold">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0B0F1C] border border-white/10 mb-5">
                  <picture>
                    <source srcSet="/images/about/shamseer-about.webp" type="image/webp" />
                    <img
                      src="/images/about/shamseer-about.jpg"
                      alt="Shamseer PC"
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="1000"
                      className="w-full h-full object-cover object-top filter brightness-105"
                      onError={(e) => {
                        e.currentTarget.src = '/images/about/profile.jpg';
                      }}
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1320] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 start-4 end-4 text-start">
                    <div className="text-base font-heading font-bold text-white">Shamseer PC</div>
                    <div className="text-xs font-mono text-[#D4AF37]">
                      Software Developer | MERN Stack
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
                  {factCards.map((fact) => (
                    <div
                      key={fact.label}
                      className="p-3 rounded-xl bg-[#070A12]/80 border border-white/5 space-y-1"
                    >
                      <div className="flex items-center gap-1.5 text-xs text-[#9AA4BC]">
                        <span>{fact.icon}</span>
                        <span className="font-mono text-[10px] uppercase">{fact.label}</span>
                      </div>
                      <div className="text-xs font-sans font-medium text-[#F4F6FB] leading-snug">
                        {fact.value}
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-7">
            <Reveal delay={0.2} className="h-full">
              <GlassCard className="p-7 sm:p-8 h-full flex flex-col space-y-5" glow="gold">
                <div className="text-xs font-mono text-[#D4AF37] tracking-wider uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>THE BACKGROUND</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white leading-snug">
                  I build the backend, the interface and the details in between.
                </h3>

                <div className="space-y-4 text-base text-[#9AA4BC] font-sans leading-relaxed">
                  <p>
                    I&apos;m a software developer with 2+ years of hands-on experience across React.js,
                    Node.js, Express.js and MongoDB. My work covers RESTful APIs, JWT authentication,
                    role-based access control, real-time features and admin dashboards for SaaS,
                    e-commerce and facility-management products.
                  </p>
                  <p>
                    Alongside full-time engineering roles, I take on remote client projects for
                    businesses in India, the UAE and Qatar. That mix of product team and client work
                    keeps me focused on clean contracts, maintainable code and delivery that a
                    non-technical stakeholder can actually see.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-[#9AA4BC] uppercase tracking-wider mb-3">
                      Engineering focus
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {engineeringFocus.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#F4F6FB]/90 font-sans leading-snug"
                        >
                          <FiCheck className="text-[#D4AF37] text-xs shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <div className="text-[11px] font-mono text-[#9AA4BC] uppercase tracking-wider mb-2.5">
                      Engineering stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {engineeringStack.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-full bg-[#070A12] border border-white/5 text-[11px] font-mono text-[#F4F6FB]/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>

        {/* Employment history */}
        <section className="mt-20 space-y-8 text-start scroll-mt-28" id="experience">
          <Reveal>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#0E1320] border border-[#D4AF37]/25 text-[#D4AF37] font-mono text-xs uppercase tracking-widest rounded-full">
                <FiAward size={12} />
                <span>EMPLOYMENT HISTORY</span>
                <HiddenCoin id="coin-about" className="ms-1" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#F4F6FB]">
                Where I&apos;ve Worked
              </h3>
            </div>
          </Reveal>

          <div className="relative border-s border-white/10 ms-4 sm:ms-8 ps-6 sm:ps-8 space-y-8">
            {employment.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.08}>
                <div className="relative group">
                  <div className="absolute -start-[31px] sm:-start-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0E1320] border-2 border-[#D4AF37] group-hover:scale-125 transition-transform" />
                  <GlassCard className="p-5 sm:p-6 space-y-3" glow="gold">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-[#D4AF37] flex items-center gap-1.5">
                        <FiCalendar size={13} />
                        {item.period}
                      </span>
                      <span className="text-xs font-mono text-[#9AA4BC]">{item.company}</span>
                    </div>
                    <h4 className="text-lg font-bold font-heading text-[#F4F6FB]">{item.role}</h4>
                    <p className="text-sm text-[#9AA4BC] font-sans leading-relaxed">{item.desc}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#070A12] border border-white/5 text-[11px] font-mono text-[#9AA4BC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Client projects — deliveries, not employers */}
        <div className="mt-20 space-y-6 text-start">
          <Reveal>
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#F4F6FB]">
                Selected Client &amp; Demo Projects
              </h3>
              <p className="text-sm text-[#9AA4BC] font-sans max-w-3xl">
                These are platforms and prototypes delivered across freelance and full-time roles.
                They are project engagements, not employers.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {clientProjects.map((project, idx) => (
              <Reveal key={project.name} delay={idx * 0.06}>
                <GlassCard className="p-5 h-full space-y-2" glow="cyan">
                  <div className="text-sm font-bold font-heading text-[#F4F6FB]">{project.name}</div>
                  <div className="text-[11px] font-mono text-[#D4AF37]">{project.detail}</div>
                  <p className="text-xs text-[#9AA4BC] font-sans leading-relaxed">{project.note}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

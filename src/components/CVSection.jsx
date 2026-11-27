import {
  FiAward,
  FiBriefcase,
  FiClock,
  FiDownload,
  FiExternalLink,
  FiBookOpen,
  FiFileText,
  FiLayers,
} from 'react-icons/fi';
import { SectionTitle } from './ui/SectionTitle';
import { GlassCard } from './ui/GlassCard';
import { Reveal } from './ui/Reveal';
import { trackEvent } from '../utils/analytics';
import { cyberAudio } from '../utils/cyberAudio';

export default function CVSection() {
  const cvPath = '/cv/Shamseer_PC_Resume.pdf';

  const handleDownload = () => {
    cyberAudio.playCoin();
    trackEvent('cv_download', { file: 'Shamseer_PC_Resume.pdf', source: 'cv_section' });
  };

  const handleOpen = () => {
    cyberAudio.playSoftClick();
    trackEvent('cv_view', { file: 'Shamseer_PC_Resume.pdf', source: 'cv_section' });
  };

  return (
    <section className="relative py-28 bg-[#070A12] border-t border-white/5 overflow-hidden" id="cv">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            eyebrow="Curriculum Vitae"
            title={
              <>
                Verified Professional Resume &{' '}
                <span className="gold-gradient-text">Qualifications</span>
              </>
            }
            subtitle="Complete technical background, production history, and verified engineering credentials."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Structured Resume Summary (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <Reveal delay={0.1}>
              <GlassCard className="p-6 sm:p-8 space-y-6 h-full" glow="gold">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-[#070A12] text-[#D4AF37] border border-white/10">
                      <FiFileText size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-heading text-white">
                        Shamseer PC
                      </h3>
                      <span className="text-xs font-mono text-[#D4AF37]">
                        Software Developer | MERN Stack
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/30">
                    UPDATED 2026
                  </span>
                </div>

                {/* Summary Rows */}
                <div className="space-y-4 text-xs font-sans">
                  {/* Experience */}
                  <div className="p-3.5 rounded-xl bg-[#070A12] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-[#9AA4BC] uppercase tracking-wider block">
                      CORE SPECIALIZATION
                    </span>
                    <p className="text-[#F4F6FB] leading-relaxed">
                      Full-Stack MERN Architecture (React 19, Node.js, Express, MongoDB) with Redis in-memory caching and custom RBAC security systems.
                    </p>
                  </div>

                  {/* GCC Production Highlights */}
                  <div className="p-3.5 rounded-xl bg-[#070A12] border border-white/5 space-y-1">
                    <span className="text-[10px] font-mono text-[#9AA4BC] uppercase tracking-wider block">
                      CLIENT DEPLOYMENTS
                    </span>
                    <p className="text-[#F4F6FB] leading-relaxed">
                      Value FM Platform (Qatar & Dubai SaaS), Al Shareef Holding (Qatar Corporate Portal), Moestay Travel Admin, and MyThoughtsHub.
                    </p>
                  </div>

                  {/* Education & Languages */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-[#070A12] border border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-[#9AA4BC] uppercase block">EDUCATION</span>
                      <span className="text-[#F4F6FB] font-medium block">Bachelor of Computer Applications (BCA) / Computer Science</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#070A12] border border-white/5 space-y-0.5">
                      <span className="text-[10px] font-mono text-[#9AA4BC] uppercase block">LANGUAGES</span>
                      <span className="text-[#F4F6FB] font-medium block">English (Professional), Malayalam (Native), Hindi (Working), Arabic (Regional Exposure)</span>
                    </div>
                  </div>
                </div>

                {/* Download Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={cvPath}
                    download="Shamseer_PC_Resume.pdf"
                    onClick={handleDownload}
                    className="flex-1 py-3 px-4 rounded-full bg-gradient-to-r from-[#F5E6A8] via-[#D4AF37] to-[#C59B27] text-[#070A12] font-heading font-bold text-xs tracking-wide shadow-md flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                  >
                    <FiDownload size={14} />
                    <span>Download CV (PDF)</span>
                  </a>

                  <a
                    href={cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      cyberAudio.playSoftClick();
                      trackEvent('cv_view', { file: 'Shamseer_PC_Resume.pdf' });
                    }}
                    className="p-3 rounded-full bg-[#141A2B] text-white hover:text-[#D4AF37] border border-white/10 hover:border-[#D4AF37] transition-colors"
                    title="Open CV in new tab"
                    aria-label="Open CV in new tab"
                  >
                    <FiExternalLink size={16} />
                  </a>
                </div>
              </GlassCard>
            </Reveal>
          </div>

          {/* Right Column: Resume summary card — no browser-dependent PDF embed */}
          <div className="lg:col-span-7">
            <Reveal delay={0.2}>
              <GlassCard className="p-4 sm:p-5 h-full flex flex-col" glow="gold">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 text-xs font-mono text-[#9AA4BC]">
                  <span className="flex items-center gap-1.5 text-white">
                    <FiAward className="text-[#D4AF37]" />
                    <span>DOCUMENT PREVIEW // Shamseer_PC_Resume.pdf</span>
                  </span>
                  <span className="text-[11px] text-[#10B981]">READY FOR DOWNLOAD</span>
                </div>

                <div className="flex-1 rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#0E1320] to-[#070A12] p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FiFileText className="text-[#D4AF37]" size={18} aria-hidden="true" />
                    <h4 className="font-heading font-bold text-white">Resume Summary</h4>
                  </div>

                  <dl className="space-y-3.5 text-xs sm:text-sm font-sans">
                    <div className="flex gap-3">
                      <FiBriefcase className="mt-0.5 shrink-0 text-[#D4AF37]" size={16} aria-hidden="true" />
                      <div>
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-[#9AA4BC]">Role</dt>
                        <dd className="text-[#F4F6FB] font-medium">Software Developer | MERN Stack</dd>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <FiClock className="mt-0.5 shrink-0 text-[#D4AF37]" size={16} aria-hidden="true" />
                      <div>
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-[#9AA4BC]">Experience</dt>
                        <dd className="text-[#F4F6FB] font-medium">
                          2+ years · Production web platforms for India, Qatar &amp; Dubai
                        </dd>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <FiLayers className="mt-0.5 shrink-0 text-[#D4AF37]" size={16} aria-hidden="true" />
                      <div>
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-[#9AA4BC]">Key Stack</dt>
                        <dd className="text-[#F4F6FB] font-medium leading-relaxed">
                          React.js · Node.js · Express.js · MongoDB · TypeScript · Redis
                        </dd>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <FiBookOpen className="mt-0.5 shrink-0 text-[#D4AF37]" size={16} aria-hidden="true" />
                      <div>
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-[#9AA4BC]">Education</dt>
                        <dd className="text-[#F4F6FB] font-medium">
                          Bachelor of Computer Applications (BCA) · Computer Science
                        </dd>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <FiClock className="mt-0.5 shrink-0 text-[#10B981]" size={16} aria-hidden="true" />
                      <div>
                        <dt className="text-[10px] font-mono uppercase tracking-wider text-[#9AA4BC]">Availability</dt>
                        <dd className="text-[#F4F6FB] font-medium leading-relaxed">
                          Immediate joiner · Bengaluru / Kerala, GCC (Dubai / Qatar) &amp; Remote
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleOpen}
                    className="flex-1 py-3 px-4 rounded-full bg-[#141A2B] text-white border border-white/10 hover:border-[#D4AF37]/60 hover:text-[#F5E6A8] font-heading font-bold text-xs tracking-wide flex items-center justify-center gap-2 transition-all"
                  >
                    <FiExternalLink size={14} />
                    <span>Open PDF in New Tab</span>
                  </a>
                  <a
                    href={cvPath}
                    download="Shamseer_PC_Resume.pdf"
                    onClick={handleDownload}
                    className="flex-1 py-3 px-4 rounded-full bg-gradient-to-r from-[#F5E6A8] via-[#D4AF37] to-[#C59B27] text-[#070A12] font-heading font-bold text-xs tracking-wide flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                  >
                    <FiDownload size={14} />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>

                <div className="pt-3 flex items-center justify-between text-[11px] font-mono text-[#9AA4BC]">
                  <span>FORMAT: PDF · PRINT &amp; ATS OPTIMIZED</span>
                  <span>FILE SIZE: ~7 KB</span>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

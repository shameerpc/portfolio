import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SESSION_KEY = 'shamseer-brand-intro-seen';

// Resolve once per module load so React StrictMode's double initializer cannot
// consume the session flag before the curtain actually mounts.
let introDecisionMade = false;
let introShouldPlay = false;

function resolveIntro() {
  if (introDecisionMade) return introShouldPlay;
  introDecisionMade = true;

  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;

  try {
    if (window.sessionStorage.getItem(SESSION_KEY) === '1') return false;
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Private browsing can block storage; still show the curtain for this load.
  }

  introShouldPlay = true;
  return true;
}

export default function BrandIntro() {
  const [phase, setPhase] = useState(() => (resolveIntro() ? 'reveal' : 'done'));
  const dismiss = useCallback(() => setPhase('done'), []);

  // Safety net: never let the curtain linger if animation callbacks are throttled.
  useEffect(() => {
    const safety = window.setTimeout(dismiss, 1000);
    return () => window.clearTimeout(safety);
  }, [dismiss]);

  useEffect(() => {
    if (phase !== 'reveal') return undefined;

    const timer = window.setTimeout(() => setPhase('exit'), 520);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') dismiss();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dismiss, phase]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exit';
  const exitY = typeof window === 'undefined' ? -1000 : -window.innerHeight;

  return (
    <motion.div
      className="fixed inset-0 z-[10001] flex items-center justify-center bg-[#070A12] cursor-pointer select-none touch-manipulation"
      style={{ pointerEvents: isExiting ? 'none' : 'auto' }}
      initial={{ y: 0, opacity: 1 }}
      animate={isExiting ? { y: exitY, opacity: 0 } : { y: 0, opacity: 1 }}
      transition={
        isExiting
          ? { duration: 0.36, ease: [0.76, 0, 0.24, 1] }
          : { duration: 0 }
      }
      onAnimationComplete={() => {
        if (isExiting) dismiss();
      }}
      onPointerDown={dismiss}
      onClick={dismiss}
      role="presentation"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.08),transparent_55%)]"
        aria-hidden="true"
      />

      <motion.div
        className="relative flex flex-col items-center gap-4"
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={isExiting ? { opacity: 0, y: -14 } : { opacity: 1, y: 0, scale: 1 }}
        transition={
          isExiting
            ? { duration: 0.2, ease: 'easeIn' }
            : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <motion.div
          className="font-heading text-6xl sm:text-7xl font-black tracking-[0.18em] text-[#F5E6A8] drop-shadow-[0_0_24px_rgba(212,175,55,0.25)]"
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={isExiting ? { opacity: 0 } : { opacity: 1, letterSpacing: '0.18em' }}
          transition={
            isExiting
              ? { duration: 0.18 }
              : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
          }
        >
          SP
        </motion.div>

        <motion.div
          className="h-px w-28 sm:w-36 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isExiting ? { opacity: 0 } : { scaleX: 1, opacity: 1 }}
          transition={
            isExiting
              ? { duration: 0.16 }
              : { duration: 0.36, delay: 0.06, ease: [0.22, 1, 0.36, 1] }
          }
        />

        <motion.div
          className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.42em] text-[#9AA4BC]"
          initial={{ opacity: 0, y: 8 }}
          animate={isExiting ? { opacity: 0 } : { opacity: 1, y: 0 }}
          transition={
            isExiting
              ? { duration: 0.16 }
              : { duration: 0.3, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
          }
        >
          Shamseer PC
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

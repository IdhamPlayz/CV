import React, { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Language, PROFILE, UI_COPY } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

interface HeroPortraitCardProps {
  lang: Language;
  onPreviewCv: () => void;
}

const FLOATING_LOGOS = [
  {
    label: 'Python',
    pos: '-top-3 -right-3',
    delay: 0,
    yOffset: -6,
  },
  {
    label: 'SQL',
    pos: 'top-10 -left-4',
    delay: 0.6,
    yOffset: 6,
  },
  {
    label: 'C++',
    pos: 'bottom-24 -right-4',
    delay: 1.1,
    yOffset: -5,
  },
  {
    label: 'Java',
    pos: 'bottom-20 -left-4',
    delay: 1.5,
    yOffset: 5,
  },
];

export const HeroPortraitCard: React.FC<HeroPortraitCardProps> = ({
  lang,
  onPreviewCv,
}) => {
  const [imgError, setImgError] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 210, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 210, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 7);
    rawRotateX.set(-py * 7);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 950 }}
      className="relative h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-[#0B1120]/90 p-4 shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-blue-500/40"
      >
        <div className="group relative flex-1 min-h-[340px] lg:min-h-[420px] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
          {!imgError ? (
            <img
              src={PROFILE.contact.photoPath}
              alt={`${PROFILE.fullName} — ${PROFILE.role[lang]}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-center text-white">
              <span className="font-display text-3xl font-bold tracking-tight">TI</span>
              <p className="mt-2 text-sm text-slate-300">{PROFILE.fullName}</p>
            </div>
          )}

          {/* Measured bottom scrim for legible tech stack & quick caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/60 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-medium text-[#34D399]">
                Python · SQL · C++ · Java · JavaScript · Power BI
              </p>
              <p className="mt-1 text-xs text-slate-200">
                {UI_COPY.hero.portraitCaption[lang]}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-4 px-1">
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
            UNBAJA · Information Systems
          </p>
          <button
            type="button"
            onClick={onPreviewCv}
            className="text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:text-[#1D4ED8] dark:hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_COPY.hero.previewCv[lang]} →
          </button>
        </div>
      </motion.div>

      {/* Orbiting / Floating Tech Logo Cards positioned along card perimeter */}
      {FLOATING_LOGOS.map((badge) => (
        <motion.div
          key={badge.label}
          animate={{ y: [0, badge.yOffset, 0] }}
          transition={{
            duration: 3.6,
            delay: badge.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`hidden sm:flex items-center gap-2 absolute ${badge.pos} z-20 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-white/90 dark:bg-[#0B1120]/90 px-3 py-1.5 shadow-lg backdrop-blur-md`}
        >
          <TechIcon name={badge.label} className="h-4 w-4 shrink-0" />
          <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">
            {badge.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};

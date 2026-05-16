'use client';

import { motion, MotionValue, useTransform } from 'framer-motion';
import { SectionData, ScrollPhase } from '../data/sections';

type Props = {
  sectionProgress: MotionValue<number>;
  section: SectionData;
};

function PhaseBlock({ phase, sectionProgress }: { phase: ScrollPhase; sectionProgress: MotionValue<number> }) {
  if (!phase.headline && !phase.subheadline && !phase.paragraph) return null;

  const mid = (phase.scrollStart + phase.scrollEnd) / 2;
  const opacity = useTransform(
    sectionProgress,
    [phase.scrollStart, phase.scrollStart + 0.07, mid, phase.scrollEnd - 0.07, phase.scrollEnd],
    [0, 1, 1, 1, 0]
  );
  const y = useTransform(
    sectionProgress,
    [phase.scrollStart, phase.scrollStart + 0.1, phase.scrollEnd - 0.1, phase.scrollEnd],
    [28, 0, 0, -28]
  );

  let containerClass = "flex flex-col ";
  if (phase.alignment === 'left') {
    containerClass += "items-start text-left absolute left-[8vw] top-1/2 -translate-y-1/2";
  } else if (phase.alignment === 'right') {
    containerClass += "items-end text-right absolute right-[8vw] top-1/2 -translate-y-1/2";
  } else {
    containerClass += "items-center text-center absolute bottom-[15vh] left-1/2 -translate-x-1/2 w-full px-5";
  }

  const lines = phase.headline ? phase.headline.split('\n') : [];

  return (
    <motion.div style={{ opacity, y }} className={containerClass}>
      {phase.subheadline && (
        <div className="text-[10px] tracking-[0.4em] text-[rgba(255,255,255,0.55)] uppercase mb-4" style={{ fontFamily: 'var(--font-display)' }}>
          {phase.subheadline}
        </div>
      )}
      {lines.length > 0 && (
        <div className="text-[clamp(36px,6vw,88px)] font-black leading-[1.0] uppercase tracking-[-0.02em]" style={{ fontFamily: 'var(--font-display)' }}>
          {lines.map((line, i) => {
            const isAccent = i === phase.accentWordIndex && phase.accentColor;
            return (
              <span key={i} className="block" style={{ color: isAccent ? phase.accentColor : 'white' }}>
                {line}
              </span>
            );
          })}
        </div>
      )}
      <div className={`w-[32px] h-[1px] bg-[#E8002D] my-6 ${phase.alignment === 'right' ? 'ml-auto' : ''}`} />
      {phase.paragraph && (
        <div 
          className={`text-[clamp(12px,1.1vw,15px)] leading-[1.75] text-[rgba(255,255,255,0.5)] ${phase.alignment === 'center' ? 'max-w-[480px] text-center' : 'max-w-[380px]'}`}
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {phase.paragraph}
        </div>
      )}
    </motion.div>
  );
}

export default function SectionOverlay({ sectionProgress, section }: Props) {
  const heroTitleOpacity = useTransform(sectionProgress, [0, 0.08, 0.22, 0.3], [0, 1, 1, 0]);
  const railOpacity = useTransform(sectionProgress, [0.05, 0.18], [0, 1]);
  const counterOpacity = useTransform(sectionProgress, [0, 0.06], [0, 1]);
  
  const frameText = useTransform(sectionProgress, (v) => {
    const f = Math.min(Math.round(Math.max(0, v) * (section.frameCount - 1)), section.frameCount - 1) + 1;
    return `${String(f).padStart(3, '0')} / ${String(section.frameCount).padStart(3, '0')}`;
  });

  return (
    <>
      <div className="absolute top-[28px] left-[40px] z-[15] pointer-events-none flex items-center">
        {section.systemLabel ? (
          <div className="flex flex-row items-center gap-2">
            <div className="w-[6px] h-[6px] rounded-full bg-[#E8002D]" />
            <span
              className="text-[10px] tracking-[0.4em] text-white uppercase opacity-70"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {section.systemLabel}
            </span>
          </div>
        ) : (
          <div className="flex flex-row items-center gap-3">
            <div className="flex flex-col gap-[3px]">
              <div className="w-[20px] h-[1.5px] bg-[#E8002D]" />
              <div className="w-[20px] h-[1.5px] bg-[#E8002D]" />
            </div>
            <span
              className="text-[10px] tracking-[0.4em] text-white uppercase opacity-70"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {section.accentLabel}
            </span>
          </div>
        )}
      </div>

      {section.heroTitle && (
        <motion.div
          style={{ opacity: heroTitleOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-[8]"
        >
          <div
            className="text-[clamp(72px,12vw,160px)] font-black text-white tracking-[-0.04em] uppercase text-center"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {section.heroTitle}
          </div>
          {section.heroSubtitle && (
            <div
              className="text-[13px] tracking-[0.55em] text-[rgba(255,255,255,0.5)] uppercase text-center mt-5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {section.heroSubtitle}
            </div>
          )}
        </motion.div>
      )}

      {section.phases.map((phase, idx) => (
        <PhaseBlock key={idx} phase={phase} sectionProgress={sectionProgress} />
      ))}

      {section.sideRailItems.length > 0 && (
        <motion.div
          style={{ opacity: railOpacity }}
          className="absolute right-[40px] top-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-end gap-4"
        >
          {section.sideRailItems.map((item, idx) => (
            <div
              key={idx}
              className="text-[9px] tracking-[0.35em] uppercase text-[rgba(255,255,255,0.3)] text-right"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item}
            </div>
          ))}
        </motion.div>
      )}

      <motion.div
        style={{ opacity: counterOpacity }}
        className="absolute bottom-[28px] right-[40px] pointer-events-none text-[10px] tracking-[0.3em] text-[rgba(255,255,255,0.25)]"
      >
        <motion.span style={{ fontFamily: 'var(--font-display)' }}>{frameText}</motion.span>
      </motion.div>
    </>
  );
}

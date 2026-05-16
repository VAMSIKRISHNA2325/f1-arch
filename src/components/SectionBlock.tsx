'use client';

import { motion, MotionValue, useSpring, useTransform } from 'framer-motion';
import { SectionData } from '../data/sections';
import FrameCanvas from './FrameCanvas';
import SectionOverlay from './SectionOverlay';

type Props = {
  section: SectionData;
  sectionProgress: MotionValue<number>;
  globalProgress: MotionValue<number>;
  sectionIndex: number;
  isFirst: boolean;
};

export default function SectionBlock({ section, sectionProgress, globalProgress, sectionIndex, isFirst }: Props) {
  const entryRanges: Record<number, number[]> = { 1: [0.25, 0.333], 2: [0.583, 0.666] };
  const range = entryRanges[sectionIndex] ?? [0, 0];
  
  const rawSlideY = useTransform(
    globalProgress,
    isFirst ? [0, 1] : range,
    isFirst ? ['0vh', '0vh'] : ['100vh', '0vh']
  );
  
  const smoothSlideY = useSpring(rawSlideY, { stiffness: 80, damping: 25, restDelta: 0.001 });

  return (
    <section id={section.id} style={{ height: section.stickyHeight, position: 'relative', marginTop: isFirst ? 0 : '-100vh', zIndex: sectionIndex + 1 }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden' }}>
        <motion.div style={{ y: isFirst ? 0 : smoothSlideY, position: 'absolute', inset: 0, willChange: 'transform' }}>
          <div className="absolute inset-0 z-0">
            <FrameCanvas sectionProgress={sectionProgress} frameCount={section.frameCount} framesPath={section.framesPath} />
          </div>
          
          <div 
            className="absolute inset-0 z-[5] pointer-events-none" 
            style={{ background: 'linear-gradient(to bottom, rgba(8,8,8,0.55) 0%, transparent 25%, transparent 65%, rgba(8,8,8,0.8) 100%)' }}
          />
          <div 
            className="absolute inset-0 z-[5] pointer-events-none" 
            style={{ background: 'linear-gradient(to right, rgba(8,8,8,0.4) 0%, transparent 30%)' }}
          />
          
          <div className="absolute inset-0 z-10">
            <SectionOverlay sectionProgress={sectionProgress} section={section} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { useScroll, useTransform, motion } from 'framer-motion';

export default function Navbar() {
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 100], ['rgba(8,8,8,0)', 'rgba(8,8,8,0.9)']);
  const backdropFilter = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(14px)']);

  return (
    <motion.nav
      style={{ background, backdropFilter }}
      className="fixed top-0 left-0 right-0 z-50 px-8 md:px-14 py-5 flex justify-between items-center"
    >
      <span className="text-[13px] tracking-[0.22em] text-white uppercase" style={{ fontFamily: 'var(--font-display)' }}>
        F1 ARCH
      </span>
    </motion.nav>
  );
}

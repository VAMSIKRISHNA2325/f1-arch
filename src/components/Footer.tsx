export default function Footer() {
  return (
    <footer 
      id="contact" 
      className="bg-[var(--base-dark)] border-t border-[rgba(255,255,255,0.06)] py-[80px] px-8 md:px-[56px] flex flex-col md:flex-row justify-between md:items-end gap-[40px]"
    >
      <div className="flex flex-col">
        <div 
          className="text-[clamp(40px,7vw,96px)] font-black text-white uppercase leading-[0.95] mb-[24px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          F1 Arch
        </div>
        <div 
          className="text-[14px] text-[rgba(255,255,255,0.35)]"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Engineered without compromise.
        </div>
      </div>

      <div className="flex flex-col md:items-end">
        <a 
          href="mailto:hello@f1arch.com" 
          className="text-[11px] tracking-[0.3em] uppercase text-[var(--accent-silver)] border-b border-[rgba(255,255,255,0.2)] pb-[4px] hover:text-white transition duration-300 inline-block w-max"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          hello@f1arch.com
        </a>
        <div 
          className="text-[9px] tracking-[0.35em] uppercase text-[rgba(255,255,255,0.18)] mt-[16px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          2025 F1 ARCH — ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
}

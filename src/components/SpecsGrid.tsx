export default function SpecsGrid() {
  const specs = [
    {
      label: 'POWER UNIT',
      value: '1.6L V6',
      sub: 'Hybrid turbo, 1000+ combined bhp',
    },
    {
      label: 'DOWNFORCE',
      value: '1,200 KG',
      sub: 'At maximum velocity',
    },
    {
      label: 'BRAKE DIST',
      value: '< 17 M',
      sub: 'From 300 to 0 km/h',
    },
    {
      label: 'CORNERING G',
      value: '6.5 G',
      sub: 'Lateral load at peak speed',
    },
  ];

  return (
    <section className="bg-[var(--carbon)] py-[96px] px-8 md:px-[56px]">
      <h2 
        className="text-[10px] tracking-[0.5em] text-[var(--accent-silver)] uppercase opacity-50 mb-[64px]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Technical Specifications
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[rgba(255,255,255,0.08)]">
        {specs.map((spec, index) => (
          <div key={index} className="pl-[32px] pb-[48px] first:border-l-0">
            <div 
              className="text-[9px] tracking-[0.4em] text-[silver] uppercase opacity-45 mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {spec.label}
            </div>
            <div 
              className="text-[clamp(28px,4vw,48px)] font-black text-white mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {spec.value}
            </div>
            <div 
              className="text-[13px] text-[rgba(255,255,255,0.35)] leading-[1.6]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {spec.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

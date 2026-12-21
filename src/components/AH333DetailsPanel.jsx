const SIZE_VARIANTS = [
  { model: 'A-H333 S', capacity: '200 mL', power: '5.1 W', dims: '167 × 188 × 86 mm' },
  { model: 'A-H333 M', capacity: '500 mL', power: '8 W', dims: '220 × 243 × 111 mm' },
  { model: 'A-H333 L', capacity: '1000 mL', power: '10.6 W', dims: '259 × 292 × 119 mm' },
];

export default function AH333DetailsPanel({ activeChapter = null }) {
  return (
    <div
      className="flex flex-col gap-3 sm:gap-5 lg:gap-6 max-w-xl"
      style={{ color: 'var(--sp-fg, #ffffff)' }}
    >
      {/* Scroll-synced Chapter Animation */}
      {activeChapter && (
        <div
          key={activeChapter.title}
          className="flex flex-col gap-1 sm:gap-2 pb-2.5 sm:pb-4 lg:pb-5 border-b"
          style={{ borderColor: 'var(--sp-border, rgba(255,255,255,0.12))' }}
        >
          {activeChapter.eyebrow && (
            <div className="chapter-eyebrow-enter flex items-center gap-2">
              <span
                className="w-4 sm:w-6 h-px"
                style={{ backgroundColor: 'var(--sp-accent, rgba(252,211,77,0.9))' }}
                aria-hidden="true"
              />
              <span
                className="font-label text-[9px] sm:text-[11px] uppercase tracking-widest"
                style={{ color: 'var(--sp-accent, rgba(252,211,77,0.9))' }}
              >
                {activeChapter.eyebrow}
              </span>
            </div>
          )}
          <h2
            className="chapter-title-enter font-display text-lg sm:text-2xl lg:text-3xl xl:text-4xl uppercase leading-tight"
            style={{ color: 'var(--sp-fg, #ffffff)' }}
          >
            {activeChapter.title}
          </h2>
        </div>
      )}

      {/* Clean A-H333 Summary */}
      <div className="flex flex-col gap-1 sm:gap-2">
        <h3
          className="font-title text-sm sm:text-lg lg:text-xl"
          style={{ color: 'var(--sp-fg, #ffffff)' }}
        >
          A-H333 Smart HVAC Aroma Diffuser
        </h3>
        <p
          className="font-body text-[11px] sm:text-xs lg:text-sm leading-snug sm:leading-relaxed"
          style={{ color: 'var(--sp-muted, rgba(255,255,255,0.74))' }}
        >
          Waterless cold-air diffusion engineered for central HVAC systems with remote app
          scheduling and real-time oil monitoring.
        </p>
      </div>

      {/* Clean Specs Table (fits 360px+ without horizontal clipping) */}
      <div
        className="overflow-x-auto rounded-xs border"
        style={{
          borderColor: 'var(--sp-border, rgba(255,255,255,0.12))',
          backgroundColor: 'var(--sp-surface, rgba(255,255,255,0.03))',
        }}
      >
        <table className="w-full text-left border-collapse text-[10px] sm:text-xs">
          <thead>
            <tr
              className="border-b font-mono text-[8.5px] sm:text-[10px] uppercase"
              style={{
                borderColor: 'var(--sp-border, rgba(255,255,255,0.12))',
                backgroundColor: 'var(--sp-head-bg, rgba(255,255,255,0.05))',
                color: 'var(--sp-accent, rgba(252,211,77,0.9))',
              }}
            >
              <th className="py-1.5 px-2 sm:py-2.5 sm:px-3 font-medium">Model</th>
              <th className="py-1.5 px-1.5 sm:py-2.5 sm:px-3 font-medium">Capacity</th>
              <th className="py-1.5 px-1.5 sm:py-2.5 sm:px-3 font-medium">Power</th>
              <th className="py-1.5 px-2 sm:py-2.5 sm:px-3 font-medium">Dimensions</th>
            </tr>
          </thead>
          <tbody className="font-body">
            {SIZE_VARIANTS.map((v, idx) => (
              <tr
                key={v.model}
                style={{
                  borderTop: idx > 0 ? '1px solid var(--sp-border, rgba(255,255,255,0.12))' : 'none',
                  color: 'var(--sp-fg, #ffffff)',
                }}
              >
                <td className="py-1.5 px-2 sm:py-2.5 sm:px-3 font-mono text-[9.5px] sm:text-[11px] whitespace-nowrap">
                  {v.model}
                </td>
                <td className="py-1.5 px-1.5 sm:py-2.5 sm:px-3 whitespace-nowrap">{v.capacity}</td>
                <td className="py-1.5 px-1.5 sm:py-2.5 sm:px-3 whitespace-nowrap">{v.power}</td>
                <td
                  className="py-1.5 px-2 sm:py-2.5 sm:px-3 whitespace-nowrap"
                  style={{ color: 'var(--sp-dim, rgba(255,255,255,0.62))' }}
                >
                  {v.dims}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const MARQUEE_ITEMS = [
  'STAINLESS STEEL',
  'CARBON STEEL',
  'MILD STEEL',
  'COPPER',
  'BRASS',
  'ALUMINIUM',
  'PIPES & PIPE FITTINGS',
  'SHEETS & PLATES',
  'CIRCLES & RINGS',
  'ROUND BARS',
  'HEX BARS',
  'NUTS & BOLTS',
  'FILLER WIRES',
  'INDUSTRIAL RAW MATERIALS',
]

function MarqueeTrack({ ariaHidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={ariaHidden || undefined}
    >
      {MARQUEE_ITEMS.map((item) => (
        <div
          key={item}
          className="flex shrink-0 items-center"
        >
          <span className="whitespace-nowrap px-5 sm:px-6 md:px-7 lg:px-8 text-[17px] sm:text-[18px] md:text-[21px] lg:text-[25px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF]">
            {item}
          </span>
          <span
            className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rotate-45 bg-[#07509A] border border-[#FFFFFF]/30"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  return (
    <section
      aria-label="Ranuja Metal Industries Product Range Ticker"
      className="group relative w-full overflow-hidden bg-[#123B68] border-y-2 border-[#07509A] py-5 sm:py-6 md:py-7"
    >
      <div className="flex w-max rmi-marquee-ltr group-hover:[animation-play-state:paused] motion-reduce:[animation:none]">
        <MarqueeTrack />
        <MarqueeTrack ariaHidden />
      </div>

      <style>{`
        .rmi-marquee-ltr {
          animation: rmiMarqueeLTR 38s linear infinite;
          will-change: transform;
        }
        @keyframes rmiMarqueeLTR {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </section>
  )
}

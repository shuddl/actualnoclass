export default function NoTouchLTLLaunchHero() {
  return (
    <div className="h-screen w-full overflow-hidden bg-[#f5f1e8] text-black relative font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,0,0,0.08),transparent_26%),radial-gradient(circle_at_78%_28%,rgba(0,0,0,0.06),transparent_24%)]" />

      <header className="relative z-10 flex items-center justify-between px-8 md:px-14 pt-8 tracking-[0.18em] uppercase text-[11px] md:text-xs">
        <div className="flex items-center gap-4">
          <img
            src="https://app.tp-freight.com/tp-freight-logo.png"
            alt="TP Freight logo"
            className="h-8 w-auto object-contain"
          />
          <span>TP Freight / 100 Years of Reliability</span>
        </div>
        <div className="hidden md:block">Single-Trailer Dynamic Space On Demand</div>
        <button className="border border-black/70 rounded-full px-4 py-2 hover:bg-black hover:text-[#f5f1e8] transition-colors">
          Request Early Access
        </button>
      </header>

      <main className="relative z-10 h-[calc(100vh-120px)] px-8 md:px-14 grid md:grid-cols-12 items-center">
        <section className="md:col-span-7 self-center max-w-5xl">
          <div className="mb-8 text-[11px] md:text-xs uppercase tracking-[0.22em] text-black/55">
            No-touch LTL / No freight class / Built for no-fail delivery
          </div>
          <h1 className="text-[clamp(3.5rem,9vw,9rem)] leading-[0.9] tracking-[-0.05em] max-w-5xl">
            Freight, without the damage ritual.
          </h1>
          <p className="mt-8 max-w-xl text-base md:text-xl leading-relaxed text-black/72">
            A single-trailer, space-on-demand transport system for ultra-fragile cargo and zero-margin-for-error delivery.
            No reclassing. No cross-dock roulette. No unnecessary touchpoints.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-black text-[#f5f1e8] px-6 py-3 text-sm md:text-base tracking-[0.08em] uppercase hover:translate-y-[-1px] transition-transform">
              Request Early Access
            </button>
            <div className="text-sm md:text-base text-black/55">For medical devices, semiconductors, and mission-critical precision cargo.</div>
          </div>
        </section>

        <section className="md:col-span-5 h-full hidden md:flex items-center justify-end">
          <div className="relative h-[72vh] w-[82%] rounded-[2.5rem] border border-black/12 bg-white/45 backdrop-blur-sm shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="absolute inset-0 flex flex-col justify-between p-8">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-black/45">Launch System / Limited Enrollment</div>
                <div className="mt-8 space-y-5 text-sm text-black/70">
                  <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
                    <span>Handling Model</span>
                    <span className="text-black">No-touch</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
                    <span>Freight Class</span>
                    <span className="text-black">Not needed</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
                    <span>Trailer Logic</span>
                    <span className="text-black">Single trailer</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-black/10 pb-3">
                    <span>Best For</span>
                    <span className="text-black">No-fail shipments</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[12px] uppercase tracking-[0.22em] text-black/45">Quietly launching now</div>
                <div className="mt-3 text-3xl leading-tight tracking-[-0.04em] max-w-xs">
                  Access is reviewed.
                  <br />
                  Not requested.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="absolute bottom-0 left-0 right-0 border-t border-black/10 bg-black text-[#f5f1e8] overflow-hidden">
        <div className="whitespace-nowrap py-3 text-xs md:text-sm uppercase tracking-[0.2em] animate-[marquee_24s_linear_infinite]">
          <span className="mr-12">No-touch LTL</span>
          <span className="mr-12">No freight class needed</span>
          <span className="mr-12">Single-trailer integrity</span>
          <span className="mr-12">Built for ultra-fragile cargo</span>
          <span className="mr-12">For no-fail delivery only</span>
          <span className="mr-12">100 years behind it. Next decade ahead of it.</span>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

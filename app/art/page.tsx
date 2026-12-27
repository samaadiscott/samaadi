import Link from "next/link";
import SiteNav from "@/components/SiteNav";

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="relative isolate overflow-hidden bg-[#E9E2D6] px-[6vw] pb-[9vh] pt-[12vh]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16]" style={{ backgroundImage: "radial-gradient(#164E63 1px, transparent 1px)", backgroundSize: "20px 20px", maskImage: "linear-gradient(110deg, black, transparent 72%)" }} />
          <div className="relative mx-auto grid min-h-[48vh] max-w-[1440px] gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-end">
            <h1 className="font-display text-[clamp(6rem,17vw,15rem)] leading-[0.68] tracking-[-0.045em]">ART<span className="text-[#CF1C25]">.</span></h1>
            <div className="relative mb-1 bg-[#164E63] p-7 text-[#F5F1EA] shadow-[12px_12px_0_#F2C94C] sm:p-9">
              <span aria-hidden="true" className="absolute -right-2 -top-8 font-display text-7xl leading-none text-[#F2C94C]">✳</span>
              <p className="max-w-sm font-sans text-lg leading-[1.6]">Stories, poems, photographs. Not everything needs to make a point.</p>
            </div>
          </div>
        </section>
        <section className="px-[6vw] py-[9vh]">
          <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-2">
            <Link href="/art/prose" className="group relative isolate flex min-h-[450px] flex-col overflow-hidden rounded-[1.5rem] bg-[#164E63] p-8 text-[#F5F1EA] transition-transform duration-300 hover:-translate-y-1 sm:p-11">
              <span aria-hidden="true" className="pointer-events-none absolute -right-5 -top-16 -z-10 font-display text-[17rem] leading-none text-white/[0.07]">01</span>
              <div className="flex items-center justify-between">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#F2C94C]">On the page</p>
                <span aria-hidden="true" className="text-3xl text-[#F2C94C]">✳</span>
              </div>
              <div className="mt-auto">
                <h2 className="font-display text-[clamp(4.5rem,8vw,8rem)] leading-[0.78]">PROSE<span className="text-[#F2C94C]">.</span></h2>
                <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-white/80">Fiction, poetry, and other attempts to get something into words.</p>
                <span className="mt-8 inline-flex items-center gap-3 font-sans text-sm font-bold">Read something <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">↗</span></span>
              </div>
            </Link>
            <Link href="/art/photography" className="group relative isolate flex min-h-[450px] flex-col overflow-hidden rounded-[1.5rem] bg-[#F2C94C] p-8 text-[#171717] transition-transform duration-300 hover:-translate-y-1 sm:p-11">
              <span aria-hidden="true" className="pointer-events-none absolute -right-5 -top-16 -z-10 font-display text-[17rem] leading-none text-[#171717]/[0.07]">02</span>
              <div className="flex items-center justify-between">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#164E63]">Through the lens</p>
                <span aria-hidden="true" className="text-3xl text-[#CF1C25]">✳</span>
              </div>
              <div className="mt-auto">
                <h2 className="font-display text-[clamp(3.8rem,7vw,7rem)] leading-[0.78]">PHOTOGRAPHY<span className="text-[#CF1C25]">.</span></h2>
                <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-[#171717]/75">People, places, and moments I wanted to keep.</p>
                <span className="mt-8 inline-flex items-center gap-3 font-sans text-sm font-bold">Take a look <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">↗</span></span>
              </div>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

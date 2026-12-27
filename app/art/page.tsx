import Link from "next/link";
import SiteNav from "@/components/SiteNav";

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-[#F5F1EA] px-[7vw] pb-[10vh] pt-32">
          <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-10 md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div>
              <p className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#CF1C25]">SAMAADI SCOTT</p>
              <h1 className="font-display text-[clamp(5.5rem,15vw,14rem)] leading-[0.72] tracking-[-0.035em]">ART.</h1>
            </div>
            <p className="max-w-md pb-2 font-sans text-lg leading-[1.55] text-[#171717]/75 md:justify-self-end">
              Writing and photography.
            </p>
          </div>
        </section>

        <section className="px-[6vw] py-[10vh]">
          <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-2">
            <Link href="/art/prose" className="group relative isolate flex min-h-[430px] flex-col overflow-hidden rounded-[2rem] bg-[#DCE5E7] p-8 text-[#171717] transition-transform duration-300 hover:-translate-y-1 sm:p-11">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#CF1C25]">01 / Words</p>
              <div className="mt-auto">
                <h2 className="font-display text-[clamp(4.5rem,8vw,8rem)] leading-[0.78]">PROSE.</h2>
                <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-[#4C3540]">Writing.</p>
                <span className="mt-8 inline-flex items-center gap-3 font-sans text-sm font-bold">Read <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">↗</span></span>
              </div>
            </Link>

            <Link href="/art/photography" className="group relative isolate flex min-h-[430px] flex-col overflow-hidden rounded-[2rem] bg-[#171717] p-8 text-[#F5F1EA] transition-transform duration-300 hover:-translate-y-1 sm:p-11">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-white/65">02 / Images</p>
              <div className="mt-auto">
                <h2 className="font-display text-[clamp(4rem,7vw,7rem)] leading-[0.78]">PHOTOGRAPHY.</h2>
                <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-white/75">Photography.</p>
                <span className="mt-8 inline-flex items-center gap-3 font-sans text-sm font-bold">View <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">↗</span></span>
              </div>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

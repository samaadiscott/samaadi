import Link from "next/link";
import SiteNav from "@/components/SiteNav";

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#252235]">
        <section className="relative isolate flex min-h-[76vh] items-end overflow-hidden bg-[#DCCFE8] px-[7vw] pb-[11vh] pt-32">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-[34rem] w-[34rem] rounded-full bg-[#E9A58D]/80 blur-[100px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 left-[27%] h-[32rem] w-[32rem] rounded-full bg-[#9C8CC5]/70 blur-[110px]" />
          <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-10 md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div>
              <p className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#514568]">A little elsewhere</p>
              <h1 className="font-display text-[clamp(5.5rem,15vw,14rem)] leading-[0.72] tracking-[-0.035em]">OTHER<br />THINGS.</h1>
            </div>
            <p className="max-w-md pb-2 font-sans text-lg leading-[1.55] text-[#30283D] md:justify-self-end">
              Not every idea needs a policy, a plan, or a point. Some become stories. Others become photographs.
            </p>
          </div>
          <span aria-hidden="true" className="absolute right-[7vw] top-[12vh] rotate-12 font-display text-[clamp(1.4rem,2vw,2rem)] text-[#514568]/70">NO BRIEF. JUST MAKE.</span>
        </section>

        <section className="px-[6vw] py-[10vh]">
          <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-2">
            <Link href="/art/prose" className="group relative isolate flex min-h-[430px] flex-col overflow-hidden rounded-[2rem] bg-[#E9A58D] p-8 text-[#34283A] transition-transform duration-300 hover:-translate-y-1 sm:p-11">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-[#F5D8C9] blur-[70px]" />
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#6A3D48]">01 / Words</p>
              <div className="mt-auto">
                <h2 className="font-display text-[clamp(4.5rem,8vw,8rem)] leading-[0.78]">PROSE.</h2>
                <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-[#4C3540]">Stories, poems, and whatever else words get me into.</p>
                <span className="mt-8 inline-flex items-center gap-3 font-sans text-sm font-bold">Get into it <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">↗</span></span>
              </div>
            </Link>

            <Link href="/art/photography" className="group relative isolate flex min-h-[430px] flex-col overflow-hidden rounded-[2rem] bg-[#39334B] p-8 text-[#F5F1EA] transition-transform duration-300 hover:-translate-y-1 sm:p-11">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-10 h-80 w-80 rounded-full bg-[#BDA9D5]/75 blur-[90px]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-72 w-72 rounded-full bg-[#D77E67]/70 blur-[85px]" />
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-white/65">02 / Images</p>
              <div className="mt-auto">
                <h2 className="font-display text-[clamp(4rem,7vw,7rem)] leading-[0.78]">PHOTOGRAPHY.</h2>
                <p className="mt-5 max-w-sm font-sans text-base leading-relaxed text-white/75">Things I didn't want to walk past.</p>
                <span className="mt-8 inline-flex items-center gap-3 font-sans text-sm font-bold">Take a look <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">↗</span></span>
              </div>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

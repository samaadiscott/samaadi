import Link from "next/link";

export default function SiteFooter({ section }: { section: string }) {
  return (
    <footer className="relative overflow-hidden bg-[#171717] text-[#F5F1EA]">
      <div className="relative border-b border-white/10 px-[6vw] py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-16 font-display text-[15rem] leading-none text-white/[0.035] sm:text-[22rem]">S.</div>
        <div className="relative mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-8">
          <div>
            <p className="mb-4 font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#F2C94C]">That’s the end of this page.</p>
            <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.82]">NOT THE END.</h2>
          </div>
          <Link href="/art" className="font-sans text-sm font-bold text-white underline decoration-[#CF1C25] decoration-2 underline-offset-8 transition-colors hover:text-[#F2C94C]">Explore original art ↗</Link>
        </div>
      </div>
      <div className="px-[6vw] py-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 font-sans text-xs text-white/55">
          <span>{section} <span className="px-2 text-[#CF1C25]">/</span> Samaadi Scott</span>
          <div className="flex items-center gap-5">
            <Link href="/art" className="transition-colors hover:text-white">Art</Link>
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

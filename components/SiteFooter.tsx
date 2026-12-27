import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#171717] text-[#F5F1EA]">
      <div className="relative mx-auto max-w-[1440px] px-[6vw] py-10">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-white/15 pb-8">
          <Link href="/" aria-label="Samaadi Scott home" className="flex items-center gap-4">
            <img src="/hero.jpg" alt="" style={{ transform: "scaleX(-1)" }} className="h-14 w-14 rounded-full border border-white/25 object-cover grayscale opacity-75 " />
            <span>
              <span className="block font-display text-3xl leading-none">SAMAADI SCOTT</span>
              <span className="mt-1 block font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/50">Worker. Thinker. Builder. Civic entrepreneur!</span>
            </span>
          </Link>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 font-sans text-sm font-semibold">
            <Link href="/projects" className="transition-colors hover:text-[#CF1C25]">Work</Link>
            <Link href="/ideas" className="transition-colors hover:text-[#CF1C25]">Ideas</Link>
            <Link href="/art" className="transition-colors hover:text-[#CF1C25]">Art</Link>
            <Link href="/feedback" className="transition-colors hover:text-[#CF1C25]">Feedback</Link>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 font-sans text-xs text-white/45">
          <span>© {new Date().getFullYear()} Samaadi Scott</span>
          <Link href="/" className="transition-colors hover:text-white">Samaadi.net ↗</Link>
        </div>
      </div>
    </footer>
  );
}

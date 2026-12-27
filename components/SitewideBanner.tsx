"use client";

import Link from "next/link";

export default function SitewideBanner() {
  return (
    <div className="relative z-[60] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-[#DCE5E7] px-4 py-2.5 text-center font-sans text-xs font-semibold text-[#171717] sm:text-sm">
      <span>A little less policy. A little more art.</span>
      <Link
        href="/art"
        className="inline-flex items-center gap-1 font-extrabold text-[#A9161E] underline decoration-[#A9161E]/40 underline-offset-4 transition-colors hover:text-[#171717]"
      >
        Have a look <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SitewideBanner() {
  const isArtPage = usePathname().startsWith("/art");

  return (
    <div className={`relative z-[60] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center font-sans text-xs font-semibold sm:text-sm ${isArtPage ? "bg-[#8B3F2B] text-[#F5F1EA]" : "bg-[#DCE5E7] text-[#171717]"}`}>
      <span>A little less policy. A little more art.</span>
      <Link
        href="/art"
        className={`inline-flex items-center gap-1 font-extrabold underline underline-offset-4 transition-colors hover:text-white ${isArtPage ? "text-[#F2C94C] decoration-[#F2C94C]/40" : "text-[#A9161E] decoration-[#A9161E]/40 hover:text-[#171717]"}`}
      >
        Have a look <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

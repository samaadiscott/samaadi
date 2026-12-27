import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const albumEmbedUrl = process.env.NEXT_PUBLIC_PHOTOGRAPHY_EMBED_URL;

export default function PhotographyPage() {
  return (
    <>
      <SiteNav activePage="art-photography" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="border-b border-black/10">\n          <div className="mx-auto grid max-w-[1440px] gap-10 px-[6vw] pb-[9vh] pt-[11vh] md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <Link href="/art" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#171717] underline decoration-[#CF1C25] underline-offset-4 hover:text-[#CF1C25]">← Original Art</Link>
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]">Through the lens</p>
              <h1 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.78] tracking-[-0.025em]">PHOTOGRAPHY.</h1>
            </div>
            <div className="max-w-sm md:justify-self-end">
              <p className="font-sans text-lg leading-relaxed text-black/75">Places, people, and details I wanted to keep.</p>
              
            </div>
          </div>
        </section>
        <section className="px-[6vw] py-[8vh]">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-6 border-b border-black/20 pb-5"><h2 className="font-display text-4xl leading-none sm:text-5xl">PHOTOGRAPHS.</h2></div>\n            {albumEmbedUrl ? (
              <div className="overflow-hidden border border-black/15 bg-[#F5F1EA] p-2 shadow-[12px_12px_0_rgba(23,23,23,0.08)]">
                <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-black/55"><span>Photography / Album</span><span>02</span></div>
                <iframe src={albumEmbedUrl} title="Samaadi Scott photography album" className="h-[min(82vh,1000px)] w-full" loading="lazy" allowFullScreen />
              </div>
            ) : (
              <p className="border-t border-black/20 py-10 font-display text-4xl">The album is being put together.</p>\n            )}
          </div>
        </section>
      </main>
    </>
  );
}
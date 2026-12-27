import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const albumEmbedUrl = process.env.NEXT_PUBLIC_PHOTOGRAPHY_EMBED_URL;

export default function PhotographyPage() {
  return (
    <>
      <SiteNav activePage="art-photography" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="relative overflow-hidden border-b border-black/10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#171717 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
          <div className="relative mx-auto grid max-w-[1440px] gap-10 px-[6vw] pb-[9vh] pt-[11vh] md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <Link href="/art" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#164E63] underline decoration-[#CF1C25] underline-offset-4 hover:text-[#CF1C25]">← Original Art</Link>
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]">02 / Looking closer</p>
              <h1 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.78] tracking-[-0.025em]">PHOTOGRAPHY.</h1>
            </div>
            <div className="max-w-sm md:justify-self-end">
              <p className="font-sans text-lg leading-relaxed text-black/75">Things worth a double take.</p>
              <p className="mt-6 border-t border-black/20 pt-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">02 / Original art</p>
            </div>
          </div>
        </section>
        <section className="bg-[#DCE5E7] px-[6vw] py-[8vh]">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div><p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">The collection</p><h2 className="font-display text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.88]">LOOK A LITTLE CLOSER.</h2></div>
              <p className="max-w-xs font-sans text-sm leading-relaxed text-black/60">A collection of moments, places, and details.</p>
            </div>
            {albumEmbedUrl ? (
              <div className="overflow-hidden border border-black/15 bg-[#F5F1EA] p-2 shadow-[12px_12px_0_rgba(23,23,23,0.08)]">
                <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-black/55"><span>Photography / Album</span><span>02</span></div>
                <iframe src={albumEmbedUrl} title="Samaadi Scott photography album" className="h-[min(78vh,900px)] w-full" loading="lazy" allowFullScreen />
              </div>
            ) : (
              <div className="relative overflow-hidden border border-black/15 bg-[#F5F1EA] px-6 py-16 text-center">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#171717 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
                <div className="relative"><p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#CF1C25]">Still putting it together</p><h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.85]">THE ALBUM'S ON ITS WAY.</h2></div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
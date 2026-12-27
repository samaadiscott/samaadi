import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ArtPattern from "@/components/ArtPattern";

const albumEmbedUrl = process.env.NEXT_PUBLIC_PHOTOGRAPHY_EMBED_URL;

export default function PhotographyPage() {
  return (
    <>
      <SiteNav activePage="art-photography" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="relative overflow-hidden bg-[#E9E2D6] px-[6vw] py-[12vh]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-8 h-[115%] w-[54%] opacity-80"><ArtPattern /></div>
          <div className="relative z-10 mx-auto max-w-[1440px]">
            <Link href="/art" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#CF1C25] underline underline-offset-4 hover:text-black">← Original Art</Link>
            <p className="mb-5 inline-flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]"><span className="h-[2px] w-8 bg-[#CF1C25]" />02 / Looking closer</p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.025em]">PHOTOGRAPHY.</h1>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-black/70">Things worth a double take.</p>
          </div>
        </section>
        <section className="mx-auto max-w-[1440px] px-[6vw] py-12">
          {albumEmbedUrl ? (
            <div className="overflow-hidden border border-black/15 bg-[#E9E2D6] p-2 shadow-[12px_12px_0_#1717170d]">
              <iframe src={albumEmbedUrl} title="Samaadi Scott photography album" className="h-[min(78vh,900px)] w-full" loading="lazy" allowFullScreen />
            </div>
          ) : (
            <div className="relative flex min-h-[38vh] items-center justify-center overflow-hidden border border-black/15 bg-[#E9E2D6] px-6 py-16 text-center">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-45"><ArtPattern /></div>
              <div className="relative">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#CF1C25]">Still putting it together</p>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl">The album's on its way.</h2>
              </div>
            </div>
          )}
        </section>
        <SiteFooter section="Photography" />
      </main>
    </>
  );
}
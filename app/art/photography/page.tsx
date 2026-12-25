import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const albumEmbedUrl = process.env.NEXT_PUBLIC_PHOTOGRAPHY_EMBED_URL;

export default function PhotographyPage() {
  return (
    <>
      <SiteNav activePage="art-photography" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="bg-[#E9E2D6] px-[6vw] py-[12vh]">
          <div className="mx-auto max-w-[1440px]">
            <Link href="/art" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#164E63] underline underline-offset-4 hover:text-black">← Original Art</Link>
            <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#164E63]">02 / Looking closer</p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.025em]">PHOTOGRAPHY.</h1>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-black/70">Things worth looking at twice.</p>
          </div>
        </section>
        <section className="mx-auto max-w-[1440px] px-[6vw] py-12">
          {albumEmbedUrl ? (
            <div className="overflow-hidden border border-black/10 bg-white">
              <iframe src={albumEmbedUrl} title="Samaadi Scott photography album" className="h-[min(78vh,900px)] w-full" loading="lazy" allowFullScreen />
            </div>
          ) : (
            <div className="flex min-h-[38vh] items-center justify-center border-y border-black/15 px-6 py-16 text-center">
              <div>
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">Still putting it together</p>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl">The album's on its way.</h2>
              </div>
            </div>
          )}
        </section>
        <footer className="bg-[#171717] px-[6vw] py-8 text-[#F5F1EA]">
          <div className="mx-auto flex max-w-[1440px] justify-between gap-4 font-sans text-xs text-white/50"><span>Photography</span><Link href="/art" className="transition-colors hover:text-white">Original Art →</Link></div>
        </footer>
      </main>
    </>
  );
}
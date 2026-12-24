import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const albumEmbedUrl = process.env.NEXT_PUBLIC_PHOTOGRAPHY_EMBED_URL;

export default function PhotographyPage() {
  return (
    <>
      <SiteNav activePage="art-photography" />
      <main className="min-h-screen bg-[#F5F1EA] text-[#171717]">
        <section className="border-b border-black/10 bg-[#E9E2D6] px-[6vw] py-[10vh]">
          <div className="mx-auto max-w-[1440px]">
            <Link href="/art" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#CF1C25] underline underline-offset-4 hover:text-black">← Original Art</Link>
            <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]">Original Art / Photography</p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.025em]">PHOTOGRAPHY.</h1>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-black/70">A visual collection. More to come.</p>
          </div>
        </section>
        <section className="mx-auto max-w-[1440px] px-[6vw] py-12">
          {albumEmbedUrl ? (
            <div className="overflow-hidden border border-black/10 bg-white">
              <iframe
                src={albumEmbedUrl}
                title="Samaadi Scott photography album"
                className="h-[min(78vh,900px)] w-full"
                loading="lazy"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex min-h-[45vh] items-center justify-center border-y border-black/15 px-6 py-16 text-center">
              <div>
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">Gallery in progress</p>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl">The photographs are coming.</h2>
                <p className="mx-auto mt-5 max-w-lg font-sans text-sm leading-7 text-black/60">This space is being prepared for a browsable photo album.</p>
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

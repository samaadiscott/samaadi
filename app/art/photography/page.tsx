import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const albumEmbedUrl = process.env.NEXT_PUBLIC_PHOTOGRAPHY_EMBED_URL;

export default function PhotographyPage() {
  return (
    <>
      <SiteNav activePage="art-photography" />
      <main className="overflow-hidden bg-[#171717] text-[#F5F1EA]">
        <section className="relative isolate min-h-[68vh] overflow-hidden bg-[#A94F36] px-[7vw] pb-[10vh] pt-[9vh]">
          <div className="relative mx-auto flex min-h-[49vh] max-w-[1440px] flex-col justify-between">
            <Link href="/art" className="w-fit font-sans text-sm font-semibold text-white/85 transition-colors hover:text-[#F2C94C]">← Art</Link>
            <div className="grid gap-8 md:grid-cols-[1fr_0.55fr] md:items-end">
              <div>
                <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#F2C94C]">02 / IMAGE</p>
                <h1 className="font-display text-[clamp(4.5rem,11.5vw,10.5rem)] leading-[0.94] tracking-[-0.035em]">LOOK<br />AGAIN.</h1>
              </div>
              <p className="max-w-sm pb-2 font-sans text-lg leading-relaxed text-white/90 md:justify-self-end">Places, people, and details that caught my eye.</p>
            </div>
          </div>
        </section>
        <section className="bg-[#F5F1EA] px-[4vw] py-[5vh] text-[#171717]">
          <div className="mx-auto max-w-[1600px]">
            {albumEmbedUrl ? (
              <div className="w-full overflow-hidden rounded-[1.5rem]">
                <iframe src={albumEmbedUrl} title="Samaadi Scott photography album" className="h-[min(86vh,1100px)] w-full" loading="lazy" allowFullScreen />
              </div>
            ) : (
              <div className="relative isolate flex min-h-[48vh] items-end overflow-hidden rounded-[1.5rem] bg-[#E8D8C4] p-8 sm:p-12">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 opacity-[0.18]" style={{ backgroundImage: "radial-gradient(#A94F36 1px, transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(120deg, transparent, black)" }} />
                <div className="relative z-10 max-w-2xl"><p className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#A94F36]">The collection</p><p className="mt-4 font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.8] text-[#171717]">A CLOSER LOOK.</p></div>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}

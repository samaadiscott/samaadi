import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const albumEmbedUrl = process.env.NEXT_PUBLIC_PHOTOGRAPHY_EMBED_URL;

export default function PhotographyPage() {
  return (
    <>
      <SiteNav activePage="art-photography" />
      <main className="overflow-hidden bg-[#29243A] text-[#F5F1EA]">
        <section className="relative isolate min-h-[68vh] overflow-hidden bg-[#39334B] px-[7vw] pb-[10vh] pt-[9vh]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-[34rem] w-[34rem] rounded-full bg-[#BDA9D5]/80 blur-[105px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-56 left-[24%] h-[30rem] w-[30rem] rounded-full bg-[#D77E67]/70 blur-[100px]" />
          <div className="relative mx-auto flex min-h-[49vh] max-w-[1440px] flex-col justify-between">
            <Link href="/art" className="w-fit font-sans text-sm font-semibold text-white/70 transition-colors hover:text-white">← Other things</Link>
            <div className="grid gap-8 md:grid-cols-[1fr_0.55fr] md:items-end">
              <div>
                <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.2em] text-white/65">A collection of almost-missed moments</p>
                <h1 className="font-display text-[clamp(4.5rem,11.5vw,10.5rem)] leading-[0.72] tracking-[-0.035em]">LOOK<br />AGAIN.</h1>
              </div>
              <p className="max-w-sm pb-2 font-sans text-lg leading-relaxed text-white/80 md:justify-self-end">The things that made me stop, look twice, and take the picture.</p>
            </div>
          </div>
        </section>
        <section className="bg-[#F5F1EA] px-[4vw] py-[5vh] text-[#29243A]">
          <div className="mx-auto max-w-[1600px]">
            {albumEmbedUrl ? (
              <div className="w-full overflow-hidden rounded-[1.5rem]">
                <iframe src={albumEmbedUrl} title="Samaadi Scott photography album" className="h-[min(86vh,1100px)] w-full" loading="lazy" allowFullScreen />
              </div>
            ) : (
              <div className="relative isolate flex min-h-[48vh] items-end overflow-hidden rounded-[1.5rem] bg-[#E9A58D] p-8 sm:p-12">
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#DCCFE8] blur-[95px]" />
                <p className="max-w-2xl font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.8] text-[#34283A]">A CAMERA ROLL WITH A POINT OF VIEW.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}

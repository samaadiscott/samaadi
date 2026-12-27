import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ArtPattern from "@/components/ArtPattern";

const destinations = [
  {
    number: "01",
    label: "Words",
    title: "Prose",
    description: "Stories, poems, and things in between.",
    href: "/art/prose",
    action: "Read it",
  },
  {
    number: "02",
    label: "Images",
    title: "Photography",
    description: "Things worth a double take.",
    href: "/art/photography",
    action: "Take a look",
  },
];

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="relative overflow-hidden bg-[#E9E2D6] px-[6vw] py-[12vh]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-8 h-[115%] w-[54%] opacity-80"><ArtPattern /></div>
          <div className="relative z-10 mx-auto max-w-[1440px]">
            <Link href="/" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#164E63] underline underline-offset-4 hover:text-black">← Home</Link>
            <p className="mb-5 inline-flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]"><span className="h-[2px] w-8 bg-[#CF1C25]" />A different kind of work</p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.025em]">ORIGINAL<br />ART.</h1>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-black/70">Not everything needs to make a point. Some things just need making.</p>
          </div>
        </section>

        <section className="relative overflow-hidden px-[6vw] py-[10vh]">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">Pick a door</p>
                <h2 className="font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.9]">MADE TO BE SEEN.</h2>
              </div>
              <p className="max-w-sm font-sans text-sm leading-relaxed text-black/60">A few different ways I like to make things.</p>
            </div>

            <div className="grid gap-5 border-t border-black/20 pt-5 md:grid-cols-2">
              {destinations.map((item) => (
                <Link key={item.href} href={item.href} className="group relative grid min-h-[260px] gap-5 overflow-hidden border border-black/15 bg-[#E9E2D6] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                  <div className="flex items-start justify-between"><p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#CF1C25]">{item.number} / {item.label}</p><span aria-hidden="true" className="font-display text-6xl leading-none text-black/10">{item.number}</span></div>
                  <div>
                    <h3 className="font-display text-[clamp(3.2rem,6vw,5.5rem)] leading-[0.86]">{item.title}</h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-black/60">{item.description}</p>
                  </div>
                  <span className="mt-auto inline-flex w-fit items-center gap-2 border-b-2 border-[#CF1C25] pb-1 font-sans text-sm font-bold text-[#171717]">{item.action} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">↗</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter section="Original Art" />
      </main>
    </>
  );
}
import Link from "next/link";
import SiteNav from "@/components/SiteNav";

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
    description: "Things worth looking at twice.",
    href: "/art/photography",
    action: "Take a look",
  },
];

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="bg-[#E9E2D6] px-[6vw] py-[12vh]">
          <div className="mx-auto max-w-[1440px]">
            <Link href="/" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#164E63] underline underline-offset-4 hover:text-black">← Home</Link>
            <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#164E63]">A different kind of work</p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.025em]">ORIGINAL<br />ART.</h1>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-black/70">Not everything needs to make a point. Some things just need making.</p>
          </div>
        </section>

        <section className="px-[6vw] py-[10vh]">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">Pick a door</p>
                <h2 className="font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.9]">MADE TO BE SEEN.</h2>
              </div>
              <p className="max-w-sm font-sans text-sm leading-relaxed text-black/60">A few different ways I like to make things.</p>
            </div>

            <div className="border-t border-black/20">
              {destinations.map((item) => (
                <Link key={item.href} href={item.href} className="group grid gap-4 border-b border-black/20 py-8 transition-opacity hover:opacity-65 md:grid-cols-[0.28fr_1fr_auto] md:items-center md:gap-8">
                  <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">{item.number} / {item.label}</p>
                  <div>
                    <h3 className="font-display text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.9]">{item.title}</h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-black/60">{item.description}</p>
                  </div>
                  <span className="font-sans text-sm font-bold text-[#164E63] underline underline-offset-4">{item.action} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">↗</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <footer className="bg-[#171717] px-[6vw] py-8 text-[#F5F1EA]">
          <div className="mx-auto flex max-w-[1440px] justify-between gap-4 font-sans text-xs text-white/50"><span>Original Art</span><Link href="/" className="transition-colors hover:text-white">Samaadi.net →</Link></div>
        </footer>
      </main>
    </>
  );
}
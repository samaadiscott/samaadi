import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const destinations = [
  {
    number: "01",
    label: "Words",
    title: "Prose.",
    description: "Stories, poems, and things in between.",
    href: "/art/prose",
    action: "Read it",
    tone: "bg-[#DCE5E7]",
    mark: "“",
  },
  {
    number: "02",
    label: "Images",
    title: "Photography.",
    description: "Things worth a double take.",
    href: "/art/photography",
    action: "Take a look",
    tone: "bg-[#F2C94C]",
    mark: "◎",
  },
];

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="relative overflow-hidden border-b border-black/10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#171717 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
          <div className="relative mx-auto grid max-w-[1440px] gap-10 px-[6vw] pb-[10vh] pt-[12vh] md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div>
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]">A different kind of work</p>
              <h1 className="font-display text-[clamp(5rem,12vw,11rem)] leading-[0.76] tracking-[-0.025em]">ORIGINAL<br />ART.</h1>
            </div>
            <div className="max-w-md md:justify-self-end">
              <p className="font-sans text-lg leading-relaxed text-black/75">Not everything needs to make a point. Some things just need making.</p>
              <details className="group mt-5 border-t border-black/20 pt-4">
                <summary className="cursor-pointer list-none font-sans text-sm font-semibold text-black/60 underline decoration-[#CF1C25] underline-offset-4">A little more about this page <span aria-hidden="true" className="ml-1 inline-block transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 font-sans text-sm leading-relaxed text-black/65">A place for the work that doesn't fit neatly anywhere else. Have a look around.</p>
              </details>
              <p className="mt-8 font-display text-3xl text-[#164E63]">01—02 <span className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-black/45">Ways in</span></p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#164E63] px-[6vw] py-[10vh] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.11]" style={{ backgroundImage: "radial-gradient(#FFFFFF 1.2px, transparent 1.2px)", backgroundSize: "20px 20px" }} />
          <div className="relative mx-auto max-w-[1440px]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#F2C94C]">The collection</p>
                <h2 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.86]">A FEW WAYS<br />TO MAKE THINGS.</h2>
              </div>
              <p className="max-w-sm font-sans text-sm leading-relaxed text-white/70">A few different ways I like to make things.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {destinations.map((item) => (
                <Link key={item.href} href={item.href} className={`group relative flex min-h-[340px] flex-col overflow-hidden p-7 text-[#171717] transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${item.tone}`}>
                  <span aria-hidden="true" className="absolute -right-4 -top-12 font-display text-[15rem] leading-none text-black/[0.07]">{item.mark}</span>
                  <div className="relative flex items-center justify-between border-b border-black/20 pb-4">
                    <p className="font-sans text-xs font-extrabold uppercase tracking-[0.16em]">{item.number} / {item.label}</p>
                    <span className="font-display text-2xl">{item.number}</span>
                  </div>
                  <div className="relative mt-auto pt-16">
                    <h3 className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.82]">{item.title}</h3>
                    <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-black/65">{item.description}</p>
                    <span className="mt-7 inline-flex items-center gap-3 border-b-2 border-[#CF1C25] pb-2 font-sans text-sm font-bold">{item.action}<span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">↗</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

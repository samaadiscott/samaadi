import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const destinations = [
  {
    number: "01",
    title: "Prose",
    description: "Fiction, poetry, and longer pieces. Writing that can stand on its own.",
    href: "/art/prose",
    label: "Read the writing",
  },
  {
    number: "02",
    title: "Photography",
    description: "A collection of photographs, moments, and things worth looking at twice.",
    href: "/art/photography",
    label: "View the photographs",
  },
];

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="min-h-screen bg-[#F5F1EA] text-[#171717]">
        <section className="border-b border-black/10 bg-[#E9E2D6] px-[6vw] py-[12vh]">
          <div className="mx-auto max-w-[1440px]">
            <Link href="/" className="mb-8 inline-flex font-sans text-sm font-semibold text-[#CF1C25] underline underline-offset-4 hover:text-black">← Back to home</Link>
            <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]">Work / Original Art</p>
            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.025em]">ORIGINAL<br />ART.</h1>
            <p className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-black/70">A place for work made to be experienced, not necessarily explained.</p>
          </div>
        </section>
        <section className="mx-auto max-w-[1440px] px-[6vw] py-16">
          <div className="grid gap-0 md:grid-cols-2">
            {destinations.map((item) => (
              <Link key={item.href} href={item.href} className="group border-b border-black/15 py-10 transition-opacity hover:opacity-70 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <p className="font-sans text-xs font-bold tracking-[0.16em] text-[#CF1C25]">{item.number} / ORIGINAL ART</p>
                <h2 className="mt-8 font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9]">{item.title}<span className="ml-3 inline-block text-3xl transition-transform group-hover:translate-x-2">↗</span></h2>
                <p className="mt-5 max-w-md font-sans text-base leading-[1.8] text-black/65">{item.description}</p>
                <p className="mt-8 font-sans text-sm font-bold text-[#164E63] underline underline-offset-4">{item.label}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

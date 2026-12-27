import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const destinations = [
  {
    label: "On the page",
    title: "Prose.",
    description: "Fiction, poetry, and experiments with form.",
    href: "/art/prose",
    action: "Read",
  },
  {
    label: "Through the lens",
    title: "Photography.",
    description: "Places, people, and details I wanted to keep.",
    href: "/art/photography",
    action: "View",
  },
];

export default function OriginalArtPage() {
  return (
    <>
      <SiteNav activePage="art" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="border-b border-black/10">\n          <div className="mx-auto grid max-w-[1440px] gap-10 px-[6vw] pb-[10vh] pt-[12vh] md:grid-cols-[1.25fr_0.75fr] md:items-end">
            <div>
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]">Things I make</p>\n              <h1 className="font-display text-[clamp(5rem,12vw,11rem)] leading-[0.76] tracking-[-0.025em]">MADE<br />BY ME.</h1>
            </div>
            <div className="max-w-md md:justify-self-end">
              <p className="font-sans text-lg leading-relaxed text-black/75">Writing and images, made for their own reasons.</p>
              
              
            </div>
          </div>
        </section>

        <section className="px-[6vw] py-[9vh]">\n          <div className="mx-auto max-w-[1440px]">
            <div className="mb-8 border-b border-black/20 pb-5"><h2 className="font-display text-4xl leading-none sm:text-5xl">THE WORK.</h2></div>\n            <div className="grid gap-0 md:grid-cols-2 md:divide-x md:divide-black/20">
              {destinations.map((item) => (
                <Link key={item.href} href={item.href} className="group flex min-h-[300px] flex-col border-b border-black/20 py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0">
                  <div className="flex items-center justify-between border-b border-black/20 pb-4">
                    <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-black/55">{item.label}</p>
                  </div>
                  <div className="mt-auto pt-12">
                    <h3 className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.82]">{item.title}</h3>
                    <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-black/65">{item.description}</p>
                    <span className="mt-7 inline-flex items-center gap-3 border-b border-black/50 pb-2 font-sans text-sm font-bold">{item.action}<span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">↗</span></span>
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

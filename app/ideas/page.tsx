import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const mainEssay = [
  `What if part of the reason the idea of the “Holy Spirit,” or God itself, resonates is that it offers a visceral description of an unknowable part of the human self? Something within us has desires that people have struggled to understand. Let’s call it the unconscious. Suppose much of desire arises from a sense of lack, and much of it seeks acknowledgment. What if your more virtuous desires reflect what your Soul believes the unconscious desires?`,
  `This echoes Jacques Lacan’s ideas of the “Other” and the “big Other,” in which desire is shaped by a sense of lack and by the need for recognition from an authority beyond the self.`,
  `The unconscious is always present, shaping how you judge whether your desires are acceptable and whether you are a virtuous person. Perhaps the “Holy Spirit” and scripture help people resist becoming consumed by the desires of the unconscious, and help them navigate shame by giving them a way to pursue what they believe is virtuous.`,
  `In this sense, religion and scripture can function as a kind of “big Other”: internal and external systems of language and law that help humanity give structure to parts of the mind that might otherwise feel chaotic.`,
  `But what if there is also a primordial part of the unconscious that seeks to be all-powerful, and can convince people that those judged unvirtuous deserve to suffer, with scripture used to affirm that judgment?`,
  `What if the unconscious is humanity’s portal to experiencing God? Religion may be one of the main ways people make sense of what is unknowable. Its resonance could suggest that Islam and Christianity, among other traditions, give people ways to encounter something deep in human nature and in the world around them.`,
  `Others have approached related questions from different directions. Carl Jung interpreted religious archetypes as expressions of a collective unconscious, and saw religious symbols as ways people encounter and integrate powerful psychic forces. From a harsher perspective, Friedrich Nietzsche examined how the human will to power can be projected onto religion, allowing aggression and resentment to be recast in the language of divine justice and righteous wrath.`,
];

const prideEssay = <>Plato’s argument suggests that when people believe they can act unjustly without consequence, they will. Perhaps the Unconscious’s constant judgment helps restrain that impulse. The reason pride is considered the worst sin <em>is</em> that it can lead you to believe your Ego or Soul is greater than God. It can also convince you that you are above the judgment of the Unconscious. Once you're convinced of that, you may feel free to act unjustly. The more often you act unjustly, the more vulnerable your Soul, and eventually your Ego, may become to obsession with those actions.</>;
const soulEssay = `The Ego's desires, actions, and thoughts may take a long time to get embedded in the Soul. Once they have, they can settle in very deeply and become the part of the person which the world can't see (even if it can see the consequences).`;
const racismEssay = `Racism isn't necessarily hatred of another race. It can also be expressed as a claimed love of your own race. That love becomes racist when it is predicated on devaluing, excluding, or excusing harm to others. In that sense, it can be a destructive language of belonging: it turns loyalty into apathy toward harm done in the group's name, breeds fear, concentrates power, and builds systems to preserve it. The problem isn't belonging or ethnic pride. The problem is using those things to justify domination and unequal treatment. That form of 'love' has to be unrooted from society.`;
const notes = [
  "I have untapped greatness in me, so I'll give it to the world.",
  "I don't want thinking to be my responsibility; I want it to be my freedom.",
  "Winning by conquest is less admirable than winning without conquest. We should be so formidable that we can deter the enemy without needing to kill. Killing is a form of losing.",
  "What really interests me is the science of building a better world.",
  "In worldly things, others may be loyal to an ideology. My loyalty is to effectiveness.",
  "It's a real blessing to dream.",
];

export default function IdeasPage() {
  return (
    <>
      <SiteNav activePage="ideas" />
      <main className="overflow-hidden bg-[#F5F1EA] text-[#171717]">
        <section className="relative border-b border-black/10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#171717 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
          <div className="relative mx-auto grid max-w-[1440px] gap-10 px-[6vw] pb-[10vh] pt-[12vh] md:grid-cols-[1.4fr_0.6fr] md:items-end">
            <div>
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#CF1C25]">Ideas / Writings</p>
              <h1 className="font-display text-[clamp(4.5rem,10vw,9rem)] leading-[0.82] tracking-[-0.025em]">THE INNER<br />WORKINGS.</h1>
            </div>
            <div className="max-w-sm md:justify-self-end">
              <p className="font-sans text-lg leading-relaxed">I keep coming back to the question of what motivates us, what holds us back, and how we build a society that reflects the better aspects of our nature.</p>
              <details className="group mt-5">
                <summary className="cursor-pointer list-none font-sans text-sm font-semibold text-black/55 underline decoration-black/25 underline-offset-4">A little more about this page <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 font-sans text-sm leading-relaxed text-black/65">Some of the thoughts are political. Some are personal. Some of them take you down a route you didn't originally intend to go down. There's no guarantee of a clean conclusion. You've been warned. =)</p>
              </details>
            </div>
          </div>
        </section>

        <section className="border-b border-black/10 bg-[#F5F1EA] px-[6vw] py-6">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
            <p className="font-sans text-sm text-black/65">Looking for fiction, poetry, and longer writing?</p>
            <Link href="/ideas/prose" className="inline-flex items-center gap-3 border border-black/25 px-5 py-3 font-sans text-sm font-bold transition-colors hover:border-[#CF1C25] hover:text-[#CF1C25]">Enter the prose space <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section aria-label="Ideas at a glance" className="border-b border-black/10 bg-[#E9E2D6] px-[6vw] py-8">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6">
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">The collection</p>
              <p className="mt-2 font-display text-2xl">10 ideas <span className="font-sans text-sm font-normal text-black/55">· 4 topic clusters · about 5 min read</span></p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm text-black/70">
              <span>Philosophy <strong>· 1</strong></span>
              <span>Conscience &amp; Identity <strong>· 2</strong></span>
              <span>Society <strong>· 1</strong></span>
              <span>Fragments <strong>· 6</strong></span>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1440px] gap-12 px-[6vw] py-[11vh] lg:grid-cols-[0.35fr_1fr]">
          <aside className="lg:pt-2"><p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#CF1C25]">01 / Philosophy</p></aside>
          <article className="max-w-3xl">
            <h2 className="mb-8 font-display text-[clamp(2.7rem,5.5vw,5rem)] leading-[0.9]">THE UNCONSCIOUS,<br />RELIGION &amp; GOD.</h2>
            <details className="group border-y border-black/15 py-5">
              <summary className="cursor-pointer list-none font-sans text-sm font-bold underline decoration-[#CF1C25] underline-offset-4">Read the full writing <span aria-hidden="true" className="ml-2 inline-block transition-transform group-open:rotate-45">+</span></summary>
              <div className="mt-7 space-y-7 font-sans text-base leading-[1.85] text-black/80">
                {mainEssay.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
            </details>
            <div className="my-12 border-l-[3px] border-[#CF1C25] py-2 pl-6"><p className="font-display text-3xl leading-tight">What if the unconscious is man's gateway into the experience of God?</p></div>
          </article>
        </section>

        <section className="bg-[#171717] text-[#F5F1EA]">
          <div className="mx-auto max-w-[1440px] px-[6vw] py-[10vh]">
            <div className="mb-12 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
              <div><p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#CF1C25]">02 / Related thoughts</p><h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.88]">THE SELF<br />AS ITS OWN CHECK.</h2></div>
              <div className="max-w-lg md:justify-self-end">
                <p className="font-sans leading-relaxed text-white/75">If something in us is judging our desires, what happens when we stop listening? And how does our choice in that situation change who we are?</p>
                <details className="group mt-4"><summary className="cursor-pointer list-none font-sans text-sm font-semibold text-[#F2C94C] underline decoration-white/40 underline-offset-4">Why these belong together <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 font-sans text-sm leading-relaxed text-white/65">These are separate thoughts really, not chapters in one grand theory. They all revolve around one question: how do we keep our own judgment honest?</p></details>
              </div>
            </div>

            <article className="grid gap-6 border-t border-white/20 py-8 md:grid-cols-[0.35fr_1fr]">
              <div><p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#F2C94C]">02A / Conscience</p><h3 className="mt-3 font-display text-3xl">Pride &amp; injustice</h3></div>
              <div className="max-w-3xl"><p className="font-sans leading-relaxed text-white/75">A thought on pride, conscience, and the point at which confidence becomes a license to do wrong.</p><details className="group mt-4"><summary className="cursor-pointer list-none font-sans text-sm font-semibold text-[#F2C94C] underline decoration-white/40 underline-offset-4">Read the full note <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span></summary><p className="mt-4 font-sans text-lg leading-[1.85] text-white/85">{prideEssay}</p></details></div>
            </article>
            <article className="grid gap-6 border-t border-white/20 py-8 md:grid-cols-[0.35fr_1fr]">
              <div><p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#F2C94C]">02B / Identity</p><h3 className="mt-3 font-display text-3xl">The conscious self &amp; the soul</h3></div>
              <div className="max-w-3xl"><p className="font-sans leading-relaxed text-white/75">A note on how considered choices might gradually shape the deeper self.</p><details className="group mt-4"><summary className="cursor-pointer list-none font-sans text-sm font-semibold text-[#F2C94C] underline decoration-white/40 underline-offset-4">Read the full note <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span></summary><p className="mt-4 font-sans text-lg leading-[1.85] text-white/85">{soulEssay}</p></details></div>
            </article>
          </div>
        </section>

        <section className="bg-[#DCE5E7] px-[6vw] py-[10vh]">
          <div className="mx-auto grid max-w-[1440px] gap-8 md:grid-cols-[0.35fr_1fr]">
            <aside><p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">03 / Society</p></aside>
            <article className="max-w-3xl">
              <h2 className="font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.9]">ON WHEN BELONGING BECOMES A JUSTIFICATION.</h2>
              <details className="group mt-7 border-y border-black/15 py-5">
                <summary className="cursor-pointer list-none font-sans text-sm font-bold underline decoration-[#CF1C25] underline-offset-4">Read the full writing <span aria-hidden="true" className="ml-2 inline-block transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-5 max-w-3xl font-sans text-base leading-[1.9] text-black/75">{racismEssay}</p>
              </details>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-[6vw] py-[10vh]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#CF1C25]">04 / Fragments</p><h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9]">THOUGHTS IN PASSING.</h2></div><p className="max-w-sm font-sans text-sm leading-relaxed text-black/65">Not every idea comes as a complete essay. Some are just ideas I wanted to keep before they went off and became something else.</p></div>
          <div className={`grid gap-5 border-t border-black/20 pt-6 ${notes.length === 6 ? "grid-cols-2 grid-rows-3" : notes.length === 4 ? "grid-cols-2 grid-rows-2" : notes.length <= 5 ? "grid-cols-3 grid-rows-3" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
            {notes.map((note, index) => {
              const diePositions: Record<number, [number, number][]> = {
                1: [[2, 2]],
                2: [[1, 1], [3, 3]],
                3: [[1, 1], [2, 2], [3, 3]],
                4: [[1, 1], [3, 1], [1, 3], [3, 3]],
                5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]],
                6: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3]],
              };
              const position = notes.length <= 6 ? diePositions[notes.length][index] : null;
              return (
                <blockquote
                  key={index}
                  style={position ? { gridColumn: position[0], gridRow: position[1] } : undefined}
                  className="flex min-h-32 items-start border-b border-black/20 py-5 md:px-5 md:first:pl-0"
                >
                  <p className="max-w-xl font-display text-[clamp(1.35rem,2.2vw,2.1rem)] leading-[1.12]">“{note}”</p>
                </blockquote>
              );
            })}
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#164E63] px-[6vw] py-[10vh] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#FFFFFF 1.2px, transparent 1.2px)", backgroundSize: "20px 20px" }} />
          <div aria-hidden="true" className="pointer-events-none absolute -right-[7vw] -top-[10vw] h-[32vw] w-[32vw] rounded-full bg-[#F2C94C]/15 blur-[5vw]" />
          <div className="relative mx-auto grid max-w-[1440px] gap-10 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <p className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C94C]">
                From the individual to society
              </p>
              <h2 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.85]">
                POWER NEEDS
                <br />
                A COUNTERWEIGHT.
              </h2>
            </div>
            <div>
              <p className="mb-8 max-w-lg font-sans text-lg leading-relaxed text-white/90">
                These writings explore the forces that shape and restrain the
                individual. Countervailance takes a related question into
                public life: what keeps powerful people and institutions <strong>accountable</strong> when their own judgment is not enough?
              </p>
              <Link
                href="/ideas/countervailance"
                className="group inline-flex items-center gap-3 bg-[#F2C94C] px-6 py-4 font-sans text-sm font-bold text-[#171717] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore Countervailance
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </section>

        <footer className="px-[6vw] py-8"><div className="mx-auto flex max-w-[1440px] justify-between gap-4 font-sans text-xs text-black/50"><span>Ideas &amp; writings</span><Link href="/" className="transition-colors hover:text-[#CF1C25]">Samaadi.net →</Link></div></footer>
      </main>
    </>
  );
}

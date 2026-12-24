import SiteNav from "@/components/SiteNav";

const work = [
  {
    title: "Projects",
    text: <>Things I’m building to <strong>turn ideas into something real</strong>.</>,
    href: "/projects",
  },
  {
    title: "Civic",
    text: <>The work I do to <strong>understand, participate in, and improve</strong> the systems around me.</>,
    href: "/civic",
  },
  {
    title: "Ideas",
    text: <>Questions, writing, and commentary that show what I’m <strong>thinking through next</strong>.</>,
    href: "/ideas",
  },
];

const primaryCta =
  "group inline-flex min-h-14 items-center justify-center gap-3 bg-[#CF1C25] px-6 py-4 font-sans text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base";

const secondaryCta =
  "group inline-flex min-h-12 items-center justify-center gap-3 border border-white/40 bg-transparent px-6 py-3 font-sans text-sm font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#171717] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Home() {
  return (
    <>
      <SiteNav activePage="home" />

      <main className="min-h-screen bg-[#F5F1EA] text-[#171717]">
        {/* PROSE PROMOTION */}
        <section aria-label="Explore prose" className="bg-[#DCE5E7] px-[5vw] py-5 sm:py-6">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-sans text-xs font-extrabold uppercase tracking-[0.16em] text-[#164E63]">A little change of pace</p>
              <h2 className="mt-1 font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-[0.95] text-[#171717]">A little less policy. A little more prose.</h2>
              <p className="mt-2 font-sans text-sm leading-6 text-black/65">Fiction, poetry, and stories that don't need to make a point.</p>
            </div>
            <a href="/art/prose" className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#CF1C25] px-6 py-3 font-sans text-sm font-bold text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]">
              <span>Explore Prose</span><span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">↗</span>
            </a>
          </div>
        </section>
        {/* HERO: restored to the deliberately designed version */}
        <section className="relative min-h-[65.4vh] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/hero-background.jpg')" }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/38" />

          <div className="relative z-10 mx-auto flex min-h-[65.4vh] w-[90%] max-w-[1440px] items-end pb-[4.7vh] pt-[7.64vh]">
            <div className="w-full">
              <div className="mb-[1.8vh] w-fit max-w-[38.2%] rounded-[0.65rem] bg-[#DCE5E7] px-[1.2vw] py-[1.1vh]">
                <p className="font-sans text-[clamp(0.85rem,1.05vw,1.1rem)] font-semibold leading-[1.2] text-[#171717]">
                  Trying to work out how society works?
                </p>
              </div>

              <h1 className="font-display text-[clamp(5rem,14.6vw,14rem)] leading-[0.76] tracking-[-0.02em] text-white">
                Samaadi
                <br />
                Scott
              </h1>

              <div className="mt-[2.36vh] ml-[38.2%] w-[61.8%] max-w-[760px]">
                <p className="font-sans text-[clamp(1rem,1.46vw,1.45rem)] font-medium leading-[1.45] text-white">
                  I'm interested in how <strong>society works</strong>, what <strong>people can achieve</strong> and what they can <strong>build</strong>, and how we can get our systems to work better and work for us.
                </p>

                <div className="mt-[1.8vh] flex flex-wrap items-center gap-[1.2vw]">
                  <p className="font-display text-[clamp(1.8rem,3.82vw,3.8rem)] leading-[0.88] tracking-wide text-white">
                    Worker. Thinker. Builder.
                    <br />
                    Civic entrepreneur!
                  </p>

                  <a href="#work" className={primaryCta}>
                    <span>Let my work inform your view</span>
                    <span aria-hidden="true" className="inline-block origin-center transition-transform duration-200 ease-out group-hover:rotate-[-18deg] group-hover:scale-110">😁</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE PROMISE */}
        <section aria-label="The promise" className="bg-[#DCE5E7] px-[6vw] py-[8vh]">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-3 font-sans text-xs font-extrabold uppercase tracking-[0.18em] text-[#164E63]">What you can expect</p>
                <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.86] text-[#171717]">THE SAMAADI PROMISE.</h2>
              </div>
              <p className="max-w-md font-sans text-base leading-[1.7] text-black/65">Leave with a <strong>much clearer picture</strong> of how society works, why it works that way, and where you can <strong>actually go and make a difference</strong>.</p>
            </div>
            <div className="grid gap-5 border-t border-black/15 pt-7 md:grid-cols-2 md:gap-10">
              <div className="flex items-start gap-5">
                <span aria-hidden="true" className="font-display text-4xl text-[#CF1C25]">◎</span>
                <p className="max-w-lg font-display text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.02] text-[#171717]">Understand the systems that shape our lives.</p>
              </div>
              <div className="flex items-start gap-5">
                <span aria-hidden="true" className="font-display text-4xl text-[#CF1C25]">↗</span>
                <p className="max-w-lg font-display text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.02] text-[#171717]">Find ideas worth challenging and ways of actually putting them into action.</p>
              </div>
            </div>
          </div>
        </section>

        {/* THE QUESTION */}
        <section id="question" className="scroll-mt-8 px-[4.7vw] py-[7.64vw]">
          <div className="mx-auto grid max-w-[1440px] gap-[3.82vw] md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="font-display text-[clamp(4rem,9.44vw,9rem)] leading-[0.82]">
                Wait. Who decided that?
              </h2>
            </div>

            <div className="flex flex-col justify-center">
              <p className="font-sans text-lg leading-[1.8] text-black/75">
                So many aspects of our everyday lives are shaped by <strong>systems we didn't design</strong>: schools, markets, technology, government, and the rules that bind them all together.
              </p>
              <p className="mt-5 max-w-[680px] font-sans text-base leading-[1.8] text-black/65">
                They can <strong>open doors</strong> and create opportunities, just as easily as they can <strong>shut people out</strong>. If something isn't working, it's worth <strong>asking better questions</strong>.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {["Who makes the rules?", "Who benefits from them?", "Who can change them?"].map((question, index) => (
                  <div key={question} className="border-l-2 border-[#CF1C25] bg-white/70 px-4 py-4">
                    <span className="font-sans text-xs font-bold text-[#CF1C25]"> 0{index + 1} </span>
                    <p className="mt-2 font-display text-2xl leading-[1.05]">{question}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT: restored as its own section */}
        <section id="about" className="bg-[#171717] px-[4.7vw] py-[7.64vw] text-white">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid gap-[5vw] md:grid-cols-[1fr_1fr]">
              <div className="md:order-2">
                <h2 className="max-w-[700px] font-display text-[clamp(4rem,9.44vw,9rem)] leading-[0.82]">
                  Why I
                  <br />
                  Started This
                </h2>
                <p className="mt-[2.36vw] max-w-[32rem] font-sans text-[0.95rem] leading-[1.6] text-white/65">
                  I'm working it out by doing it; which is definitely a <strong>far more interesting way</strong> to learn, anyway!
                </p>
              </div>

              <div className="flex flex-col justify-center gap-6 font-sans md:order-1 text-base leading-8 text-white/75 md:text-lg">
                <p>
                  I'm interested in how society works, what people can actually achieve and what they can build, and how we can get our systems to work better and work for us.
                </p>
                <p>
                  That's what <strong>drives me</strong>. I <strong>build things</strong>, I live embedded in the world of society's systems, I <strong>make videos</strong>, I write about ideas and ask the <strong>questions people would rather you didn't</strong>.
                </p>
                <p>
                  You don't need to <strong>have it all figured out</strong> before you actually start. You learn by doing, by building, by getting it wrong and then <strong>making it better</strong>.
                </p>
                <p className="text-white">
                  That's <strong>what I'm doing</strong>. This is the site where I'm <strong>putting it all together</strong>.
                </p>

                <div className="mt-4 flex flex-wrap gap-4">
                  <a href="#work" className={primaryCta}>
                    <span>Let my work inform your view</span>
                    <span aria-hidden="true" className="inline-block origin-center transition-transform duration-200 ease-out group-hover:rotate-[-18deg] group-hover:scale-110">😁</span>
                  </a>
                  <a href="/ideas" className={secondaryCta}>
                    <span>What I think about</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            {/* PROOF OF IMPACT */}
            <div className="mt-16 border-t border-white/15 pt-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#E05A60]">Proof of impact</p>
                  <h3 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9]">Some work. Some receipts.</h3>
                </div>
                <a href="/civic" className="inline-flex items-center gap-2 border-b border-white/35 pb-1 font-sans text-sm font-bold text-white transition-colors hover:border-[#E05A60] hover:text-[#E05A60]">
                  See the evidence <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                <article className="border-l-2 border-[#E05A60] pl-4">
                  <p className="font-display text-5xl tabular-nums">300+</p>
                  <p className="mt-2 font-sans text-sm leading-6 text-white/70"><strong>copies sold</strong> through Wonder Kids Books</p>
                  <a href="https://www.wonderhq.space/home" target="_blank" rel="noreferrer" className="mt-3 inline-block font-sans text-xs font-semibold text-white/55 underline underline-offset-4 hover:text-white">Book project ↗</a>
                </article>
                <article className="border-l-2 border-[#E05A60] pl-4">
                  <p className="font-display text-5xl tabular-nums">49</p>
                  <p className="mt-2 font-sans text-sm leading-6 text-white/70"><strong>student-council communications posts</strong> at Bates in 2024–25</p>
                  <a href="https://www.instagram.com/forabetterbates/" target="_blank" rel="noreferrer" className="mt-3 inline-block font-sans text-xs font-semibold text-white/55 underline underline-offset-4 hover:text-white">@forabetterbates ↗</a>
                </article>
                <article className="border-l-2 border-[#E05A60] pl-4">
                  <p className="font-display text-5xl tabular-nums">100k+</p>
                  <p className="mt-2 font-sans text-sm leading-6 text-white/70"><strong>cross-platform views</strong> in three months, based on creator analytics</p>
                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-sans text-xs font-semibold text-white/55">
                    <a href="https://www.youtube.com/@samaadicivic" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white">YouTube</a>
                    <a href="https://www.tiktok.com/@samaadicivic" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white">TikTok</a>
                    <a href="https://www.instagram.com/samaadicivic/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white">Instagram</a>
                  </div>
                </article>
              </div>
              <p className="mt-7 max-w-3xl font-sans text-xs leading-6 text-white/45">
                These numbers represent different things entirely. Book sales are an <strong>outcome</strong>. Posts are <strong>output</strong>. Views are <strong>reported reach</strong>. They're not the same thing at all.
              </p>
            </div>
          </div>
        </section>

        {/* THE PLAN / WORK */}
        <section id="work" className="scroll-mt-8 bg-[#DCE5E7] px-[4.7vw] py-[7.64vw]">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col gap-[3.82vw] md:flex-row-reverse">
              <div className="w-full md:w-[38.2%]">
                <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">A path from curiosity to action</p>
                <h2 className="font-display text-[clamp(4rem,9.44vw,9rem)] leading-[0.82]">
                  The
                  <br />
                  plan
                </h2>
                <p className="mt-[1.8vw] max-w-[25rem] font-sans text-base leading-[1.65] text-black/65">
                  A path from curiosity to action. Three ways of going from 'I understand the world' to 'I'm going to do something about it'.
                </p>
              </div>
              <div className="w-full md:w-[61.8%]">
                {[
                  { title: "Explore", text: <>Understand the systems that shape our lives: schools, technology, markets and government.</>, href: "/civic" },
                  { title: "Question", text: <>Look at the underlying ideas of those systems, test the assumptions, and ask who has the power and who benefits.</>, href: "/ideas" },
                  { title: "Build", text: <>Turn what you learn into initiatives and projects and practical ways of doing things better.</>, href: "/projects" },
                ].map((item, index) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="group flex items-start justify-between gap-5 border-t border-black/15 py-7 transition-opacity hover:opacity-65 sm:gap-8 sm:py-9"
                  >
                    <div className="flex min-w-0 items-start gap-4 sm:gap-6">
                      <span className="pt-2 font-sans text-xs font-bold tabular-nums text-[#CF1C25]">0{index + 1}</span>
                      <div className="min-w-0">
                        <h3 className="mt-2 font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.95]">{item.title}</h3>
                        <p className="mt-4 max-w-[38rem] font-sans text-base leading-[1.7] text-black/65">{item.text}</p>
                      </div>
                    </div>
                    <span aria-hidden="true" className="mt-2 shrink-0 font-sans text-xl transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-[4.7vw] py-[7.64vw]">
          <div className="mx-auto grid max-w-[1440px] gap-[4vw] md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#CF1C25]">Good questions</p>
              <h2 className="font-display text-[clamp(4rem,9.44vw,8rem)] leading-[0.82]">GOOD<br />QUESTIONS.</h2>
              <p className="mt-6 max-w-sm font-sans text-base leading-[1.7] text-black/60">A little context before you explore.</p>
            </div>
            <div className="border-t border-black/20">
              {[
                { q: "What is this site?", a: <>A home for my civic work, my projects, and my writing. It's a place where what I'm learning about society connects to what I'm building and trying to improve.</> },
                { q: "Who is this for?", a: <>This is for the people who want to go beneath the surface of how society actually works. It's about understanding why society's systems work as they do, questioning what's not working, and helping improve them. You don't need a title or any expertise, just genuine interest and a desire to get involved.</> },
                { q: "What does “civic entrepreneur” mean?", a: <>Someone who approaches public problems as a builder: you identify what isn't working, bring people together, bring ideas together, test practicality, and launch an initiative to solve the problem.</> },
                { q: "Where can I find fiction and poetry?", a: <>Visit <a href="/art/prose" className="font-semibold text-[#164E63] underline decoration-[#164E63]/40 underline-offset-4 transition-colors hover:text-[#CF1C25]">Prose</a> for fiction, poetry, and longer creative writing.</> },
                { q: "What is Countervailance?", a: <><a href="/ideas/countervailance" className="font-semibold text-[#164E63] underline decoration-[#164E63]/40 underline-offset-4 transition-colors hover:text-[#CF1C25]">Countervailance</a> is an accountability framework built around one principle: power must always have a counterweight. It explores how institutions and people with power can be checked.</> },
                { q: "Are these the final positions?", a: <>Not always. Some are fully developed arguments, some are just questions (early thoughts, really), and some are works in progress. Disagreement and considered criticism are absolutely fine.</> },
              ].map((item, index) => (
                <details key={item.q} className="group border-b border-black/20 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-sans text-base font-bold">
                    <span>{item.q}</span>
                    <span aria-hidden="true" className="font-display text-2xl text-[#CF1C25] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl pr-8 font-sans text-sm leading-[1.8] text-black/65">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FEEDBACK */}
        <section id="feedback" className="bg-[#DCE5E7] px-[4.7vw] py-[7.64vw]">
          <div className="mx-auto grid max-w-[1440px] gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#164E63]">Your turn</p>
              <h2 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.84]">HAVE SOMETHING TO SAY?</h2>
            </div>
            <div>
              <p className="max-w-2xl font-sans text-lg leading-[1.8] text-black/75">
                Challenge an argument, suggest an improvement, point out something I've missed, or tell me what you'd like to see on the site. <strong>Thoughtful disagreement is welcome.</strong>
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="/feedback" className={primaryCta}>
                  <span>Send feedback</span><span aria-hidden="true">↗</span>
                </a>
                <div className="flex flex-wrap gap-x-4 gap-y-2 font-sans text-sm font-bold">
                  <a href="https://www.instagram.com/samaadicivic/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-[#CF1C25]">Instagram</a>
                  <a href="https://www.tiktok.com/@samaadicivic" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-[#CF1C25]">TikTok</a>
                  <a href="https://www.youtube.com/@samaadicivic" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-[#CF1C25]">YouTube</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE OPEN ENDING */}
        <section className="bg-[#171717] px-[4.7vw] py-[clamp(5rem,10vw,9rem)] text-white">
          <div className="mx-auto max-w-[1440px]">
            <div className="w-full">
              <h2 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.8]">
                Still figuring it out.
              </h2>
              <p className="mt-8 max-w-[900px] font-sans text-lg leading-[1.8] text-white/80">
                I’m still testing ideas, <strong>trying things out</strong>, and finding new questions worth chasing. You don’t have to agree with everything here. Just <strong>bring your curiosity</strong>.
              </p>
              <p className="mt-6 font-display text-3xl">There’s more to explore.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#work" className={primaryCta}>
                  <span>Let my work inform your view</span>
                  <span aria-hidden="true" className="inline-block origin-center transition-transform duration-200 ease-out group-hover:rotate-[-18deg] group-hover:scale-110">😁</span>
                </a>
                <a href="/ideas" className={secondaryCta}>
                  <span>What I think about</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

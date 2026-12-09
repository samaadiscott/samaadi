import SiteNav from "@/components/SiteNav";

const principles = [
  {
    number: "01",
    title: "Make power answer for its actions.",
    description: <><strong>Strengthen oversight</strong>, expose conflicts of interest, protect whistleblowers, and hold public officials, corporations, and contractors accountable for <strong>serious failures</strong>.</>,
    color: "#F2C94C",
  },
  {
    number: "02",
    title: "Change the rules that protect the powerful.",
    description: <>Challenge <strong>concentrated wealth</strong>, corporate dominance, political corruption, unfair markets, and institutions that shift their costs onto <strong>everyone else</strong>.</>,
    color: "#DCE5E7",
  },
  {
    number: "03",
    title: "Protect freedom and personal agency.",
    description: <>Defend <strong>civil liberties</strong>, personal data, privacy, digital autonomy, and people's ability to make informed choices without <strong>institutional abuse</strong>.</>,
    color: "#F0B5B8",
  },
  {
    number: "04",
    title: "Make public systems work for people.",
    description: <>Improve healthcare, housing, education, infrastructure, and <strong>public services</strong>. Measure results, learn from failure, and <strong>change what doesn't work</strong>.</>,
    color: "#D7E5C5",
  },
];

const areas = [
  {
    number: "01",
    formalTitle: "Democracy and Government Accountability",
    title: "So who put them in charge?",
    intro: <>Public office is <strong>a responsibility</strong>, not a personal possession.</>,
    description: <>Strengthen congressional oversight, protect military independence, improve judicial ethics, protect whistleblowers, and make legislation and government contracting more transparent. The agenda also includes a larger House of Representatives, multimember districts, proportional ranked-choice voting, and constitutional reform on campaign finance and presidential immunity.</>,
    </>,
  },
  {
    number: "02",
    formalTitle: "Economic Fairness and Corporate Power",
    title: "A Little Less Untouchable, Please",
    intro: <>A good business will win by serving the people, not by making it impossible to beat.</>,
    description: <>Strengthen antitrust enforcement, improve worker protections and wages, reform the tax system at the highest levels of wealth, restrict the most exploitative forms of private equity, and end the practice of 'buying' businesses. Back public-benefit grocers, public banks, affordable housing, independent businesses, and special economic zones for co-ops and open-source start-ups. Make digital advertising platforms accountable when they facilitate fraud.</>,
    </>,
  },
  {
    number: "03",
    formalTitle: "Financial Market Reform",
    title: "Wall Street Isn't an Island",
    intro: <>Financial markets should help people <strong>build wealth</strong>, not profit from confusion or desperation.</>,
    description: <>Restore the clear separation between commercial and investment banking, close the regulatory loopholes opened by the fintech sector, make major index providers fiduciaries, eliminate consumer deposit account maintenance fees, cap credit card interest at 30%, and ban election betting and certain event-based contracts where financial incentives could cause serious public harm.</>,
    </>,
  },
  {
    number: "04",
    formalTitle: "Technology, Privacy, and Artificial Intelligence",
    title: "Your Data Isn't a Public Playground",
    intro: <>Technology should <strong>expand your agency</strong>, not turn you into the “great walking dataset.”</>,
    description: <>Give people control over their data. Need affirmative consent before any personal data is shared or used to train AI, or before any optional AI feature is activated. No surveillance pricing. No undisclosed cross-platform tracking. Right to access and delete your data. Greater platform transparency and net neutrality. Easier to leave digital services. Vehicle privacy protected. Better response to organized online fraud. Support an internationally coordinated slowdown of superintelligence until safety is established and the public agrees to proceed.</>,
    </>,
  },
  {
    number: "05",
    formalTitle: "Intelligence and Transparency",
    title: "The More Secret the Power, the Stronger the Oversight",
    intro: <>National security can require secrecy. It cannot make <strong>oversight optional</strong>.</>,
    description: <>Strengthen oversight of the intelligence community and classified programs by Congress and the Judiciary. Implement an automatic review of domestic intelligence records after 25 years, with narrow national security exceptions. Release the Epstein files to the extent that is permitted by law, taking due care to protect the victims, the minors, and the legally protected information. Require companies to disclose material safety risks and adverse findings to regulators and affected communities.</>,
    </>,
  },
  {
    number: "06",
    formalTitle: "Justice, Rights, and Civil Liberties",
    title: "Okay, But What Happens When Things Go Wrong?",
    intro: <><strong>Rights matter most</strong> when protecting them is inconvenient.</>,
    description: <>Shift corrections towards rehabilitation, strengthen due process, protect journalists and whistleblowers, end for-profit detention and prohibit law enforcement from relying on automated predictions as the sole basis for action. Replace ICE in its present form with an accountable successor agency and enforceable civil rights safeguards. Establish independent review and clear limits on the use of defensive force.</>,
    </>,
  },
  {
    number: "07",
    formalTitle: "Health and Environment",
    title: "A Healthier Society Is a Public Project",
    intro: <>You should not have to choose between <strong>getting care</strong> and staying financially secure.</>,
    description: <>Guarantee full health care with no premiums and no cost-sharing for essential covered care. Negotiate prescription drug prices, maintain and adjust the insulin cap for inflation, improve drinking water standards, hold polluters accountable, improve food nutrition labeling, support behavioral health, and protect nursing home residents from extractive ownership. Make healthcare costs clear and invest in prevention and safer communities.</>,
    </>,
  },
  {
    number: "08",
    formalTitle: "Reproductive Rights",
    title: "Your Autonomy Deserves Protection",
    intro: <>Personal medical decisions deserve <strong>real protection</strong>.</>,
    description: <>Protect access to free abortion in the first four months of pregnancy. After four months, protect access for maternal health, severe fetal abnormalities, rape, and incest.</>,
    description: <>Protect access to <strong>free abortion</strong> during the first four months of pregnancy. After four months, protect access for maternal health, severe fetal conditions, rape, and incest.</>,
  },
  {
    number: "09",
    formalTitle: "Education and Social Infrastructure",
    title: "School Should Open Doors, Not Just Fill Seats",
    intro: <>Education should prepare people to <strong>think, participate, and work</strong>, and build a life.</>,
    description: <>Strengthen civic education and critical thinking, literacy, mentoring, and career preparation. Raise teacher pay, expand counseling services and the number of apprenticeships, guarantee access to work-based learning before graduation, improve childcare, and ensure paid parental leave. Invest in public spaces, language learning, digital and media literacy, and practical educational resources.</>,
    </>,
  },
  {
    number: "10",
    formalTitle: "Civic Participation and National Service",
    title: "Civic Life Needs More Than Election Day",
    intro: <>Democracy works better when people can <strong>participate between elections</strong>, too.</>,
    description: <>Expand citizen assemblies, participatory budgeting, public forums, citizen review panels, and voluntary civic service. Strengthen civic education and civic dialogue, establish leadership fellowships, protect lawful political activity, and make Election Day a paid federal holiday with accessible early voting required in all states that receive federal election funding.</>,
    </>,
  },
  {
    number: "11",
    formalTitle: "Information and Media",
    title: "Who gets to decide what we know?",
    intro: <>Free speech matters. So does access to <strong>reliable information</strong> and the ability to question it.</>,
    description: <>Increase transparency in media ownership, political advertising and algorithmic content systems whilst protecting freedom of speech. Support independent and local journalism, media literacy, access to the public domain (primary sources and government records) and clear labeling of reporting, analysis and opinion.</>,
    </>,
  },
  {
    number: "12",
    formalTitle: "Government Effectiveness",
    title: "Government Should Actually Work",
    intro: <>A government that cannot <strong>deliver competently</strong> will struggle to earn, and often does not deserve, trust.</>,
    description: <>Modernize government technology, publish open and accessible public data, reduce the burden of unnecessary administration, and improve the independence of major program evaluations. Improve public safety response models, be open about the extent to which consultants materially influence major decisions, strengthen contractor oversight, protect research funding, and consider public alternatives where private markets consistently fail to deliver for the public.</>,
    </>,
  },
  {
    number: "13",
    formalTitle: "Maryland Innovation",
    title: "Maryland Can Be the Test Kitchen",
    intro: <>Good ideas should be <strong>tested, measured, and improved</strong> in the real world.</>,
    description: <>Build a College Park–Rockville quantum enterprise zone, reform corporate political spending, have data centers pay their full share of the additional infrastructure costs, expand the range of land value taxation options, publish state contract records, support employee ownership, ban artificial entities from voting in local elections, and end Maryland's participation in mass surveillance systems (Flock, etc.) subject to transparent public safeguards.</>,
    </>,
  },
  {
    number: "14",
    formalTitle: "Climate and Energy Transition",
    title: "Make the Clean Choice the Easier Choice",
    intro: <>Climate policy should <strong>protect the future</strong> without ignoring today's costs and needs.</>,
    description: <>Expand renewables and nuclear, storage, grid modernization, domestic manufacturing and energy efficiency via performance-based incentives. Invest in climate adaptation and resilient infrastructure. Reduce unnecessary permitting delays while maintaining the requisite safety and environmental standards, and require full transparency on costs and independent assessment of any major program.</>,
    </>,
  },
  {
    number: "15",
    formalTitle: "National Transportation Innovation Zones",
    title: "Transportation Should Serve You, Not Force You to Serve It",
    intro: <>A city should be <strong>more than a place to drive through</strong>.</>,
    description: <>Create a federal program which funds communities to trial walkable neighborhoods, mixed-use zoning, pedestrian-priority streets, cycle infrastructure and expanded public transport. Assess the outcomes in terms of affordability, accessibility, safety, economic activity and transport costs. Scale up the successful models, of course, whilst maintaining the community's control over their level of participation and how the program is implemented.</>,
    </>,
  },
  {
    number: "16",
    formalTitle: "Foreign Policy",
    title: "Strength Is Not a Blank Check",
    intro: <>Power with purpose. <strong>Strength with restraint</strong>. Peace with accountability.</>,
    description: <>The agenda calls for a much clearer public rationale for extended interventions, with a preference for diplomacy and the consistent application of human rights standards to both allies and adversaries. It also contains positions on Gaza and on federal support, all of which will be subject to independent review and due process.</>,
    </>,
  },
  {
    number: "17",
    formalTitle: "The American AI Dividend",
    title: "You Helped Build AI. Where's Your Money?",
    intro: <>The public helped to build the future. The public should have a stake in it.</>,
    description: <>Create an independent AI sovereign wealth fund that, over time, takes limited, minority, non-voting stakes in major AI companies. The fund must not take corporate control of any of the companies it invests in. The fund must have transparent revenue-generation mechanisms, independent audits, and long-term governance safeguards, and returns on the investment must be paid directly to the American people.</>,
    </>,
  },
];

export default function CountervailancePage() {
  return (
    <>
      <SiteNav activePage="countervailance" />

      <main className="min-h-screen overflow-x-clip bg-[#F5F1EA] text-[#171717]">
        {/* OPENING */}
        <section className="relative overflow-hidden bg-[#164E63] px-[6vw] py-[clamp(5rem,10vw,9rem)] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#FFFFFF 1.3px, transparent 1.3px)", backgroundSize: "22px 22px" }} />
          <div aria-hidden="true" className="pointer-events-none absolute -right-[8vw] -top-[12vw] h-[40vw] w-[40vw] rounded-full bg-[#F2C94C]/20 blur-[6vw]" />

          <div className="relative mx-auto max-w-[1200px]">
            <p className="mb-6 font-sans text-sm font-semibold tracking-[0.08em] text-[#F2C94C]">THE ACCOUNTABILITY AGENDA</p>
            <h1 className="max-w-[1100px] font-display text-[clamp(4.2rem,12vw,10.5rem)] leading-[0.8]">
              Power should<br />always have a<br />counterweight.
            </h1>

            <div className="mt-10 grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
              <div>
                <p className="max-w-[700px] font-sans text-[clamp(1.1rem,2vw,1.5rem)] leading-[1.6] text-white/90">
                  Start with one question: <strong>who has the power</strong>, and who gets to check it?
                </p>
                <details className="group mt-4 max-w-[660px]">
                  <summary className="cursor-pointer list-none font-sans text-sm font-semibold text-[#F2C94C] underline decoration-white/40 underline-offset-4">
                    What does that mean? <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 font-sans leading-[1.8] text-white/75">
                    Countervailance is a working policy agenda to make power answerable, change the rules that protect the powerful, and build systems that serve the people affected by them.
                  </p>
                </details>
              </div>
              <div className="md:justify-self-end md:max-w-[390px]">
                <p className="font-display text-3xl leading-tight text-[#F2C94C]">Not left v right.<br />Power v accountability.</p>
                <a href="#agenda" className="mt-7 inline-flex items-center gap-3 bg-[#F2C94C] px-6 py-4 font-sans font-bold text-[#171717] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Explore the agenda <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <p className="mt-8 font-sans text-sm text-white/60">Nobody should be above accountability. =)</p>
          </div>
        </section>

        {/* THE BASIC IDEA */}
        <section className="px-[6vw] py-[clamp(4rem,8vw,7rem)]">
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-sans text-sm font-bold uppercase tracking-[0.1em] text-[#164E63]">First, the ground rules</p>
              <h2 className="mt-4 font-display text-[clamp(3.4rem,7vw,6rem)] leading-[0.86]">Government: a useful tool, a terrible religion.</h2>
            </div>
            <div className="max-w-[720px]">
              <p className="font-sans text-lg leading-[1.8] text-black/75">
                Government is <strong>one tool</strong>, not the panacea. The best solution might well be a public program, a competitive market, a new technology or a community solution.
              </p>
              <details className="group mt-4">
                <summary className="cursor-pointer list-none font-sans text-sm font-semibold text-[#164E63] underline underline-offset-4">
                  When should the Government get involved? <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="mt-3 space-y-3 font-sans text-sm leading-[1.8] text-black/65">
                  <p>Government should be the <strong>real remedy</strong> for market failure, concentrated power, systemic risk and abuse of authority.</p>
                  <p>When the government does act, it should set out clear objectives, be transparent about the costs involved, measure the outcomes, and be prepared to change direction if the evidence suggests that is the right thing to do.</p>
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* PRINCIPLES */}
        <section className="bg-[#E9E2D6] px-[6vw] py-[clamp(4rem,8vw,7rem)]">
          <div className="mx-auto max-w-[1200px]">
            <p className="font-sans text-sm font-bold uppercase tracking-[0.1em] text-[#164E63]">The mission</p>
            <h2 className="mt-4 max-w-[900px] font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.84]">Change the rules.<br />Keep the power checkable.</h2>
            <p className="mt-6 max-w-[720px] font-sans text-lg leading-[1.75] text-black/70">
              Accountability is important. So are the rules and incentives that shape behavior.
            </p>
            <details className="group mt-3 max-w-[720px]">
              <summary className="cursor-pointer list-none font-sans text-sm font-semibold text-[#164E63] underline underline-offset-4">
                A little further information <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 font-sans text-sm leading-[1.8] text-black/60">
                The agenda is open to criticism. None of the proposed solutions will get a free run.
              </p>
            </details>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {principles.map((item) => (
                <article key={item.number} className="rounded-2xl p-6 sm:p-8" style={{ backgroundColor: item.color }}>
                  <p className="font-sans text-sm font-bold text-black/45">{item.number}</p>
                  <h3 className="mt-5 max-w-[440px] font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.92]">{item.title}</h3>
                  <p className="mt-4 font-sans leading-[1.75] text-black/70">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* A QUICK MAP */}
        <section id="agenda" className="scroll-mt-8 bg-white px-[6vw] py-[clamp(4rem,8vw,7rem)]">
          <div className="mx-auto max-w-[1200px]">
            <p className="font-sans text-sm font-bold uppercase tracking-[0.1em] text-[#164E63]">A map, not a magic wand</p>
            <h2 className="mt-4 max-w-[1000px] font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.84]">17 areas.<br />One core question.</h2>
            <p className="mt-6 max-w-[720px] font-sans leading-[1.8] text-black/70">
              17 subjects. No prescribed order. Start wherever your interest leads you.
            </p>

            <nav aria-label="Jump to a policy area" className="mt-9 flex flex-wrap gap-2">
              {areas.map((area) => (
                <a key={area.number} href={`#area-${area.number}`} className="rounded-full border border-black/15 px-3 py-2 font-sans text-xs font-semibold text-black/65 transition-colors hover:border-[#164E63] hover:bg-[#164E63] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E63]">
                  {area.number} · {area.formalTitle}
                </a>
              ))}
            </nav>

            <div className="mt-12 space-y-3">
              {areas.map((area) => (
                <article id={`area-${area.number}`} key={area.number} className="scroll-mt-24 rounded-2xl border border-black/10 bg-[#F5F1EA] p-5 sm:p-7">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="pt-1 font-sans text-sm font-bold tabular-nums text-[#164E63]">{area.number}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-black/45">{area.formalTitle}</p>
                      <h3 className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95]">{area.title}</h3>
                      <p className="mt-3 max-w-[800px] font-sans leading-[1.75] text-black/75">{area.intro}</p>
                      {area.number === "08" ? (
                        <p className="mt-3 max-w-[850px] font-sans text-sm leading-[1.8] text-black/60">{area.description}</p>
                      ) : (
                        <details className="group mt-5 border-t border-black/10 pt-4">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-sm font-bold text-[#164E63] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164E63]">
                            <span>Explore the proposals</span>
                            <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
                          </summary>
                          <div className="mt-4 max-w-[850px] font-sans text-sm leading-[1.9] text-black/65">{area.description}</div>
                        </details>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* ACCOUNTABILITY MECHANISMS */}
            <section className="mt-12 grid gap-4 lg:grid-cols-2">
              <article className="rounded-2xl bg-[#171717] p-7 text-white sm:p-9">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#F2C94C]">A proposed accountability mechanism: Executive Demerit</p>
                <details className="group mt-4 border-t border-white/20 pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <span className="font-display text-[clamp(2.7rem,5vw,4.5rem)] leading-[0.9]">Executive Demerit</span>
                    <span aria-hidden="true" className="shrink-0 text-2xl text-[#F2C94C] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="mt-5 space-y-3 font-sans text-sm leading-[1.85] text-white/75">
                    <p>Establish an Executive Demerit system administered by the Executive Office to publicly identify serious failures in <strong>ethics and accountability</strong>, safety, transparency, or public stewardship.</p>
                    <p>A demerit would require verified misconduct, abuse of authority, gross negligence, or a serious failure of responsibility causing significant public harm or substantial erosion of public trust. An <strong>independent bipartisan panel</strong> would review the evidence and publicly explain its recommendation.</p>
                    <p>It would be a <em>public accountability</em> measure, not a criminal or civil punishment. It could not be issued simply because of political disagreement, ideological disagreement, lawful and unpopular speech, or policy disagreement. The demerit would be so rare that it wouldn't become another tool in the partisan arsenal.</p>
                  </div>
                </details>
              </article>
              <article className="rounded-2xl bg-[#164E63] p-7 text-white sm:p-9">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#F2C94C]">The standard: Learn. Test. Correct.</p>
                <details className="group mt-4 border-t border-white/20 pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <span className="font-display text-[clamp(2.7rem,5vw,4.5rem)] leading-[0.9]">Learn. Test. Correct.</span>
                    <span aria-hidden="true" className="shrink-0 text-2xl text-[#F2C94C] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="mt-5 space-y-3 font-sans text-sm leading-[1.85] text-white/80">
                    <p>Ask the same questions of every institution: who has the power, who checks it, what evidence supports its use, who can challenge the decision, and <strong>what happens when it fails</strong>?</p>
                    <p>No company should be in a position to set the terms of a market without competition. No government body should be above oversight. No tech platform should be able to control your information without giving you real agency over it. No intelligence agency should be above democratic scrutiny. No political ally should be entitled to an exemption from the standards that would apply to an enemy.</p>
                    <p>No organization should be running without some form of accountability.</p>
                  </div>
                </details>
              </article>
            </section>

          </div>
        </section>

        {/* CLOSING */}
        <section className="relative overflow-hidden bg-[#F2C94C] px-[6vw] py-[clamp(5rem,10vw,9rem)]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-[5vw] -top-[10vw] h-[30vw] w-[30vw] rounded-full bg-[#E05A60]/20 blur-[5vw]" />
          <div className="relative mx-auto max-w-[1200px]">
            <p className="font-sans text-sm font-bold uppercase tracking-[0.1em] text-black/55">And that's the point</p>
            <h2 className="mt-5 max-w-[950px] font-display text-[clamp(4rem,10vw,9rem)] leading-[0.8]">Power is a<br />responsibility.</h2>
            <p className="mt-8 max-w-[720px] font-sans text-lg leading-[1.8]">
              Power exists to build better systems. Democracy is strongest when power is widely distributed, institutions can be challenged, people are properly informed, and accountability remains even when it's inconvenient.
            </p>
            <p className="mt-6 font-display text-3xl">Power should always have a counterweight.</p>
            <nav aria-label="Explore more of Samaadi.net" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-sans text-sm font-bold">
              <a href="/ideas" className="underline decoration-black/35 underline-offset-4 transition-colors hover:text-[#164E63]">More ideas and writing ↗</a>
              <a href="/civic" className="underline decoration-black/35 underline-offset-4 transition-colors hover:text-[#164E63]">Civic work ↗</a>
              <a href="/projects" className="underline decoration-black/35 underline-offset-4 transition-colors hover:text-[#164E63]">Projects I'm building ↗</a>
            </nav>
            <a href="/" className="mt-8 inline-flex items-center gap-3 bg-[#171717] px-6 py-4 font-sans font-bold text-white transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164E63]">
              Back to Samaadi.net <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <p className="mx-auto mt-7 max-w-[800px] px-[6vw] pb-8 font-sans text-sm leading-[1.8] text-black/50">
          This is an overview page, not the <a href="https://docs.google.com/document/d/10vc88JKkNPM6tvgCyUFty89aLTJn36lq/edit?usp=sharing&ouid=109046789529405891188&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#164E63] underline underline-offset-4 transition-colors hover:text-[#A9161E]">full policy text</a>. Proposals are still open to research, legal analysis, public comment, and amendment.
        </p>
      </main>
    </>
  );
}

import SiteNav from "@/components/SiteNav";

const principles = [
  {
    number: "01",
    title: "Make power answer for its actions.",
    description: <>Strengthen oversight, expose conflicts of interest, protect whistleblowers, and hold public officials, corporations, and contractors accountable. Make failures visible and require meaningful correction.</>,
    color: "#F2C94C",
  },
  {
    number: "02",
    title: "Change the rules that protect the powerful.",
    description: <>Challenge concentrated wealth, corporate political influence, corruption, unfair markets, exploitative business practices, and institutions that shift their costs onto the public.</>,
    color: "#DCE5E7",
  },
  {
    number: "03",
    title: "Protect freedom and personal agency.",
    description: <>Protect civil liberties, personal data, privacy, digital freedom, and people's ability to make informed choices without institutional abuse or manipulation.</>,
    color: "#F0B5B8",
  },
  {
    number: "04",
    title: "Make public systems work for people.",
    description: <>Improve healthcare, housing, education, infrastructure, and public services. Set clear goals, disclose costs, measure results, and change what doesn't work.</>,
    color: "#D7E5C5",
  },
];

const areas = [
  {
    number: "01",
    formalTitle: "Democracy and Government Accountability",
    title: "So who put them in charge?",
    intro: <>Public office is a responsibility, not a private possession.</>,
    description: <>Strengthen <strong>congressional and judicial oversight</strong>, protect military independence, improve judicial ethics, protect whistleblowers, and make legislation, public spending, and government contracting more transparent. Structural proposals include a larger House, proportional ranked-choice voting, independent redistricting, an anti-corruption bureau, and reforms to campaign finance, presidential immunity, pardons, and judicial terms.</>,
  },
  {
    number: "02",
    formalTitle: "Economic Fairness and Corporate Power",
    title: "A Little Less Untouchable, Please",
    intro: <>A good business will win by serving the people, not by making it impossible to beat.</>,
    description: <>Strengthen <strong>antitrust enforcement</strong>, improve wages and worker protections, reform taxes on concentrated wealth, and restrict exploitative private-equity practices. Support worker co-ops, employee ownership, public-benefit grocers, public banks, affordable housing, independent businesses, and open-source start-ups. Make digital ad platforms accountable when they enable fraud, and hold parent companies responsible when they abuse corporate structures to evade obligations.</>,
  },
  {
    number: "03",
    formalTitle: "Financial Market Reform",
    title: "Wall Street Isn't an Island",
    intro: <>Financial markets should help people build wealth, not profit off confusion and desperation.</>,
    description: <>Restore the <strong>separation</strong> between commercial and investment banking, close fintech regulatory loopholes, make major index providers fiduciaries, eliminate consumer deposit-account fees, and cap credit-card interest at 30%. Prohibit election betting and other markets tied to death, violent crime, terrorism, military operations, or events where financial incentives could cause serious public harm. Add enforceable spending limits, cooling-off periods, self-exclusion, and safeguards against manipulative platform design.</>,
  },
  {
    number: "04",
    formalTitle: "Technology, Privacy, and Artificial Intelligence",
    title: "Your Data Isn't a Public Playground",
    intro: <>Technology should give you more agency, not turn you into the 'great walking dataset'.</>,
    description: <>Give people <strong>control over their data</strong>. Require affirmative consent before personal data is shared or used to train AI, and before optional AI features are activated. Prohibit surveillance pricing and undisclosed cross-platform tracking. Establish rights to access and delete personal data, strengthen platform transparency and net neutrality, make digital services easier to leave, protect vehicle privacy, and improve the response to organized online fraud. Support an internationally coordinated slowdown of superintelligent AI until safety is established and the public agrees to proceed.</>,
  },
  {
    number: "05",
    formalTitle: "Intelligence and Transparency",
    title: "The More Secret the Power, the Stronger the Oversight",
    intro: <>National security can require secrecy. It cannot, however, make oversight optional.</>,
    description: <>Strengthen <strong>congressional and judicial oversight</strong> of intelligence agencies and classified programs. Automatically review domestic intelligence records after 25 years, subject to narrow national-security exceptions. Release the Epstein files to the maximum extent permitted by law while protecting victims, minors, and legally protected information. Require companies to disclose material safety risks and adverse findings to regulators and affected communities.</>,
  },
  {
    number: "06",
    formalTitle: "Justice, Rights, and Civil Liberties",
    title: "Okay, But What Happens When Things Go Wrong?",
    intro: <>Rights matter most when protecting them is inconvenient.</>,
    description: <>Shift corrections towards <strong>rehabilitation, education, treatment, and reintegration</strong>; strengthen due process; protect journalists and whistleblowers; and end private prisons and for-profit detention. Prohibit law enforcement from relying on automated predictions alone as the basis for action. Replace ICE in its present form with an accountable successor agency, strengthen detention oversight, and establish independent review and clear limits on defensive force.</>,
  },
  {
    number: "07",
    formalTitle: "Health and Environment",
    title: "A Healthier Society Is a Public Project",
    intro: <>You shouldn't have to pick between getting care and being financially secure.</>,
    description: <>Guarantee <strong>comprehensive healthcare</strong> without premiums or cost-sharing for covered essential services. Negotiate prescription drug prices, maintain and index the insulin cap, improve drinking-water standards, hold polluters accountable, strengthen behavioral-health support, and protect nursing-home residents from extractive ownership. Introduce standardized nutrition scores, direct food-tax revenue toward healthier options, disclose care costs, and invest in prevention and environmental health.</>,
  },
  {
    number: "08",
    formalTitle: "Reproductive Rights",
    title: "Your Autonomy Deserves Protection",
    intro: <>Personal medical decisions must be protected.</>,
    description: <>Protect access to <strong>free abortion</strong> during the first four months of pregnancy. After four months, protect access for maternal health, severe fetal conditions, rape, and incest.</>,
  },
  {
    number: "09",
    formalTitle: "Education and Social Infrastructure",
    title: "School Should Open Doors, Not Just Fill Seats",
    intro: <>Education should equip people to think, participate, work, and lead a life.</>,
    description: <>Strengthen <strong>civic education and critical thinking</strong>, literacy, mentoring, and career preparation. Raise teacher compensation, expand counseling and apprenticeships, guarantee every high-school student access to work-based learning before graduation, improve childcare, and guarantee paid parental leave. Invest in public spaces, language learning, digital and media literacy, and open educational resources.</>,
  },
  {
    number: "10",
    formalTitle: "Civic Participation and National Service",
    title: "Civic Life Needs More Than Election Day",
    intro: <>Democracy works better when people can participate in between the elections as well.</>,
    description: <>Expand <strong>citizen assemblies</strong>, participatory budgeting, public forums, citizen review panels, and voluntary civic service. Strengthen civic dialogue, establish leadership fellowships, protect lawful political activity, and make Election Day a paid federal holiday while requiring accessible early voting in states receiving federal election funding. Guarantee free school breakfast and lunch, and provide every citizen an opt-out free passport at age 16.</>,
  },
  {
    number: "11",
    formalTitle: "Information and Media",
    title: "Who gets to decide what we know?",
    intro: <>Free speech is important. So is access to reliable information and the ability to question that information.</>,
    description: <>Increase <strong>transparency in media ownership</strong>, political advertising, and algorithmic content systems while protecting freedom of speech. Support independent and local journalism, media literacy, public access to primary sources and government records, and clear distinctions between reporting, analysis, and opinion. Modernize broadcast and cable fairness requirements without imposing false equivalence or government control of editorial conclusions.</>,
  },
  {
    number: "12",
    formalTitle: "Government Effectiveness",
    title: "Government Should Actually Work",
    intro: <>A government that can't deliver competently will have a hard time earning public trust and often won't deserve it.</>,
    description: <>Modernize <strong>government technology</strong>, publish searchable public data and secure APIs, reduce unnecessary administrative delays, and independently evaluate major programs. Disclose when consultants materially influence consequential decisions, strengthen contractor transparency and accountability, protect civilian research funding, and consider public alternatives when private markets consistently fail to serve the public interest. Officials remain responsible for decisions they authorize, even when others provide the analysis.</>,
  },
  {
    number: "13",
    formalTitle: "Maryland Innovation",
    title: "Maryland Can Be the Test Kitchen",
    intro: <>Good ideas need to be trialed, measured, and improved in the real world.</>,
    description: <>Build a <strong>College Park–Rockville quantum enterprise zone</strong>; restrict corporate political spending and require disclosure of permitted spending; make data centers pay the additional energy, water, and infrastructure costs they create; expand local land-value taxation options; publish state contract records; support employee ownership; reserve municipal voting for individual residents; and end Maryland's participation in mass-surveillance systems such as Flock, subject to transparent public safeguards.</>,
  },
  {
    number: "14",
    formalTitle: "Climate and Energy Transition",
    title: "Make the Clean Choice the Easier Choice",
    intro: <>Climate policy should protect the future without ignoring the costs and needs of today.</>,
    description: <>Expand <strong>renewables, nuclear power, energy storage, grid modernization, domestic manufacturing, and energy efficiency</strong> through performance-based incentives. Invest in climate adaptation and resilient infrastructure. Reduce unnecessary permitting delays while maintaining safety and environmental standards, and require transparent costs, measurable targets, and independent evaluation of major programs.</>,
  },
  {
    number: "15",
    formalTitle: "National Transportation Innovation Zones",
    title: "Transportation Should Serve You, Not Force You to Serve It",
    intro: <>A city should be more than a place to drive through.</>,
    description: <>Create a <strong>federal program</strong> that funds communities to test walkable neighborhoods, mixed-use zoning, pedestrian-priority streets, cycling infrastructure, and expanded public transit. Evaluate affordability, accessibility, safety, economic activity, and transportation costs. Expand successful models while preserving local authority over participation and implementation.</>,
  },
  {
    number: "16",
    formalTitle: "Foreign Policy",
    title: "Strength Is Not a Blank Check",
    intro: <>Power with purpose. Strength with restraint. Peace with accountability.</>,
    description: <>Strengthen <strong>congressional oversight</strong> of military interventions and require clearer public justification for extended operations. Prioritize diplomacy, apply human-rights standards consistently to allies and adversaries, scrutinize civilian harm, and condition federal contracts and military exports on responsible conduct. The agenda explicitly calls for recognition of the genocide committed against Palestinians in Gaza, as concluded by the UN Independent International Commission of Inquiry, and reassessment of U.S. support for Israel.</>,
  },
  {
    number: "17",
    formalTitle: "The American AI Dividend",
    title: "You Helped Build AI. Where's Your Money?",
    intro: <>The public helped to build the future. The public should have a stake in it.</>,
    description: <>Create an independent <strong>AI sovereign wealth fund</strong> that gradually acquires limited, minority, non-voting stakes in major AI companies. The fund must not take corporate control. Establish transparent revenue mechanisms, independent audits, and long-term governance safeguards, then distribute a portion of investment returns directly to American citizens.</>,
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
              Power must<br />always have a<br />check.
            </h1>

            <div className="mt-10 grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
              <div>
                <p className="max-w-[700px] font-sans text-[clamp(1.1rem,2vw,1.5rem)] leading-[1.6] text-white/90">
                  Start with one question: <strong>who has the power</strong>, and who gets to check it?
                </p>
                <div className="mt-5 max-w-[660px]">
                  <h2 className="font-display text-3xl text-[#F2C94C]">What does that mean?</h2>
                  <p className="mt-3 font-sans leading-[1.8] text-white/75">
                    Countervailance is a working policy agenda to make power answerable, change the rules that protect the powerful, and build institutions that serve the people affected by them.
                  </p>
                </div>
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
                Government is <strong>not the default answer</strong>. The best solution might be a competitive market, a neighborhood association, a charity, a worker co-op, or simply letting people choose. Government can facilitate solutions without having to create them.
              </p>
              <div className="mt-5">
                <h3 className="font-display text-2xl">When should the Government get involved?</h3>
                <div className="mt-3 space-y-3 font-sans text-sm leading-[1.8] text-black/65">
                  <p>Government intervention in markets is warranted when there is <strong>public failure</strong>: significant concentration, high systemic risk, abuse of power, or a serious avoidance of responsibility.</p>
                  <p>When government does act, it should define its objectives, disclose its costs, undergo independent review, measure outcomes, and correct course when evidence shows that it should. A public program should not be allowed to fail without explanation.</p>
                </div>
              </div>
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
            <div className="mt-3 max-w-[720px]">
              <h3 className="font-display text-2xl">A little further information</h3>
              <p className="mt-3 font-sans text-sm leading-[1.8] text-black/60">
                Every proposal is open to criticism, evidence, legal analysis, public comment, and amendment. No proposal gets a free pass simply because it appears in this agenda.
              </p>
            </div>

            <h3 className="mt-10 font-display text-3xl">Four principles</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-sm text-black/60">
              <span><strong className="text-[#171717]">17 policy areas</strong></span>
              <span>5 topic clusters</span>
              <span>About 7 min read</span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ["Democracy & Accountability", "5 areas"],
                ["Markets & Economic Power", "3 areas"],
                ["Rights & Public Services", "4 areas"],
                ["Technology, Climate & AI", "3 areas"],
                ["Infrastructure & Foreign Affairs", "2 areas"],
              ].map(([topic, count]) => (
                <div key={topic} className="border-l-2 border-[#164E63] bg-[#F5F1EA] px-4 py-3">
                  <p className="font-sans text-xs leading-snug text-black/60">{topic}</p>
                  <p className="mt-1 font-display text-xl">{count}</p>
                </div>
              ))}
            </div>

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
                    <p>Establish an Executive Demerit system, run by the Executive Office, to publicly flag serious failures in ethics and accountability, safety, transparency, or public stewardship.</p>
                    <p>A demerit may be issued only when there is demonstrable misconduct, abuse of authority, gross negligence, or a serious failure of responsibility that has caused significant public harm or seriously eroded public trust. An independent, bipartisan oversight panel should review the evidence and publicly explain its recommendation before a demerit is issued.</p>
                    <p>An Executive Demerit would be a <em>public accountability</em> measure, not a criminal or civil penalty. It could not be issued for political or ideological disagreement, lawful unpopular speech, or policy disagreement. Demerits should be exceptional; otherwise, the system itself could become another political tool.</p>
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
            <p className="font-sans text-sm font-bold uppercase tracking-[0.1em] text-black/55">And that's the point.</p>
            <h2 className="mt-5 max-w-[950px] font-display text-[clamp(4rem,10vw,9rem)] leading-[0.8]">Power is a<br />responsibility.</h2>
            <p className="mt-8 max-w-[720px] font-sans text-lg leading-[1.8]">
              Power's purpose is to build systems that improve people's lives. A good government creates institutions that can check power, correct errors, adapt to new evidence, and ultimately operate without dependence on those who created them. Democracy is strongest when power is dispersed, institutions are contestable, people are informed, and accountability remains even when it's inconvenient.
            </p>
            <p className="mt-6 font-display text-3xl">Power must have a counterweight.</p>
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

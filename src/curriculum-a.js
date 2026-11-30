// The passages ground the readings. The classroom cases and card alternatives are editorial.
const friedman = ["Milton Friedman, Capitalism and Freedom", "1962, introduction and chapter I, excerpt reprinted by the Fraser Institute", "https://www.fraserinstitute.org/sites/default/files/FreedomDemocracyEconomicWelfareCh2.pdf"];
const dsa = ["Democratic Socialists of America, About Us", "Organizational statement, paragraphs on reform, democratic planning, and market mechanisms", "https://www.dsausa.org/about-us/"];
const marx = ["Karl Marx, Wage Labour and Capital", "1849 text, revised English edition, chapter VI on the relation of wage labour to capital", "https://www.marxists.org/archive/marx/works/1847/wage-labour/ch06.htm"];
const cutrone = ["Chris Cutrone, The future of socialism", "2018, final paragraphs before “Future” and addendum", "https://platypus1917.org/2018/04/01/the-future-of-socialism-what-kind-of-illness-is-capitalism/"];
const frankfurt = ["Socialist International, Aims and Tasks of Democratic Socialism", "1951 Frankfurt declaration, Economic Democracy, points 1–7", "https://www.socialistinternational.org/our-meetings/congresses/i-frankfurt/"];
const mill = ["John Stuart Mill, Principles of Political Economy", "1871 edition, book IV, chapter VII, especially §6 on workers' associations", "https://www.davidmhart.com/liberty/EnglishClassicalLiberals/MilJS/PrinciplesPoliticalEconomy/1871edition/PPE2.html"];
const bernstein = ["Eduard Bernstein, Evolutionary Socialism", "1899, chapter III(c), Democracy and Socialism", "https://www.marxists.org/reference/archive/bernstein/works/1899/evsoc/ch03-2.htm"];
const luxemburg = ["Rosa Luxemburg, Reform or Revolution", "Chapter VIII, Conquest of Political Power", "https://www.marxists.org/archive/luxemburg/1900/reform-revolution/ch08.htm"];
const ica = ["International Cooperative Alliance, Statement on the Cooperative Identity", "1995 revision, principles 2–4 on member control, capital, and autonomy", "https://www.ica.coop/en/cooperatives/cooperative-identity"];
const hart = ["Oliver Hart, Incomplete Contracts and Control", "2016 prize lecture, discussion of residual control rights and asset ownership", "https://www.nobelprize.org/uploads/2018/06/hart-lecture.pdf"];
const codet = ["German Codetermination Act, §7", "Composition of supervisory boards in covered enterprises", "https://www.gesetze-im-internet.de/mitbestg/__7.html"];
const italy = ["A. Cristini, M. Grasseni and S. Signori, Can worker cooperatives stabilize employment and remain financially sound during a prolonged recession?", "Applied Economics, published online 2022, abstract and analysis of 2011–18 Italian accounts", "https://doi.org/10.1080/00036846.2022.2118963"];
const boardStudy = ["S. Jäger, B. Schoefer and J. Heining, Labor in the Boardroom", "2020 revision, abstract and empirical design using incorporation dates", "https://www.nber.org/papers/w26519"];

function lesson(id, kind, title, summary, blocks, sources, links, prompt, a, b) {
  return {id, kind, title, summary, blocks, sources, links, card: {prompt, a, b}};
}

const systems = [
  lesson("market-or-capitalism", "Definition", "Can a socialist enterprise sell at market prices?",
    "Begin with a bakery whose workers change its ownership while the customers keep coming.",
    [
      ["bakery","The same loaf on Monday","On Friday, an investor owns the bakery, hires the manager, and receives the remaining profit. Over the weekend the bakers buy the business and elect the manager. On Monday bread still sells for four dollars. A customer standing at the counter might miss the most consequential change in the shop."],
      ["read","Two uses of the market","Friedman defends market exchange as a way for people to cooperate across differences in their ends. The Democratic Socialists of America's statement also makes room for market mechanisms, alongside democratic planning. That overlap is narrow. The authors have different views about how investment and economic power should be organized."],
      ["exercise","Try the classification twice","First classify the bakery by its process for setting prices. Then classify it by who can dismiss the manager. State which classification would help a customer needing cheaper bread and which would help a baker facing dismissal. Write down one question each classification leaves open."]
    ], [friedman,dsa], ["capitalism","socialism","cooperative-votes"],
    "A legal register must give residents one prominent fact about every local enterprise. Which should appear first?",
    "Show who can appoint and remove its governing board.", "Show whether customers can choose between competing suppliers."),
  lesson("private-enterprise", "Thinker", "Milton Friedman and the power to refuse",
    "Follow Friedman's argument from alternative trading partners to political independence.",
    [
      ["publisher","A printer for the dissenter","Suppose a citizen wants to circulate an unpopular essay. If many independent printers can take the job, a refusal from one may carry little weight. Friedman argues that dispersed economic power can give people room to act independently of political authorities. Buying paper and finding a willing printer are parts of a political freedom in this account."],
      ["conditions","Look for the actual alternatives","Now suppose all local printers depend on the same lender or will face the same boycott. A headcount of registered companies no longer tells us what the dissenter can do. Compare the price of the next available option with the speaker's resources. Whether alternatives work in a particular town is an empirical question."],
      ["objection","Which remedy keeps a door open?","An independent public print room could widen access for unpopular groups. Its eligibility rules could also expose speakers to political pressure. Specify who controls those rules, how a rejection is appealed, and whether private alternatives remain usable. A defense of choice has to examine each gatekeeper."]
    ], [friedman], ["market-or-capitalism","exit-and-voice"],
    "A town has funds for one initiative to widen access to printing. Which would you fund?",
    "A publicly owned print room with an enforceable equal-access policy.", "Portable printing vouchers redeemable at independent shops, including out-of-town suppliers."),
  lesson("capital-and-wages", "Thinker", "Marx on what makes a machine capital",
    "Trace the ownership and employment relationship around a sewing machine.",
    [
      ["machine","Three sewing rooms","A tailor uses her own machine. Another rents an identical machine by the day. A third works a shift on the owner's machine for an agreed wage. Materials, technique, and output can be held constant while the claims on the product change. Who must return tomorrow on whose terms?"],
      ["argument","A relationship that reproduces itself","In Wage Labour and Capital, Marx describes the employer buying the use of the worker's labor power. The result can increase the resources with which the employer hires labor again. The worker uses the wage to live. The argument concerns the reproduction of this relationship even where a particular employer and worker both gain from a sale."],
      ["challenge","Change one condition","Give the third tailor a large cash inheritance. She now has substantial bargaining power, although her contract still pays wages. Have you changed the general social relation, the conditions under which she enters it, or both? A critic might explain the wage through competition among employers. Ask which facts would distinguish the accounts."]
    ], [marx], ["capitalism","surplus","ownership-bundle"],
    "A foundation wants to expand seamstresses' independence. Two equally costly programs are available.",
    "Provide an unconditional income cushion that workers keep across jobs.", "Transfer sewing equipment and a workshop lease to an association governed by the workers."),
  lesson("socialism-and-freedom", "Proposition", "Could everyone own shares and still fear automation?",
    "Separate a wider distribution of capital income from the ability to live with less compulsory work.",
    [
      ["scenario","Shares in the automated factory","Imagine workers hold small shares in every firm through a common fund. A factory halves the labor it needs. Its former employees receive the same dividend as everyone else. Their income may still collapse if their wages had supplied most of it. Common ownership, benefit size, and access to jobs each matter."],
      ["reading","Cutrone's question about the surplus","Cutrone's 2018 argument turns on the capacity that science and technology release and the way society organizes access to that capacity through employment. The hypothetical fund lets us ask which aspect of the diagnosis a reform addresses. Neither the fund nor the following policy choices are proposals attributed to him."],
      ["flourishing","What would a freed hour permit?","Compare a worker who welcomes time for caring for a parent with one who gains identity and friendship at work. A measure of hours saved cannot tell us whether either can afford to choose. Ask how secure their income is, who sets their schedule, and who may use the machine next."]
    ], [cutrone], ["cutrone","surplus","factory"],
    "A town's technology dividend can finance one lasting benefit of equal expected cost. Which should it guarantee?",
    "An income payment to every resident, including people outside employment.", "The option of shorter paid hours for employed residents without reducing annual earnings."),
  lesson("democratic-socialism", "Ideology", "Which public gets a say in a democratic economy?",
    "A hospital tests three plausible meanings of democratic control.",
    [
      ["publics","Workers, users, and residents","A nurses' assembly, a patients' association, and a city council could each plausibly claim a democratic mandate over a hospital. Nurses understand staffing on a night shift. Patients bear the consequences of waiting. Residents finance the service. Giving one body authority over every decision can leave the others poorly represented."],
      ["dsa","Read an organization's own statement","The Democratic Socialists of America connect political democracy to a voice in economic decisions and describe reforms that build the power of working people. Their general statement leaves room for several arrangements at our hypothetical hospital. Establishing what a particular local chapter advocates would require a further source."],
      ["task","Write the division of powers","Assign authority over three decisions: the annual budget, the overnight roster, and the closure of a ward. Name the people entitled to challenge each decision and the body that would hear the challenge. A democratic label becomes more informative once a losing minority can find the appeal procedure."]
    ], [dsa], ["socialism","codetermination","social-democracy"],
    "A community hospital must approve a permanent change in opening hours. Which arrangement should its charter use?",
    "Give the final vote to an elected local council after a staff hearing.", "Require agreement from both an elected patient council and elected staff representatives."),
  lesson("social-democracy", "Ideology", "What did postwar democratic socialists leave in private hands?",
    "Read the 1951 Frankfurt declaration alongside an actual postwar public service.",
    [
      ["document","Frankfurt, 1951","The Socialist International's Frankfurt declaration names economic democracy, social security, and public ownership among its aims. Its economic section also envisages private activity, including farming and small business, and explains circumstances in which public ownership is appropriate. Read this as a document from a particular coalition and moment."],
      ["service","A right to use a service","The 1946 National Health Service Act for England and Wales made the minister responsible for establishing a comprehensive health service. Section 1 specifies services free of charge with exceptions stated in the Act. A rule about payment at the point of care answers a different question from the legal ownership of every supplier."],
      ["compare","Two routes to universal access","Compare a region that runs its clinics with one that purchases care from independent clinics under a common entitlement. Patients might face identical charges in both. Variation in staffing, closure decisions, and investment could still matter greatly. Identify the public guarantee that would survive if a provider failed."]
    ], [frankfurt,["National Health Service Act 1946, as enacted","Part I, section 1, duties and charges in England and Wales","https://www.legislation.gov.uk/ukpga/1946/81/pdfs/ukpga_19460081_en.pdf"]], ["democratic-socialism","mixed-economy"],
    "A region promises primary care for every resident and has enough money for either model.",
    "Employ clinicians in publicly owned clinics accountable to the region.", "Contract with independent clinics and give residents an enforceable right to the same care."),
  lesson("cooperative-commonwealth", "Thinker", "John Stuart Mill's elected manager",
    "Read a liberal political economist envisioning productive associations governed by their workers.",
    [
      ["text","Who appoints the manager?","In the later editions of his Principles, Mill sketches a future in which workers jointly hold capital and appoint managers they can remove. A reader encountering him first through arguments for liberty might overlook this discussion. His example invites a precise question about what freedom of association can enable."],
      ["delegation","Management remains a job","Suppose members elect the board but rarely vote on individual purchases. The manager still decides which supplier to use and who works on Tuesday. Democratic ownership can determine the source and limits of delegated authority while preserving considerable autonomy for managers. Ask how members find out about decisions before the next election."],
      ["comparison","A point of overlap with limits","Someone could defend this enterprise because workers deserve a governing voice. Someone else could defend the right of workers to establish it as one form among many. Their votes will coincide on allowing its formation. Ask them whether an investor-owned competitor should also be allowed, and the degree of agreement becomes clearer."]
    ], [mill], ["cooperative-votes","private-enterprise","factory"],
    "A city is making an unused workshop available at a fixed rent. Which rule should govern the lease?",
    "Invite any qualified group, including investor-owned and worker-owned firms.", "Reserve the lease for a business whose workers elect and can remove its governing board."),
  lesson("libertarian-title", "Ideology", "What makes a claim to property legitimate?",
    "Rothbard's defense of free exchange turns on the history of the title being exchanged.",
    [
      ["principle","Rights before the transaction","Rothbard derives his account of property from a claim about each person's authority over their own body and a further argument about acquiring external things. Voluntary exchange can carry valid titles forward. The chain matters: a willing buyer and seller today can still disagree with a third party about who was entitled to sell."],
      ["orchard","An orchard with two stories","Suppose one family has a deed to an orchard. Another shows that its grandparents planted and tended the trees before the land was taken. A principle protecting property leaves a demanding historical question about which right deserves protection. Evidence about cultivation, transfer, dispossession, and the claimants' relationship to past holders matters."],
      ["application","Choose a remedy under uncertainty","Make the evidence decisive and ask what remedy follows. Then make the evidence incomplete and ask who should bear the cost of a mistaken judgment. In each version separate a theory of rightful ownership from a practical procedure for finding out who owns what."]
    ], [["Murray N. Rothbard, For a New Liberty","Chapter 2, Property Rights, argument from self-ownership to acquisition","https://mises.org/online-book/new-liberty-libertarian-manifesto/chapter-2-property-and-exchange/property-rights"]], ["ownership-bundle","private-enterprise"],
    "Documents establish that an orchard was wrongfully transferred, then bought by a later buyer in good faith. Assume a public compensation fund is available. Which remedy should take priority?",
    "Restore the land to the dispossessed owners and compensate the good-faith buyer.", "Allow the current buyer to retain the land and compensate the dispossessed owners."),
  lesson("anarchist-federation", "Ideology", "How would a federation keep the water flowing?",
    "Kropotkin envisages overlapping voluntary associations coordinating activities across distance.",
    [
      ["proposal","Agreement across groups","Kropotkin's encyclopaedia essay describes local and regional associations joining by agreement to provide services. The scale of the activity can be large. Its distinctive feature is how the participating groups relate to one another. This gives a reader a more demanding test than equating anarchism with the absence of organization."],
      ["canal","Two villages, one canal","Suppose upstream and downstream villages agree to maintain a canal. A landslide requires expensive repairs. The upstream village could leave the federation and still draw water. The downstream village cannot replace that source. A formal right to withdraw has different practical values for the two parties."],
      ["problem","What promise lasts?","Compare prepaid maintenance, a reciprocal agreement covering another service, and mediation by neighboring users. Each creates a different reason to keep the promise. Spell out who has consented, what a newcomer inherits, what happens when negotiations fail, and how families outside the two associations are heard."]
    ], [["Pëtr Kropotkin, Anarchism","Encyclopaedia Britannica essay, opening description of associations and federations","https://www.theanarchistlibrary.org/library/petr-kropotkin-anarchism-from-the-encyclopaedia-britannica"]], ["irrigation","libertarian-title"],
    "Two villages depend on one canal. What should happen when a member village wants to leave their maintenance federation?",
    "Permit withdrawal after notice and settlement of obligations already incurred.", "Require continued contributions while the village receives water from the shared works."),
  lesson("mixed-economy", "Historical case", "Norway's public investor in private firms",
    "A sovereign wealth fund separates public ownership of savings from day-to-day management of companies.",
    [
      ["mandate","Follow the mandate","Norges Bank's 2023 annual report describes a chain of authority for the Government Pension Fund Global. Parliament establishes the legal framework, the Ministry of Finance sets the mandate, and Norges Bank manages the portfolio. The people represented by the government can hold financial interests in numerous firms through one institution."],
      ["map","Trace one investment","Imagine the fund buys a minority holding in a foreign manufacturer. The fund participates in investment returns. Its managers and other shareholders may have governance rights. People on the factory floor continue to face a separate system of workplace authority. To classify the arrangement, name the beneficiary, the portfolio manager, and the firm's decision makers."],
      ["interpret","What the case can settle","The case demonstrates that public saving and investment through markets can operate together. A judgment about whether they ought to do so needs a goal: sharing resource wealth across generations, giving citizens influence over corporate conduct, or insulating investment from electoral cycles. Those goals can point to different mandates."]
    ], [["Norges Bank Investment Management, Annual report 2023","Governance structure and note 1, General information","https://www.nbim.no/en/news-and-insights/reports/2023/annual-report-2023/web-report-annual-report-2023/"]], ["market-or-capitalism","social-democracy","ownership-bundle"],
    "A proposed public savings fund has a long horizon. Which investment mandate would you give its managers?",
    "Seek the best diversified return within published risk limits.", "Permit a specified sacrifice in expected return for publicly approved social objectives."),
  lesson("mises-railway", "Argument", "Mises and the railway that could take two routes",
    "Having enough materials for a project leaves open whether those materials should go somewhere else.",
    [
      ["routes","A tunnel or a detour","Suppose engineers agree on two feasible railway routes. One needs skilled tunneling labor and saves fuel on every trip. The other uses more track and can open a year earlier. A table of tonnes, hours, and travel times describes real differences. To rank the routes we also need to value what each input could do elsewhere."],
      ["calculation","What Mises asks of a price","Mises's railway illustration asks how a society without exchanges of productive assets will compare heterogeneous inputs. His argument allows money to circulate for consumer goods. The disputed question is where a calculation of opportunity cost for producer goods gets its information. A railway with public ownership embedded in an economy of input markets presents a different case from his economy-wide thought experiment."],
      ["challenge","Design a reply","Give a public planner an initial accounting price for steel. Specify who may revise it, what observations trigger a change, and who can submit an alternative use for the steel nobody has previously imagined. A defender of market bidding owes a related account of needs for which potential beneficiaries cannot afford to bid."]
    ], [["Ludwig von Mises, Socialism: An Economic and Sociological Analysis","Economic Calculation, railway illustration and comparison of inputs","https://mises.org/online-book/socialism-economic-and-sociological-analysis/chapter-1-nature-economic-activity/3-economic-calculation"]], ["prices","ownership-bundle","market-or-capitalism"],
    "A regional authority must choose between two technically feasible rail routes. Which method should set its initial estimate of scarce inputs' alternative value?",
    "Use prices from competing bids for scarce supplies, then publish adjustments for public benefits.", "Collect estimates of displaced uses directly from competing public projects, then publish the trade-offs."),
  lesson("nep-grain", "Historical case", "Why did Lenin defend a market for surplus grain?",
    "An April 1921 report gives a proponent's explanation for a change in Soviet policy.",
    [
      ["tax","What the proposed change meant on a farm","Lenin defended replacing the requisition of surplus produce with a tax in kind. A known grain obligation would leave a farmer greater scope to exchange additional output. That difference can matter before sowing, when a farmer decides how much land and labor to put into the next crop."],
      ["diagnosis","What Lenin called the economy","His April report distinguishes several economic forms coexisting in Soviet Russia, including small commodity production, state capitalism, and socialism. He argues that allowing some exchange under prevailing conditions could support recovery and a longer transition. This is direct evidence for his reasoning. Assessing the harvest or household living standards requires production and consumption records."],
      ["causal","What might explain a rebound?","Imagine a later harvest improves. Better weather, restoration of transport, a larger planted area, and stronger incentives could all contribute. Write down an observation that distinguishes two explanations. Then ask who bore the old compulsory deliveries and who still faced the new tax. A rise in aggregate output need not settle the justice of either burden."]
    ], [["V. I. Lenin, Report on the Tax in Kind","April 9, 1921, discussion of five economic forms and exchange of grain","https://www.marxists.org/archive/lenin/works/1921/apr/09.htm"],["V. I. Lenin, The Tax in Kind","April 1921, discussion of policy toward small producers and concessions","https://www.marxists.org/archive/lenin/works/1921/apr/21.htm"]], ["transition-paths","market-or-capitalism","deng-markets"],
    "In a hypothetical food shortage, farms can meet a basic levy in a normal year. Which rule should govern deliveries after a poor harvest?",
    "Keep a published schedule tied to actual yields and allow trade in the remainder.", "Negotiate deliveries district by district against documented local food needs."),
  lesson("deng-markets", "Historical case", "Deng Xiaoping's test for a socialist market economy",
    "Read a reformer's reasons for introducing markets and turn his promises into measurable claims.",
    [
      ["interview","China, 1985","Asked whether market reform conflicted with socialism, Deng argued that comprehensive planning had constrained productive development and that combining planning with markets could improve growth. He also linked continued public-sector predominance to avoiding economic polarization. One statement concerns productive performance, the other concerns distribution and the character of the system."],
      ["metrics","Make the criteria observable","Does predominance mean ownership of most assets, authority over credit, or control of investment in strategically important sectors? Growth in average income can coexist with an increase in inequality. Decide what change in the living standards of poorer households a defender of shared prosperity would count as success, and over what period."],
      ["method","Whose verdict would this be?","Compare Deng's criteria with those of a worker who calls an economy socialist only when employees govern their firms. They might agree that household incomes rose and still classify the same institutional change differently. An honest account reports the definition, the prediction, and the evidence for each on separate lines."]
    ], [["Deng Xiaoping, There Is No Fundamental Contradiction Between Socialism and a Market Economy","Interview with Henry Grunwald, October 23, 1985","https://www.marxists.org/reference/archive/deng-xiaoping/1985/20.htm"]], ["mixed-economy","nep-grain","democratic-socialism"],
    "To judge a hypothetical ten-year market reform, a legislature must choose the main success criterion before seeing the results.",
    "Track sustained improvements in poorer households' real living standards.", "Track the public's enforceable control over the allocation of productive capital."),
  lesson("transition-paths", "Argument", "What would make a reform transformative?",
    "Compare what Bernstein and Luxemburg expect reforms to accomplish over time.",
    [
      ["texts","A disagreement about cumulative change","Bernstein emphasizes electoral rights, political organization, and the municipal institutions through which working people can exercise power. Luxemburg argues that reforms operate inside a social order whose basic authority must itself be transformed. Her dispute with Bernstein concerns what reforms can produce and how political power changes hands."],
      ["hypothesis","An experiment with two endings","Imagine a ten-year expansion of employee board seats. One history ends with workers gaining control of investment. Another ends with advisory participation while owners retain decisive powers. Both histories could include improvements in pay and working conditions. Which institutional events would let you tell them apart before year ten?"],
      ["assignment","Write a testable transition story","Choose a starting institution, a desired end state, and two intermediate changes. For each step identify who must agree, who can block it, who bears adjustment costs, and what would count as failure. Then identify a reform you would keep for its immediate benefits even if your transition story proved wrong."]
    ], [bernstein,luxemburg], ["social-democracy","codetermination","changing-the-charter"],
    "A coalition can win worker board seats now. Its members share the immediate goal but differ on ultimate ownership. Which platform would you sign?",
    "Support the reform on its own merits and leave future ownership open.", "Support it as one stage of a published plan for transferring governing authority to workers.")
];

const work = [
  lesson("ownership-bundle", "Definition", "Who decides when a contract runs out of instructions?",
    "An unexpected use for a machine reveals an owner's residual control rights.",
    [
      ["press","The unlisted job","A print shop leases a press for books. A flood closes its ordinary business and a local group wants the press for emergency notices. The lease never anticipated this use. Whoever can give permission now holds a kind of authority distinct from who receives rent or operates the machine."],
      ["hart","Hart's account of ownership","Oliver Hart's incomplete-contracts approach calls attention to decisions left unspecified by an agreement. The party controlling the asset can have the final say within those gaps. That prospect can affect someone's willingness to invest in learning a machine or developing a product before a dispute ever occurs."],
      ["diagram","Divide the rights","Draw four boxes for using the press, collecting its income, approving an unexpected use, and selling it. Give the boxes to different people. If the press operator spends a year developing a new process, who could withhold permission to use it? Change one right and explain whose incentive changes."]
    ], [hart], ["capital-and-wages","residual-claims","employee-shares"],
    "A community rents an empty hall for a workshop. The lease permits ordinary work but says nothing about an unforeseen new use. Who should have the default right to authorize it?",
    "The building owner, who bears changes in the hall's long-run value.", "The workshop association, subject to repairing damage and paying the agreed rent."),
  lesson("cooperative-votes", "Institution", "One member, one vote. Who is a member?",
    "The Rochdale shop illustrates why identifying the electorate comes before counting the votes.",
    [
      ["rochdale","A shop run for its customers","The International Cooperative Alliance traces its history to the Rochdale Pioneers, who pooled resources to open a shop in England in 1844. Customers could participate as members and share in benefits related to their purchases. The constituency matters. Consumer ownership answers a different question from whether shop staff elect their manager."],
      ["boundary","The electorate at closing time","Imagine the shop has 500 customer-members and eight employees. Customers vote to extend opening hours. The benefits are spread across many shoppers, while several workers must change family arrangements every week. One vote per member is perfectly consistent with this imbalance if the workers have little say over their schedules."],
      ["experiment","Redraw the boundary","Give workers a separate vote over scheduling and leave pricing with the consumer board. Now ask what happens when later opening hours are the only way to keep prices down. Describe a procedure for resolving the impasse. Test it from the position of a worker who is also a shopper."]
    ], [["International Cooperative Alliance, The Rochdale Pioneers","1844 shop, customer membership and participation","https://www.ica.coop/en/rochdale-pioneers"],ica], ["cooperative-commonwealth","democratic-socialism","codetermination"],
    "A consumer-owned grocery is revising its charter. Who should authorize a permanent extension of opening hours?",
    "The consumer-member board after a public consultation with workers.", "The consumer-member board and an elected staff council acting jointly."),
  lesson("codetermination", "Institution", "Sharing a board without sharing all the votes",
    "Germany's board rules show why seats, tie-breaking powers, and workplace consultation need separate entries.",
    [
      ["board","The supervisory board","Section 7 of Germany's 1976 Codetermination Act specifies equal numbers of supervisory board seats on the shareholder and employee sides for enterprises within its scope. Section 29 lays out the chair's extra vote after a repeated tie. To know what equal representation does, follow the vote through a deadlock."],
      ["council","A different body in the same company","Germany's Works Constitution Act separately gives works councils participation rights on specified workplace matters, subject to conditions. Section 87 includes issues such as the distribution of working time. A worker might therefore have a channel for contesting a schedule that differs from the channel for contesting a long-term investment."],
      ["test","Consultation, delay, consent","Imagine three rules for closure: the board must hear workers, must wait three months after a worker objection, or must obtain worker approval. Each grants a voice. Only the last grants a veto. Compare what bargaining power a three-month delay would create if a buyer were waiting."]
    ], [codet,["German Codetermination Act, §29","Second vote by the chair after a repeated tie","https://www.gesetze-im-internet.de/mitbestg/__29.html"],["German Works Constitution Act","English translation, section 87, rights of co-determination","https://www.gesetze-im-internet.de/englisch_betrvg/englisch_betrvg.html"]], ["boardroom-evidence","exit-and-voice","changing-the-charter"],
    "A manufacturing company's charter gives labor and shareholder representatives equal board seats. After a second tied vote on an investment, which rule should apply?",
    "Give the presiding chair a casting vote so the board can decide.", "Keep the previous policy in force until a cross-group majority agrees."),
  lesson("boardroom-evidence", "Historical case", "Do worker directors change wages or investment?",
    "An incorporation-date cutoff in Germany gives researchers a comparison sharper than a national average.",
    [
      ["design","A date that changed the rule","Jäger, Schoefer, and Heining study a German reform that removed a one-third worker-representation requirement for certain stock corporations incorporated after August 1994. Slightly older corporations retained the mandate. Comparing nearby cohorts helps the authors address the possibility that firms voluntarily choosing representation were already different."],
      ["finding","Follow the measured outcomes","The study finds no detectable effect on wages or wage structure in this setting. Its estimates also run against the prediction that worker seats deter investment. These findings concern a particular one-third board rule, the firms affected, and measurable outcomes. The research cannot tell a worker how much it is worth to have a representative in the room."],
      ["replicate","A disciplined extension","Before applying the finding to equal representation, ask what a larger voting bloc could change. Before applying it to another jurisdiction, ask who bargains over pay there. Design a follow-up measuring one outcome a wage series misses, such as warning time before a closure. Identify an independent way to verify it."]
    ], [boardStudy], ["codetermination","cooperative-survival"],
    "A pilot of worker board seats produces little measurable wage change. The evaluation can fund one next step.",
    "Track investment and job retention across an economic downturn.", "Test workers' access to timely information and influence on contested decisions."),
  lesson("exit-and-voice", "Argument", "How much does the right to complain buy?",
    "Price the alternatives available to someone contesting a shift change.",
    [
      ["shift","The cost of a clean exit","A hotel moves a cleaner to an overnight shift. A second hotel across town offers the same hourly wage, but its shift starts before the first bus. Legal permission to quit and practical capacity to quit differ. Conversely, a nearby vacancy with a better schedule could give the cleaner leverage even if she never takes it."],
      ["voice","A complaint changes the sequence","Sections 84 and 85 of Germany's Works Constitution Act describe employee complaints and the role of a works council in handling them. As an institutional comparison, imagine a worker obtains reasons for a scheduling decision and a representative can bring the complaint back to management. What remedy can the process actually deliver?"],
      ["cost","Who pays for disagreement?","An appeal may take time, expose the complainant to an uncomfortable relationship, or leave the schedule in force. An exit right may cost training, seniority, or childcare. Calculate the costs under both rules for three workers with different household arrangements. Use their answers to qualify a general claim about voluntary employment."]
    ], [["German Works Constitution Act","English translation, sections 84–85 on individual complaints and the works council","https://www.gesetze-im-internet.de/englisch_betrvg/englisch_betrvg.html"],friedman], ["private-enterprise","codetermination"],
    "A city can support workers caught by sudden shift changes. Which protection deserves priority?",
    "Pay for transport, retraining, and a transition allowance when someone changes jobs.", "Fund independent workplace representation and timely appeals against schedule changes."),
  lesson("residual-claims", "Definition", "Who gets what is left after the bills are paid?",
    "A surplus can reward capital, work, patronage, reserves, or a public purpose.",
    [
      ["numbers","An illustrative year-end account","A cooperative has 120,000 in sales and has paid 100,000 in ordinary expenses including wages. A lender is due 5,000 interest, leaving 15,000 before any reserve or distribution in this simplified example. Voting power alone cannot tell a member how that remainder will be allocated."],
      ["practice","The surplus rule","The International Cooperative Alliance describes several uses for a cooperative surplus, including common reserves, benefits tied to members' transactions with the cooperative, and activities approved by members. Dividing equally, dividing by hours worked, and dividing by purchases each recognize a different contribution."],
      ["time","Who is absent from the meeting?","A current member approaching retirement may prefer a distribution. A future member would benefit from replacing the oven. An indivisible reserve could protect long-term capacity while limiting what current members can do with the money. Compare the moral claims of the two groups and ask who represented future members when the rule was adopted."]
    ], [ica], ["cooperative-votes","investor-versus-worker","changing-the-charter"],
    "A worker cooperative's equipment is serviceable, and a future replacement is likely. Members can allocate this year's discretionary surplus in either way.",
    "Distribute it in proportion to hours worked, leaving later members to finance replacement.", "Put it in a common reserve that departing members cannot withdraw."),
  lesson("investor-versus-worker", "Scenario", "Who should control a machine neither side can build alone?",
    "Match control rights to the investments made by a lender, a designer, and skilled operators.",
    [
      ["investments","Three kinds of exposure","A designer develops a cutting pattern that works on only one press. A fund pays for the press. A team of operators spends months learning to run it. If the venture fails, the fund loses money, the designer loses a specialist market, and the operators may have skills of little value elsewhere."],
      ["bargain","The late renegotiation","Suppose the fund can sell the press as soon as the team completes training. Or suppose the team can block all changes in use once the fund has paid. Either arrangement can shift bargaining power after an investment is sunk. Hart's analysis of incomplete contracts helps explain why the initial allocation of control can change how much each side invests."],
      ["proposal","Value the option to change course","Draft terms that give the fund a financial return and the operators authority over production. Now imagine demand for the original product disappears. Who can authorize a sale, who can propose a new product, and what timetable disciplines a refusal? The hardest case for the charter often arrives when everyone agrees the old plan failed."]
    ], [hart], ["ownership-bundle","residual-claims","factory"],
    "A foundation finances a specialized press and workers supply the training. If the original product fails, who can redirect the press?",
    "Give worker-members first choice of a new use within a fixed trial period.", "Give the capital provider authority to repurpose it, with severance and training guarantees."),
  lesson("employee-shares", "Institution", "Owning employer stock and governing the workplace",
    "A US employee stock ownership plan puts a particular financial asset inside a retirement plan.",
    [
      ["asset","Ask where the shares sit","The US Internal Revenue Service describes an ESOP as a defined-contribution retirement plan designed to invest primarily in qualifying employer securities. That definition identifies an asset and a retirement arrangement. To find out who elects directors or controls a shift schedule, ask separately about the plan and the company's governing documents."],
      ["risk","A double exposure","In a simplified example, two workers earn the same wage and have retirement accounts of the same size. One account is broadly diversified and the other holds chiefly employer stock. A firm-specific downturn could place the second worker's pay and accumulated savings at risk together. The value of gaining a claim to profits depends partly on what asset and income stream it replaces."],
      ["questions","Interview the prospective beneficiary","Would the worker prefer a larger financial share or an enforceable vote on working conditions? Can the worker acquire either without tying retirement wealth to a single firm? Keep financial participation, diversification, and representation on three separate lines when comparing an ESOP with a worker cooperative."]
    ], [["US Internal Revenue Service, Employee stock ownership plans","Definition of an ESOP and its primary investment in qualifying employer securities","https://www.irs.gov/retirement-plans/employee-stock-ownership-plans-esops"]], ["ownership-bundle","cooperative-votes"],
    "A pilot aimed at widening worker participation can add one benefit to an existing diversified pension. Which should it add?",
    "An employer-funded ownership stake that shares in possible gains and losses.", "Worker-elected board seats with a continued diversified pension and no added employer shares."),
  lesson("cooperative-survival", "Proposition", "What does it cost to stabilize jobs?",
    "Italian firms during a downturn make employment, wages, and financial resilience visible side by side.",
    [
      ["rival","One shock, several margins","A drop in orders can reduce headcount, individual hours, annual earnings, reserves, or investment. If a study counts only jobs lost, it can miss a large part of what happens to workers. If it counts only wages of people still employed, it can miss everyone who left."],
      ["evidence","Italian accounts, 2011–18","Cristini, Grasseni, and Signori compare Italian worker cooperatives and conventional firms in an observational study. Under negative demand shocks, the cooperatives in their analysis contained employment losses and allowed greater downward wage adjustment. Profitability and the equity ratio also fell more relative to the comparison firms. Sector differences mattered."],
      ["limit","What can be inferred?","The comparison is evidence about a particular set of firms, a period, and several measures. Firm selection, industry mix, and the financial position entering a recession could affect comparisons elsewhere. To evaluate the welfare trade-off, follow the same workers through unemployment and re-employment and ask whether pay cuts threatened basic expenses."]
    ], [italy], ["boardroom-evidence","fagor-closure","residual-claims"],
    "An order shortfall will last a year. Assume members can keep the firm solvent under either plan. Which would you write into the cooperative's emergency policy?",
    "Maintain employment and agree a temporary reduction in pay above a protected floor.", "Preserve ordinary wages for retained posts and fund transition payments for those leaving."),
  lesson("fagor-closure", "Historical case", "Fagor closed. What did its federation preserve?",
    "Mondragon's account of an appliance firm's failure distinguishes saving a business from supporting its members.",
    [
      ["event","A failure in the federation","Mondragon's 2013 annual report acknowledges the closure of Fagor Electrodomésticos. It describes roughly 2,000 worker-members as affected and reports temporary placements for more than 1,000 in other cooperatives. The report presents these transfers as evidence of solidarity. That is a claim by an institution describing its own response."],
      ["compare","Choose the unit before scoring the outcome","Did the manufacturer remain viable? Did members find work elsewhere? What happened to pay, commuting time, seniority, and people outside membership? Those questions have different denominators. Temporary relocation and durable employment are different outcomes. The report gives a starting point for some questions and leaves others for further investigation."],
      ["debate","Specify the critic's claim","A critic could cite the closure as evidence that democratic enterprises remain exposed to product-market losses. A defender could accept that and point to the federation's ability to absorb some displaced members. Both claims can hold. The disagreement becomes sharper if the critic predicts greater total income loss than at a comparable conventional firm. Assessing that requires comparable workers over the same period."]
    ], [["Mondragon Corporation, Annual report 2013","Looking Ahead, account of Fagor Electrodomésticos and temporary relocation","https://www.mondragon-corporation.com/wp-content/themes/mondragon/docs/eng/annual-report-2013.pdf"]], ["cooperative-survival","cooperative-commonwealth","surplus"],
    "A federation has enough reserves for one response to the failure of a member business. Which obligation should its charter prioritize?",
    "Use the reserves for a time-limited attempt to restore the failing business.", "Fund paid transitions and placements across the federation for the affected workers."),
  lesson("platform-coops", "Historical case", "Who gets a vote on the dispatch algorithm?",
    "A New York driver cooperative supplies a real membership rule and an open question about everyday power.",
    [
      ["example","Read the driver's FAQ","The Drivers Cooperative describes itself as owned and operated by member drivers, each with one voting share. That statement establishes its account of membership. It leaves empirical questions about participation rates, how software changes are proposed, and what a driver can do about a particular assignment."],
      ["rule","Two fair-looking queues","Consider two hypothetical dispatch rules. One gives a trip to the nearest vehicle, reducing pickup time. Another gives priority to the driver who has waited longest, distributing unpaid waiting more evenly. An airport trip followed by an empty return may alter which queue seems fair. The right to elect a board matters partly through its access to such information."],
      ["audit","Design an audit members can use","List the data needed to compare the rules, including passenger waits, cancellations, paid miles, and unpaid return trips. Decide who can inspect a decision without exposing a passenger's sensitive travel history. State what would justify a change and which representatives could approve it."]
    ], [["The Drivers Cooperative, Driver FAQs","Member ownership and one voting share per member","https://drivers.coop/dfaq"]], ["cooperative-votes","ownership-bundle","residual-claims"],
    "Member drivers agree to keep fares fixed and can choose one dispatch priority. Which default should they try first?",
    "Assign the nearest available vehicle to shorten passenger waits.", "Give priority within a reasonable pickup radius to the driver waiting longest."),
  lesson("changing-the-charter", "Scenario", "Draft a charter that survives its first hard case",
    "Finish by assigning decision rights before a crisis, a windfall, and an offer to sell.",
    [
      ["charter","Write six clauses for one workshop","Choose the membership rule, how managers are selected, who receives surplus, who can borrow against equipment, how losses are shared, and how the charter itself can be amended. Check each clause against one concern raised in the course. Indicate which decisions require notice or an appeal and who pays for participation time."],
      ["stress","The sale offer","An investor offers a price high enough to pay retiring members well. Newer workers would lose control of their workplace. A common reserve built by former members accounts for much of the sale value. Assume remaining independent is financially viable. Examine what each clause allows, including the power to change the rule just before the sale."],
      ["assessment","Defend an answer that a dissenter can recognize","Submit the original charter, the proposed sale vote, and a short dissent from the group least satisfied with the outcome. Identify one likely consequence the majority willingly accepts, one disputed prediction, and one missing fact. Return to your first answer about the factory and describe any change in your reasoning."]
    ], [ica,hart], ["factory","residual-claims","fagor-closure","transition-paths"],
    "A solvent cooperative can sell to an investor. Current members would receive a windfall partly created by earlier generations. Which constitutional rule should apply?",
    "Permit the sale after two supermajority votes separated by a review period.", "Permit a sale but transfer accumulated common reserves to another member-governed enterprise.")
];

export default [
  {id:"systems-and-meanings",title:"What makes an economy capitalist or socialist?",summary:"Classify one enterprise in several ways. Read competing traditions in their own words, test them against a cooperative and a public investment fund, then defend a theory of political change.",lessons:systems},
  {id:"governing-work",title:"Who governs the workplace?",summary:"Trace authority from a machine lease to the boardroom. Compare worker ownership, representation, risk, and failure, then write and defend a workplace charter.",lessons:work}
];

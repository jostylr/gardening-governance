// Sources accompany the specific lesson. The decisions on the cards are editorial scenarios.
const hayek = ["F. A. Hayek · The Use of Knowledge in Society", "1945 · sections II–V, especially the account of local knowledge and the tin example", "https://www.econlib.org/library/Essays/hykKnw.html"];
const mises = ["Ludwig von Mises · Economic Calculation in the Socialist Commonwealth", "1920 · section 2, The Nature of Economic Calculation", "https://mises.org/online-book/economic-calculation-socialist-commonwealth/2-nature-economic-calculation"];
const lange = ["Oskar Lange · On the Economic Theory of Socialism, Part One", "1936 · sections II–III, especially trial and error and the rules for managers", "https://competitionandappropriation.econ.ucla.edu/wp-content/uploads/sites/95/2018/06/LangeEcTheorySocI.pdf"];
const ostrom = ["Elinor Ostrom · Beyond Markets and States", "2009 Nobel lecture · classification of goods, irrigation in Nepal, and design principles for resource institutions", "https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf"];
const coase = ["Ronald Coase · The Institutional Structure of Production", "1991 Nobel lecture · discussions of planning within the firm and positive transaction costs", "https://www.nobelprize.org/prizes/economic-sciences/1991/coase/lecture/"];

const knowledge = {
  id: "knowledge-and-coordination",
  title: "Prices, knowledge, and planning",
  summary: "Follow a scarce input from the workshop to the planning board. Learn to distinguish knowledge, calculation, bargaining power, and allocation, then design an admissions rule people can actually use.",
  lessons: [
    {
      id: "dispersed-knowledge", kind: "Proposition", title: "Who knows about the idle machine?",
      summary: "The person who notices an opportunity, the person allowed to act, and the person who bears the cost may be three different people.",
      blocks: [
        ["machine","An opportunity that expires","Imagine a train depot that has lost a bearing. A machinist across town knows that a compatible lathe stands idle until noon. A national survey of machine capacity could be perfectly accurate at the beginning of the month and still miss this opening. The relevant knowledge includes a person's availability, an unusual fit, and a deadline."],
        ["claim","Hayek's institutional question","Hayek argues that people acquire knowledge in the course of doing particular jobs. His tin example asks how a price change can induce adjustments among people who never learn the original cause. The machine example adds a complementary question. Which rule lets someone act when the important detail is difficult to describe, or too fleeting to report?"],
        ["exercise","Trace the message","Draw two routes from the machinist to a repaired train. In one, the depot offers a price and a local contractor takes the job. In the other, a repair dispatcher has an updated roster and authority to send the work. Mark the first point at which each could fail. An account of the failure gives you a comparative claim you can investigate."]
      ],
      sources: [hayek], links: ["prices","why-firms-plan"],
      card: {prompt:"A depot has one morning to arrange an unusual repair. Which authority should its mechanic have?",a:"Buy the repair directly within a fixed emergency budget and report it afterward.",b:"Send it to a regional dispatcher who can see competing repair requests and authorize a priority slot."}
    },
    {
      id: "economic-calculation", kind: "Argument", title: "What does it cost to use the steel here?",
      summary: "Mises asks how planners could compare alternatives when they control all the means of production.",
      blocks: [
        ["routes","Calculate the point where the choice changes","A public workshop can make a pump casing with either two sheets of steel and six hours of labor, or three sheets and two hours. Suppose the workshop values an hour at 20 units and each sheet at 60. The methods cost 240 and 220 units respectively. If a sheet rises to 100, their costs become 320 and 340. At 80 per sheet they tie. The engineers supplied the recipes. Whose competing uses of steel and labor should determine the valuations?"],
        ["mises","The scope of the challenge","Mises argues that trade in producer goods generates monetary prices that make such comparison possible across heterogeneous projects. His challenge addresses comprehensive common ownership of the means of production. He acknowledges that a public enterprise surrounded by exchange markets can draw on prices formed elsewhere. An observation about one such enterprise answers a narrower question."],
        ["criterion","Write a criterion for a reply","A reply could supply another common measure, describe a procedure that learns relative costs, or defend judging some costs outside a common scale. Each route incurs a different burden. For example, if a board sets steel's value by an engineering model, whose competing projects enter that model, and how does a newly discovered use get an audience?"]
      ],
      sources:[mises],links:["mises-railway","accounting-prices","shadow-prices","capitalism"],
      card:{prompt:"A public workshop must price steel for its next pump order. Which starting point is more defensible?",a:"Use bids in outside steel markets, adjusting for delivery and local scarcity.",b:"Estimate the value of the best projects the shared steel stock would otherwise supply."}
    },
    {
      id:"accounting-prices",kind:"Ideology",title:"Could a planning board learn prices by making mistakes?",
      summary:"Lange's market socialism assigns different decisions to households, managers, and a central board.",
      blocks:[
        ["trial","An accounting price with consequences","Suppose the board sets a charge per tonne of steel. Each plant takes that charge as given when choosing its inputs. If plants collectively request more steel than exists, the board raises the charge in the next round. A plant may then switch to another material. A charge that initially embodied little information can change in response to observed shortages."],
        ["distribution","Who chooses what?","In Lange's model consumers exercise choice, managers follow rules for costs and output, and the central board adjusts accounting prices. Read his argument as a proposed institutional division of labor. Both Lange and Mises give relative valuations a central role in choosing among production plans. Their disagreement concerns which institutions can generate meaningful valuations. That overlap is an editorial comparison of their texts."],
        ["test","Disturb the example","Let the steel shortage persist because a manager repeatedly submits inflated requests. Now let it persist because a new product really is valuable. Both causes can produce a queue. Specify information the board could use to distinguish them, and an error that might also trouble a private buyer. The difficulty of the test depends on how often conditions change."]
      ],
      sources:[lange,mises],links:["economic-calculation","prices"],
      card:{prompt:"Two publicly owned plants want the same steel. Which arrangement would you try for the next quarter?",a:"Have the board adjust a common accounting charge after observing shortages and excess stocks.",b:"Give each plant a budget and let them submit binding bids for the available consignments."}
    },
    {
      id:"shadow-prices",kind:"Definition",title:"What is an extra hour of machine time worth?",
      summary:"A shadow price measures the change in an objective when a constraint is relaxed at the margin.",
      blocks:[
        ["calculation","A small production plan","A workshop earns one point for each stool completed for a school. Each stool needs one machine-hour and one assembly-hour. There are ten machine-hours and twelve assembly-hours. With these assumptions the maximum is ten stools. One extra machine-hour makes an eleventh stool possible. An extra assembly-hour, on its own, adds no stool."],
        ["limit","What the number depends on","In this example one additional machine-hour is worth one point. Once the bottleneck shifts, that valuation can change. Change the objective to making tables as well as stools, add a maintenance requirement, or require a rest period, and the old figure may cease to apply. Koopmans's lecture develops the relationship between efficient production and valuations supporting a production plan."],
        ["assignment","Give the model a constituency","Draft a three-line memo identifying who chose the points, who can challenge a missing constraint, and who gets the benefit of any extra output. A price inferred from a model can help a manager make a decision while leaving open the political question of who sets the objective."]
      ],
      sources:[["Tjalling C. Koopmans · Concepts of Optimality and Their Uses","1975 Nobel lecture · linear production models and valuation","https://www.nobelprize.org/uploads/2018/06/koopmans-lecture.pdf"]],
      links:["economic-calculation","accounting-prices","factory"],
      card:{prompt:"A workshop can schedule one extra machine-hour. Which rule should govern the pilot?",a:"Send it to the task with the highest current shadow price in the approved production plan.",b:"Reserve it for a worker-proposed trial of a product missing from the current plan."}
    },
    {
      id:"why-firms-plan",kind:"Thinker",title:"Ronald Coase and the boundary of a firm",
      summary:"A market economy contains firms that coordinate many tasks by internal direction. What explains where a firm's authority ends?",
      blocks:[
        ["loading","A delivery that changes at noon","A bakery can contract separately for every delivery or employ a driver whose route changes during the day. Both arrangements require information about customers. Separate contracting may involve repeated search, negotiation, and delays. An internal dispatcher can redirect a driver quickly and can also send the wrong driver because a report is stale."],
        ["boundary","Coase's comparison","Coase asks what it costs to coordinate a transaction through exchange and what it costs to organize the same task inside a firm. A firm can grow where organizing the next transaction internally is cheaper, until another arrangement does better. His analysis gives planning an ordinary place within a market economy. The size of the relevant organization becomes a question for investigation."],
        ["authority","Who exercises the authority?","Now make the bakery worker-owned. Members elect the dispatcher and retain the delivery team. Which coordination costs changed? Which rights changed? Internal direction, outside exchange, and the selection of managers are three institutional choices. A reader could favor worker election and extensive contracting, or worker election and integration."]
      ],
      sources:[coase,["Ronald Coase · The Nature of the Firm","1937 · sections II–III, costs of using the price mechanism and limits to expansion","https://doi.org/10.1111/j.1468-0335.1937.tb00002.x"]],links:["factory","dispersed-knowledge"],
      card:{prompt:"A worker-owned bakery changes delivery routes several times a day. How should it organize the work?",a:"Elect a dispatcher and hire a standing delivery team the dispatcher can redirect.",b:"Have members contract with independent couriers who bid for routes and can refuse changes."}
    },
    {
      id:"market-power",kind:"Proposition",title:"How long can each side wait?",
      summary:"A wage bargain depends on the alternatives available to workers and employers while they negotiate.",
      blocks:[
        ["smith","Smith on the wage bargain","In the wages chapter of The Wealth of Nations, Smith examines why masters and workers negotiate from different positions. He points to the relative ease of organizing a small group of employers and to the ability of people with reserves to hold out longer. His discussion of the law concerns his own time. Treat its economic logic and its historical setting as separately examinable."],
        ["town","A town with two mills","Imagine two mills advertising the same job. One runs the only shift compatible with the last evening bus. Counting employers yields two. Counting workable alternatives for a parent on that bus may yield one. A credible study of bargaining power needs evidence about movement between jobs, transport, schedules, savings, and employers' responses when workers leave."],
        ["test","Find a change that tests the mechanism","The town starts a late bus. Write down a prediction about applications to the second mill and one about wages at the first. A wage increase could reflect a better outside option. It could also coincide with rising demand for mill output. Identify a comparison workforce exposed to the demand shock but unaffected by the bus change."]
      ],
      sources:[["Adam Smith · An Inquiry into the Nature and Causes of the Wealth of Nations","1776 · Book I, chapter VIII, Of the Wages of Labour","https://eclass.uoa.gr/modules/document/file.php/ECON246/Adam_Smith_WoN_Select_Passages.pdf"]],
      links:["why-firms-plan","capitalism"],
      card:{prompt:"Two mills dominate local hiring. A town has funds for one intervention this year. Which would you prioritize?",a:"Fund evening transport to employers beyond the mills, expanding workers' alternatives.",b:"Fund worker bargaining support so employees can negotiate stronger terms where they already work."}
    },
    {
      id:"rationing-shortages",kind:"Historical case",title:"Who gained security under San Francisco's rent expansion?",
      summary:"A policy can help incumbent tenants stay while changing how many rental homes are available to newcomers.",
      blocks:[
        ["design","A change in coverage","Diamond, McQuade, and Qian study San Francisco's 1994 rent-control expansion, comparing tenants and properties affected by coverage rules with a comparison group. Tracking people as well as buildings lets them ask two different questions. Did an existing tenant remain? Did the owner continue supplying the unit to the rental market?"],
        ["evidence","Two denominators","They estimate lower mobility among covered tenants and less displacement from the city. They also estimate that affected landlords reduced rental supply by about 15 percent, including through conversions and redevelopment. That percentage describes the response of affected landlords. It does not describe a 15 percent decline in every rental unit in the city."],
        ["transfer","Design the follow-up","Suppose another city proposes a similar cap alongside a new social housing program. Count protected households still housed, new applicants who receive a home, homes converted out of rental use, and public construction. Choose a period long enough for owners to respond. Whether the package improved housing security depends in part on whose security receives weight."]
      ],
      sources:[["Rebecca Diamond, Tim McQuade & Franklin Qian · The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality","2019 · abstract, research design, and landlord responses","https://web.stanford.edu/~diamondr/DMQ.pdf"]],
      links:["prices","market-power","public-goods"],
      card:{prompt:"A housing fund can support one five-year pilot. Which group should receive priority?",a:"Fund five-year agreements with landlords that cap rent increases for current tenants at high risk of displacement.",b:"Fund portable housing assistance for low-income applicants, including people trying to enter the city."}
    },
    {
      id:"prediction-markets",kind:"Evidence dispute",title:"Can a small market forecast a project's delay?",
      summary:"An experiment can test how forecasting prices behave when traders have different information and incentives.",
      blocks:[
        ["contract","An observable event","A cooperative's engineers privately disagree on whether a project will open by July. In a forecasting exercise they trade claims paying one point if it opens on time. A price of 0.7 is a candidate forecast to evaluate over many comparable projects. Record the definition of opening day and the rule for disputed outcomes before the first trade."],
        ["evidence","Change the incentives","Hanson, Oprea, and Porter gave some laboratory participants incentives to move prices in a preferred direction. Outside observers still extracted information in their setting. In a later experiment, Deck, Lin, and Porter found that well-funded participants motivated to mislead could impair price-based forecasts. Information still survived in unfilled bids and offers. Compare the traders' resources, the rewards for misleading, and what forecasters can see before generalizing to a workplace."],
        ["practice","Audit a pilot","Record each forecast in advance, alongside a simple benchmark such as the fraction of similar projects that opened on schedule. Track errors over many projects. Ask whether the people who know about delays can participate safely, who sets the deadlines, and whether the forecast will itself change management's behavior."]
      ],
      sources:[["Robin Hanson, Ryan Oprea & David Porter · Information Aggregation and Manipulation in an Experimental Market","2006 · experimental treatments and results","https://ryanoprea.com/papers/information-aggregation-and-manipulation.pdf"],["Cary Deck, Shengle Lin & David Porter · Affecting Policy by Manipulating Prediction Markets","2011 working paper, published 2013 · abstract and experimental treatments","https://cz.cerge-ei.cz/pdf/events/papers/120206_t.pdf"]],
      links:["dispersed-knowledge","designing-allocation"],
      card:{prompt:"A cooperative wants candid forecasts of project delays. Which trial would you run first?",a:"Run a small internal forecast market with equal starting budgets and an independently verified outcome.",b:"Collect confidential probability estimates with reasons, and publish the group's forecast and past accuracy."}
    },
    {
      id:"designing-allocation",kind:"Institution",title:"How should a city assign school places?",
      summary:"A matching procedure can combine family rankings with explicit public priorities when places carry no admissions price.",
      blocks:[
        ["matching","A rule families can use","Two schools have more applicants than seats. A city asks families to rank schools and gives each school a priority order. In student-proposing deferred acceptance, a student applies to the highest remaining choice. Each school temporarily holds its highest-priority applicants up to capacity. Rejected students apply again and a held place may change hands before the process finishes."],
        ["choices","Identify the policy inside the procedure","Roth describes how different assignment rules affect incentives to list a safe choice first. Deferred acceptance still requires a decision about sibling priority, distance, capacity, and tied applicants. A clean algorithm can administer priorities that residents reasonably dispute. Ask the official who chose the priorities before asking the software developer to change the matching procedure."],
        ["capstone","Run a miniature assignment","Give three families different rankings of two schools, each with one seat. Add a guaranteed fallback school. Run the rounds on paper with distance priority, then with a common lottery order. Explain who changed seats, who gained from reporting their first choice honestly, and which objective each priority rule serves. Return to the factory scenario and identify one scarce benefit that could be allocated this way."]
      ],
      sources:[["Alvin E. Roth · The Theory and Practice of Market Design","2012 Nobel lecture · school choice and deferred acceptance","https://www.nobelprize.org/uploads/2018/06/roth-lecture.pdf"]],
      links:["economic-calculation","dispersed-knowledge","factory"],
      card:{prompt:"Families may rank all schools. When two equally eligible families seek the last seat, which priority should the city use?",a:"Give priority to the family with the shortest trip, making neighborhood access more predictable.",b:"Use a common public lottery, giving families across neighborhoods an equal chance at the seat."}
    }
  ]
};

const commons = {
  id:"governing-the-commons",
  title:"Governing the commons",
  summary:"Start at a shared pasture, follow water through a canal, and compare rules for fisheries and emissions. Finish by dividing responsibility across a watershed and defending the distribution of costs.",
  lessons:[
    {
      id:"common-pool-resources",kind:"Definition",title:"Who may take from the shared pasture?",
      summary:"A common-pool resource combines costly exclusion with withdrawals that leave less for someone else.",
      blocks:[
        ["pasture","One more animal","Picture a pasture where each herder keeps the benefit of an additional animal and the grazing pressure falls on everyone. Hardin's famous example assumes access is open. Keep the same pasture but give a village association authority to identify members, limit grazing days, and hear appeals. The grass grows at the same rate. The strategic situation has changed."],
        ["rights","Resource and rights","Ostrom distinguishes properties of a resource from institutions governing access to it. A fish stock can be costly to fence and each fish caught becomes unavailable to other fishers. A stock with those characteristics might be harvested under family rights, an open fishery, public licenses, or rules made by an association. Find out which rules apply before diagnosing why the harvest is high."],
        ["exercise","Predict when the two accounts travel","Hold membership fixed and double the price of wool. What changes for a herder in the open pasture? What changes for a member who expects neighbors to enforce a seasonal limit? The two accounts can agree on the pressure created by private gains and shared costs while making different predictions about users' ability to respond."]
      ],
      sources:[["Garrett Hardin · The Tragedy of the Commons","1968 · pasture thought experiment, pp. 1244–45","https://doi.org/10.1126/science.162.3859.1243"],ostrom],links:["ostrom","rules-in-use","irrigation"],
      card:{prompt:"A seasonal pasture is overcrowded. Which rule would you try for the coming season?",a:"Give existing herders a collective allowance and authority to divide and monitor grazing days.",b:"Have the district allocate limited, individually registered grazing permits open to new applicants."}
    },
    {
      id:"public-goods",kind:"Definition",title:"Who pays for the flood warning?",
      summary:"A warning can reach an additional listener at little cost. Producing a reliable warning still requires labor and equipment.",
      blocks:[
        ["good","A message and a boat","A river gauge reports a rising flood. Once the warning goes out, one more resident hearing it need not diminish anyone else's warning. The rescue boat has a different property. A seat occupied on this trip cannot also carry another passenger. A single flood service therefore includes goods with quite different allocation problems."],
        ["valuation","How much warning to provide","Samuelson models goods whose consumption can be shared. If a marginal improvement benefits several people simultaneously, its social benefit includes each person's additional benefit. With private information, people asked to fund the improvement may understate what it is worth in hope that someone else will pay. That observation still leaves open who should finance the gauge, operate it, and evaluate its forecasts."],
        ["audit","A disagreement hidden in the budget","Two villages agree a warning system is worth building. Upstream residents want contributions per household. Downstream residents favor contributions scaled by ability to pay. Both positions acknowledge common benefits. Their dispute concerns how to divide the bill. Write one budget rule and one test of service quality that both groups might accept."]
      ],
      sources:[["Paul A. Samuelson · The Pure Theory of Public Expenditure","1954 · sections I–III, pp. 387–89","https://courses.cit.cornell.edu/econ335/out/samuelson_pure.pdf"]],links:["common-pool-resources","polycentric-governance"],
      card:{prompt:"All villages want the same flood-warning network. Which default contribution rule would you propose?",a:"Charge each village according to the estimated flood losses the warning service can help it avoid.",b:"Charge according to local tax capacity so poorer villages can share the same coverage."}
    },
    {
      id:"rules-in-use",kind:"Institution",title:"Which rules actually govern the canal?",
      summary:"A statute, a schedule on the gate, and the rule farmers expect one another to enforce may describe three different arrangements.",
      blocks:[
        ["gate","A Wednesday water turn","The official schedule gives a downstream farmer access on Wednesday. On Tuesday the gate breaks. Upstream users open it for the next available household while the downstream farmer helps repair it. Was that a violation or a recognized exception? A researcher needs to ask who can recognize the exception and how the farmer recovers the missed turn."],
        ["fieldwork","Reading a rule in the field","Ostrom's work directs attention to the shared understandings people can act on, including how they expect others to respond. Compare the written rule, accounts from users at each end of the canal, a dated water log, and what happens after a contested decision. When accounts diverge, keep the disagreement in the record. A rule may work differently for tenants and landowners."],
        ["measurement","What counts as working?","Record the share of promised turns actually delivered, the hours spent maintaining the gates, and how quickly disputes are settled. Good average water delivery could conceal dry days concentrated among the least influential users. Connect the measure to the specific institutional promise you want to test."]
      ],
      sources:[ostrom],links:["irrigation","monitoring-sanctions","ostrom"],
      card:{prompt:"A gate breakdown costs a downstream household its water turn. Who should decide the remedy first?",a:"A local panel of upstream and downstream users, applying its knowledge of repairs and past agreements.",b:"A district officer applying a published compensation schedule and issuing a decision the household can appeal."}
    },
    {
      id:"monitoring-sanctions",kind:"Proposition",title:"What makes a rule worth enforcing?",
      summary:"Monitoring costs time, punishment can be misused, and users may depend on the neighbors they must hold accountable.",
      blocks:[
        ["orchard","The orchard watch","A cooperative restricts water use at night. Members suspect one plot has taken an extra turn. A large immediate fine saves investigation time if the accusation is correct, but a faulty meter or a misunderstanding could turn a neighbor into a lasting adversary. A warning and a meter check have different costs, including the cost of letting a repeated violation go unchecked."],
        ["experiment","Net returns after punishment","Ostrom, Walker, and Gardner varied communication and sanctioning opportunities in common-pool experiments. These treatments let researchers compare resource use and the costs participants incurred punishing one another. Ostrom's lecture reports conditions in which sanctioning improved gross performance while its costs reduced net returns. The rule for adopting sanctions and the ability to communicate can affect the result."],
        ["exercise","Design the appeals route","Specify who can inspect the meter, who hears a first appeal, what happens to repeat violations, and how an inspector can be removed. Budget the hours involved. Record compliance alongside administrative costs and mistakes corrected. A perfectly enforced bad measurement can be worse for members than an imperfect but contestable one."]
      ],
      sources:[["Elinor Ostrom, James Walker & Roy Gardner · Covenants with and without a Sword","1992 · experimental treatments comparing communication and sanctioning","https://www.cambridge.org/core/journals/american-political-science-review/article/abs/covenants-with-and-without-a-sword-selfgovernance-is-possible/2191864CCB589D4B3528090CB596C254"],ostrom],links:["rules-in-use","common-pool-resources"],
      card:{prompt:"A water association has a fixed monitoring budget. Which design would you pilot?",a:"Pay users on a rotating schedule to inspect meters, with an independent appeal for disputed readings.",b:"Hire an outside inspector, publish aggregate findings, and let an elected user panel decide remedies."}
    },
    {
      id:"coasean-bargaining",kind:"Argument",title:"When can neighbors bargain over a nuisance?",
      summary:"Who holds an entitlement changes who must obtain consent and who can afford to wait.",
      blocks:[
        ["oven","The early bakery","A bakery fires its oven before dawn beside a bedroom window. Quieter machinery costs 600 units. In this thought experiment the resident values an uninterrupted year's sleep at 900. With a secure right to quiet, the baker can install the machinery or seek permission. With a right to operate the oven, the resident could offer to cover the installation. Under either starting rule, a mutually beneficial change is imaginable."],
        ["costs","Add the people back","Now place ninety apartments around the oven. Locating occupants, agreeing on contributions, verifying noise, and deciding who speaks for a tenant all take resources. Coase's comparison of institutional arrangements asks what happens once such transaction costs enter the analysis. Even in the simple case the initial entitlement affects who pays. Distribution is a separate question from whether the quieter machine gets installed."],
        ["design","Compare actual alternatives","Compare a negotiated agreement, a district noise standard, and a public fund for quiet equipment. Price the measurement and appeals process for each. Then ask who takes the loss if measurement is wrong. A rule that saves time for the administrator may shift the work of documenting harm onto residents."]
      ],
      sources:[["Ronald Coase · The Problem of Social Cost","1960 · sections II–VI, reciprocal effects, rights, and transaction costs","https://publics22.classes.ryansafner.com/readings/Coase-1960.pdf"],coase],links:["why-firms-plan","public-goods","carbon-pricing"],
      card:{prompt:"A neighborhood wants a bakery to reduce night noise. Which starting entitlement should the town write into its pilot?",a:"Give nearby residents a right to a quiet period and allow negotiated exceptions.",b:"Allow the established operating hours subject to a noise ceiling and offer a neighborhood fund for extra quieting."}
    },
    {
      id:"fisheries-catch-shares",kind:"Evidence dispute",title:"Do catch shares rebuild a fish stock?",
      summary:"A less frantic harvest, tighter compliance with a quota, and a recovering fish population are different outcomes.",
      blocks:[
        ["race","A share of what?","Under a fleet-wide allowance, crews may race to land fish before others take the remaining catch. Giving each crew or group a specified share of the allowance can reduce that race. Someone still has to set the total catch, account for discards, enforce the limit, and decide how a new fisher gains access. Shares alone settle none of those questions."],
        ["studies","Read two outcome measures","Costello and colleagues linked historical catch data and institutions in over 11,000 fisheries. They associated catch shares with fewer collapses under a catch-based definition. Melnychuk and colleagues examined 345 stocks relative to management targets. They found less variation in catch relative to quota after accounting for region. They found no evidence in those comparisons that shares raised biomass. Reported landings can fall because a stock declined or because regulators deliberately lowered the catch."],
        ["design","Build a credible comparison","Choose a fishery at a similar starting stock, under a similar total limit, and record when monitoring changed. Track stock estimates, catch relative to quota, the number of active crews, and distribution of quota holdings. A rule may improve a biological outcome while concentrating earnings. Ask the community how it values both outcomes."]
      ],
      sources:[["Christopher Costello, Steven D. Gaines & John Lynham · Can Catch Shares Prevent Fisheries Collapse?","2008 · catch-based collapse indicator, global dataset and comparisons","https://doi.org/10.1126/science.1159478"],["Michael C. Melnychuk et al. · Can Catch Share Fisheries Better Track Management Targets?","2012 · abstract and analysis of catch, exploitation rate, and biomass relative to targets","https://onlinelibrary.wiley.com/doi/10.1111/j.1467-2979.2011.00429.x"]],links:["common-pool-resources","monitoring-sanctions","emissions-trading"],
      card:{prompt:"A coastal council has agreed on a total catch limit. Which initial allocation should it try?",a:"Give individual crews secure shares they can trade, with limits on concentration.",b:"Allocate shares to port associations that reserve entry for new crews and publish their local allocations."}
    },
    {
      id:"carbon-pricing",kind:"Evidence dispute",title:"How much did Sweden's carbon tax change transport emissions?",
      summary:"Estimating a policy effect requires a credible account of what would have happened without it.",
      blocks:[
        ["baseline","An invisible Sweden","Road transport emissions after a reform are observable. The same country's emissions over the same years without the reform are not. Andersson constructs a comparison from a weighted combination of other countries. How closely that combination tracked Sweden before the reform matters, as does whether comparison countries introduced similar policies."],
        ["two-taxes","Read the estimate's label","The original study attributes an almost 11 percent difference in transport emissions to the combined carbon tax and value-added tax on transport fuel, and estimates a smaller carbon-tax-only effect. Yanxia Yu's replication questions the reliability of parts of the synthetic comparison and obtains an estimated 7.7 percent reduction in per-capita transport emissions from the carbon tax in a separate analysis. Both find a reduction. The magnitude, treatment, and strength of inference deserve separate labels."],
        ["transfer","From finding to decision","Suppose another region has poor public transit and a different vehicle fleet. List the ways households could economize, the horizon each would require, and who could finance the up-front changes. A tax rebate can change household burdens even when the incentive on the next litre remains. Estimating an emissions effect leaves room for a serious dispute about fairness."]
      ],
      sources:[["Julius J. Andersson · Carbon Taxes and CO₂ Emissions: Sweden as a Case Study","2019 · synthetic control and separation of carbon tax from VAT","https://www.aeaweb.org/articles?id=10.1257/pol.20170144"],["Yanxia Yu · Carbon Taxes and CO₂ Emissions: A Replication of Andersson","2024 · alternative controls, data construction, and conclusions","https://www.degruyterbrill.com/document/doi/10.1515/econ-2022-0109/html"]],links:["public-goods","prices","emissions-trading"],
      card:{prompt:"Assume a transport carbon charge is already in place. How should its first year's revenue be distributed?",a:"Return equal payments to residents and let each household choose how to adapt.",b:"Fund transit and targeted travel support first in places where low-income households have few alternatives."}
    },
    {
      id:"emissions-trading",kind:"Institution",title:"A cap is a public decision. What can trading decide?",
      summary:"A regulator can set a collective limit and allow facilities to choose how to meet it.",
      blocks:[
        ["cap","A fixed pollution budget","Imagine two plants that can each eliminate a tonne of emissions, one cheaply and one at substantial cost. Under a common cap with transferable allowances, the first plant may cut further and sell a spare allowance. Compliance depends on monitoring both plants and reconciling their emissions with valid allowances. A trading rule cannot determine how much pollution is acceptable in the first place."],
        ["record","The Acid Rain Program","The US Environmental Protection Agency describes the sulfur dioxide portion of the Acid Rain Program as a cap with tradable allowances for covered power plants. Its nitrogen oxides provisions use a different design. Keep the pollutant and program component specified when citing this case. In evaluating an emissions trend, consider changes in fuel prices, technology, and other regulation alongside the allowance system."],
        ["justice","Where does a tonne land?","Two policies can deliver the same aggregate reduction while exposing different communities to local concentrations of pollution. A cap that works well for an aggregate target may need additional location-specific limits. Ask who received the initial allowances, whether local exposure improved, and what evidence would justify tightening the rules."]
      ],
      sources:[["US Environmental Protection Agency · Acid Rain Program","Sections on SO₂ reductions, allowance trading, and NOₓ reductions","https://www.epa.gov/acidrain/acid-rain-program"]],links:["carbon-pricing","fisheries-catch-shares","accounting-prices"],
      card:{prompt:"A region has chosen its pollution cap. Which rule for the first year's allowances do you favor?",a:"Auction allowances and dedicate the revenue to residents in affected communities.",b:"Give facilities declining transitional allocations tied to a published timetable, easing the adjustment for workers and firms."}
    },
    {
      id:"polycentric-governance",kind:"Institution",title:"Who should govern a watershed that crosses borders?",
      summary:"Several centers of decision can share a region while governing different tasks, scales, and disputes.",
      blocks:[
        ["basin","A river crosses three towns","Households in the upper valley draw water from wells. Downstream farms depend on summer flow, and a coastal town faces saltwater intrusion. A committee in each town may excel at repairing a local gate while having little incentive to protect a downstream user. A single basin office can see the regional constraint while missing when a particular gate breaks."],
        ["centers","Overlapping authority","Ostrom's Nobel lecture recounts research on California groundwater and other systems with multiple decision centers. Polycentric governance raises questions about the relationships among those centers. Which can set a common ceiling? Who can vary the schedule locally? What happens if agencies issue incompatible instructions or one jurisdiction exports the costs of its decision?"],
        ["capstone","Write a watershed charter","Draft five clauses. Name the basin-wide commitment, identify a task allocated to each town, state how upstream and downstream users obtain representation, assign responsibility for independent measurement, and provide a route of appeal. Stress-test the charter with a two-year drought and a town that refuses a costly repair. Name one decision you would move to a different level after the test."]
      ],
      sources:[ostrom],links:["irrigation","rules-in-use","coasean-bargaining","public-goods"],
      card:{prompt:"Three towns share a drought-prone aquifer. Which division of authority should their charter begin with?",a:"The basin council sets enforceable withdrawal ceilings while towns choose how to allocate their shares.",b:"Towns negotiate withdrawal plans directly and empower an external arbitrator to resolve failures to agree."}
    }
  ]
};

export default [knowledge, commons];

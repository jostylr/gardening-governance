const banking = ["Michael McLeay, Amar Radia & Ryland Thomas · Money Creation in the Modern Economy","Bank of England Quarterly Bulletin, 2014 Q1 · money creation in practice and limits on lending","https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy"];
const keynes = ["John Maynard Keynes · The General Theory of Employment, Interest and Money","1936 · chapter 3, The Principle of Effective Demand","https://gutenberg.net.au/ebooks03/0300071h/chap03.html"];
const friedman = ["Milton Friedman · The Role of Monetary Policy","1968 · sections on employment, expectations, and what monetary policy can accomplish","https://fraser.stlouisfed.org/files/docs/publications/aer/aer_1968_friedman_role_monetary_policy.pdf"];
const multipliers = [
  ["Alan J. Auerbach & Yuriy Gorodnichenko · Measuring the Output Responses to Fiscal Policy","2012 · abstract and estimates comparing recessions and expansions","https://www.aeaweb.org/articles?id=10.1257/pol.4.2.1"],
  ["Valerie A. Ramey & Sarah Zubairy · Government Spending Multipliers in Good Times and in Bad","2018 · historical US data, state dependence, and the role of spending news","https://econweb.ucsd.edu/~vramey/research/Ramey_Zubairy_JPE_published.pdf"]
];
const pandemic = ["Olivier Blanchard & Ben S. Bernanke · What Caused the US Pandemic-Era Inflation?","2023 · wage–price model, product-market shocks and labor-market tightness","https://www.nber.org/system/files/working_papers/w31417/w31417.pdf"];
const transmission = ["Bank of England · About a Rate of (General) Interest","2024 Quarterly Bulletin · stages of transmission and household cash flows","https://www.bankofengland.co.uk/quarterly-bulletin/2024/2024/about-a-rate-of-general-interest-how-monetary-policy-transmits"];

export default {
  id:"money-and-macroeconomics",
  title:"Money, employment, and economic crises",
  summary:"Trace a payment, diagnose a bank panic, and distinguish a rise in prices from a fall in employment. Compare rival explanations and build a stabilization policy with explicit tests for changing course.",
  lessons:[
    {
      id:"forms-of-money",kind:"Definition",title:"What changes hands when someone gets paid?",
      summary:"A payment involves a unit of account, a means of settlement, and institutions whose promises other people accept.",
      blocks:[
        ["payment","Follow a payment between banks","A baker pays a miller 100 pounds from an account at Bank A. The miller banks at B. In a simplified settlement with no offsetting payments, A reduces the baker's deposit and transfers 100 pounds of central-bank reserves to B. B receives the reserves and credits the miller's deposit. If both use A, the payment can be recorded by moving balances between A's customers."],
        ["promises","Three different balance sheets","The baker's deposit is a liability of a commercial bank. Reserves are balances commercial banks hold at the central bank. Currency can also circulate between people directly. All can be denominated in pounds while offering different access and settlement arrangements. A shortage of a settlement asset at one bank is a different problem from a shortage of goods in shops."],
        ["question","Follow a failure","Now let the mobile payment network go offline for a day while the banks remain sound. Who can still receive wages or buy food? Contrast a failure of payment access with a failure of the currency's purchasing power. The difference matters when designing a backup."]
      ],
      sources:[banking],links:["bank-balance-sheets","prices"],
      card:{prompt:"A town must maintain payments during short network outages. Which backup should its public services support first?",a:"Keep staffed locations where ordinary cash payments can settle immediately.",b:"Support an offline voucher system with later settlement and a common public guarantee."}
    },
    {
      id:"bank-balance-sheets",kind:"Institution",title:"A new loan appears on two sides of a ledger",
      summary:"A bank can create a deposit by lending. That bookkeeping operation leaves important limits on its ability to lend.",
      blocks:[
        ["ledger","A loan of 1,000","A bank approves a 1,000-unit loan to a carpenter and credits the borrower's account. Its assets rise by 1,000 through the loan claim. Its liabilities rise by 1,000 through the deposit it owes the borrower. The carpenter has a new deposit and a debt. No workshop or timber has appeared merely because the balances were entered."],
        ["constraints","What happens the next day","If the carpenter pays a timber merchant at another bank, settlement may require the lending bank to obtain reserves or other funding. It also faces the risk of default, funding costs, profitability constraints, and capital regulation. The Bank of England's account of UK money creation joins the bookkeeping step to these practical limits. A principal repayment from a deposit at the lending bank reduces both the loan and that deposit."],
        ["exercise","Distinguish access from quantity","Imagine two carpenters with equally promising orders. One owns a building acceptable as collateral and the other rents. The same aggregate volume of credit could finance either workshop. Write down who evaluates the applications, how an error affects the lender, and whether a guarantee changes which workshop can expand."]
      ],
      sources:[banking],links:["forms-of-money","bank-runs"],
      card:{prompt:"A city wants credit to reach small workshops with orders but little collateral. Which pilot should it fund?",a:"Offer partial public guarantees while independent lenders keep part of each loss.",b:"Fund a public loan office that issues loans directly and publishes its criteria and default record."}
    },
    {
      id:"bank-runs",kind:"Historical case",title:"Two Federal Reserve districts during one banking panic",
      summary:"A run can interrupt payments and destroy lending relationships even when a bank's long-lived assets still have value.",
      blocks:[
        ["liquidity","The problem of arriving second","A bank holds loans repayable over years and promises its depositors withdrawal on demand. If enough customers want cash this morning, the bank may have to sell claims at a discount. A solvent bank facing costly liquidation and a bank whose assets have already lost value call for different responses. A central bank lending quickly must make judgments with incomplete information."],
        ["mississippi","The Mississippi boundary","Richardson and Troost studied Mississippi during the Great Depression, when the state straddled the Atlanta and St. Louis Federal Reserve districts. Atlanta expedited lending to banks in the 1930 panic. Banks on that side suffered fewer failures. Comparing places near the boundary strengthens the argument that policy mattered, although district assignment was historical and their evidence concerns a particular panic."],
        ["credit","What survives a rescue?","Bernanke's Great Depression research emphasizes how bank distress can disrupt credit relationships and information about borrowers. That mechanism can accompany a shrinking money supply. A rescue that preserves a payment channel could still leave a farmer unable to renew a seasonal loan. Compare deposit access, bank failures, and new lending when judging the outcome."]
      ],
      sources:[["Gary Richardson & William Troost · Monetary Intervention Mitigated Banking Panics during the Great Depression","2009 · comparison across the Federal Reserve district border in Mississippi, 1929–33","https://www.journals.uchicago.edu/doi/10.1086/649603"],["Ben S. Bernanke · Nonmonetary Effects of the Financial Crisis in the Propagation of the Great Depression","1983 · credit intermediation and economic output","https://www.nber.org/papers/w1054"]],links:["bank-balance-sheets","effective-demand","monetary-transmission"],
      card:{prompt:"During a run, the authority can protect depositors and has reason to believe a particular bank's loans retain value. Which response should it prioritize?",a:"Provide temporary secured lending to keep the institution and its lending relationships operating.",b:"Transfer deposits and viable loans to another institution, accepting disruption in exchange for replacing management."}
    },
    {
      id:"measuring-inflation",kind:"Definition",title:"Can inflation fall while the grocery bill keeps rising?",
      summary:"A price level, a rate of change, and a household's purchasing power answer different questions.",
      blocks:[
        ["basket","Calculate the price of a basket","A fixed weekly basket contains four loaves at 3 units each and two bus rides at 4 each. It costs 20. A year later bread is 3.50 and rides still cost 4, so the same basket costs 22. Inflation for this basket was 10 percent. If the basket costs 22.44 the following year, inflation has fallen to 2 percent while the price level is still above both earlier levels."],
        ["income","What happened to real income?","A weekly income of 200 bought ten of the original baskets. If income rises to 210 when the basket costs 22, it buys about 9.55 baskets. Nominal income rose by 5 percent while purchasing power over this basket fell by about 4.5 percent. A household that walks to work and spends differently can have another experience."],
        ["index","From a household to a public measure","The US Bureau of Labor Statistics constructs its Consumer Price Index for an urban consumer population using many prices and expenditure weights. Our fixed basket illustrates arithmetic and omits features of the official method. When a pension or wage contract is indexed, identify the population, basket, interval, and treatment of past price rises."]
      ],
      sources:[["US Bureau of Labor Statistics · Consumer Price Index Frequently Asked Questions","Sections on what CPI measures, population coverage, and individual inflation experience","https://www.bls.gov/cpi/questions-and-answers.htm"]],links:["prices","pandemic-prices","monetary-transmission"],
      card:{prompt:"A public pension is adjusted annually. Which measure should govern the adjustment?",a:"Use the same broad consumer index applied to other public payments.",b:"Develop weights reflecting pensioner expenses and publish a comparison with the broad index."}
    },
    {
      id:"effective-demand",kind:"Thinker",title:"Keynes and the order that never arrives",
      summary:"Firms employ people in anticipation of sales. Individually prudent spending cuts can feed back into employment.",
      blocks:[
        ["workshop","A workshop with idle benches","A furniture shop has spare equipment and receives job applications every week. It can make extra tables, yet management expects few new orders. Hiring requires paying wages before knowing whether the extra tables will sell. Now suppose many households postpone purchases at once. One household's saving can become another household's lost sale and reduced hours."],
        ["keynes","The scale of the argument","In chapter 3 of The General Theory, Keynes connects employment to the proceeds entrepreneurs expect from different levels of activity. His framework allows employment to settle below full employment. The argument does not imply that any order creates the same amount of output. A shortage of skilled workers, materials, or power could constrain production even with idle benches elsewhere."],
        ["diagnose","Which constraint is binding?","Compare two workshops with the same fall in output. One has unsold inventory and shortened shifts. The other has a long order book and waits for missing parts. Record delivery times, cancellations, inventories, vacancies, and overtime. A policy that increases orders has different prospects in these two cases."]
      ],
      sources:[keynes],links:["shadow-prices","unemployment-measures","fiscal-multipliers"],
      card:{prompt:"A region has idle workshops and workers seeking hours. Which early evidence should guide its response?",a:"Give priority to order books and cancelled contracts when deciding whether to expand public purchases.",b:"Give priority to bottleneck audits and vacancies when deciding whether to finance training and inputs."}
    },
    {
      id:"unemployment-measures",kind:"Definition",title:"Who disappears from the unemployment rate?",
      summary:"Unemployment rates depend on an activity definition and a denominator. Hours lost and people who stop searching deserve separate measures.",
      blocks:[
        ["denominator","Employment holds steady as the rate falls","Suppose 90 people are employed and ten are unemployed and actively seeking work. The labor force is 100 and the unemployment rate is 10 percent. Two jobseekers stop searching and leave the labor force. With employment still at 90, the rate becomes 8 divided by 98, about 8.2 percent. A falling rate alone cannot establish that anyone found a job."],
        ["rules","How an official survey classifies people","In the US Current Population Survey, an unemployed person generally has no job, is available for work, and made an active search in the preceding four weeks. People on temporary layoff who expect recall can qualify without a search. Its broader U-6 measure includes marginally attached workers and people working part time for economic reasons. A full-time caregiver who does not seek paid work and a person who stopped searching in discouragement can both be outside the labor force for different reasons."],
        ["participation","What if the two people still want jobs?","Treat the 100 people as the entire working-age population for this example. Participation fell from 100% to 98% while the share employed stayed at 90%. Suppose both people who stopped searching want work, are available, and last looked six weeks ago. They count as marginally attached. If nobody is working part time for economic reasons, U-6 is (8 + 2) divided by (98 + 2), still 10%."],
        ["audit","Specify what success would look like","A town's goal might be to help those who want paid hours get them, to allow shorter hours voluntarily, or to support care outside paid employment. Write one indicator for each goal. Pair the unemployment rate with participation, hours, and accounts of why hours changed. Then decide which change your program can plausibly claim."]
      ],
      sources:[["US Bureau of Labor Statistics · Concepts and Definitions, Current Population Survey","Definitions of unemployment, labor force, and alternative measures of labor underutilization","https://www.bls.gov/cps/definitions.htm"]],links:["surplus","unemployment-marienthal","effective-demand","stabilization-mandate"],
      card:{prompt:"A town ties expanded job services to a trigger. Which default would you use?",a:"Use the standard unemployment rate so the rule is transparent and comparable over time.",b:"Use a broader indicator including involuntary part-time work and people marginally attached to the labor force."}
    },
    {
      id:"pandemic-prices",kind:"Historical case",title:"Why did US prices accelerate during the pandemic recovery?",
      summary:"Demand can shift toward particular goods at the same time that supply chains become less able to deliver them.",
      blocks:[
        ["bottleneck","Follow the goods","Imagine households postponing travel and ordering furniture while factories struggle to obtain parts. Sellers face more orders for goods even if total spending changes little. A price increase can reflect both stronger demand for a particular good and reduced capacity to supply it. A single demand-versus-supply label hides their interaction."],
        ["study","Separate the onset from persistence","Blanchard and Bernanke estimate a model of US prices, wages, and expectations. They attribute much of the initial burst of pandemic inflation to product-market shocks, including commodity prices and shortages, and identify tighter labor markets as a later source of persistent wage and price pressure. That decomposition depends on the model, the indicators used, and the period examined."],
        ["comparison","Contrast the banking panic","In 1930s Mississippi a bank run threatened access to means of payment and credit. In the pandemic example a functioning payment can meet an empty shelf. A central bank can support settlement in the first case or influence demand in the second. It cannot unload a container by lowering a rate. Specify the missing input before transferring a policy from one crisis to another."]
      ],
      sources:[pandemic,["Gary Richardson & William Troost · Monetary Intervention Mitigated Banking Panics during the Great Depression","2009 · institutional comparison across Mississippi","https://www.journals.uchicago.edu/doi/10.1086/649603"]],links:["bank-runs","measuring-inflation","monetary-transmission"],
      card:{prompt:"An imported input shortage raises costs while deliveries are beginning to recover. Which response would you initially favor?",a:"Address the bottleneck and provide narrowly targeted household relief while monitoring broader price and wage changes.",b:"Slow aggregate demand sooner to reduce the risk that a relative-price shock turns into persistent inflation."}
    },
    {
      id:"monetary-transmission",kind:"Institution",title:"Who feels an interest-rate change first?",
      summary:"A central bank affects financing conditions through a chain of contracts, expectations, and spending decisions.",
      blocks:[
        ["timing","Same rate decision, different households","A household with floating-rate debt can face a higher payment soon after a rate rise. A borrower with a long fixed-rate contract can be insulated until renewal. Someone with an interest-bearing deposit may receive more income. Each household can change spending by a different amount. Financing for businesses and perceptions of future conditions can change as well."],
        ["debate","A limit on what a central bank can promise","Friedman argued that keeping unemployment permanently below its sustainable level by monetary expansion would run up against changing inflation expectations. Keynes's effective-demand argument addresses the possibility of deficient employment. One can accept a temporary demand shortfall and also doubt that monetary expansion can maintain any desired unemployment rate indefinitely. The duration and mechanism of the claim matter."],
        ["mandate","Read the decision record","In a hypothetical committee meeting, identify the chosen instrument, the estimated lag, and evidence that would cause an earlier reversal. Track who bears the risk if tightening is excessive and who bears it if inflation persists. Assign responsibility for explaining forecast errors to the public."]
      ],
      sources:[transmission,friedman,keynes],links:["effective-demand","measuring-inflation","bank-balance-sheets"],
      card:{prompt:"Inflation remains above a committee's goal while hiring weakens. Which condition should carry more weight at its next review?",a:"Wait for sustained evidence that underlying price pressure is easing before loosening policy.",b:"Respond sooner to weakening employment if expected inflation is stable, and announce the conditions for reversal."}
    },
    {
      id:"fiscal-multipliers",kind:"Evidence dispute",title:"Does an extra unit of public spending generate more than one unit of output?",
      summary:"A multiplier is an estimate over a horizon and relative to a counterfactual. Recessions do not all supply the same experiment.",
      blocks:[
        ["ratio","Define the numerator","Suppose an unanticipated public purchase adds 100 units of spending. Relative to a defensible baseline, cumulative real output rises by 80 over the same horizon. On those definitions the multiplier is 0.8. If output instead rises by 150, it is 1.5. These numbers measure changes in output. They do not measure whether the public project was worthwhile or who received its benefits."],
        ["evidence","Two estimates with different designs","Auerbach and Gorodnichenko find larger spending effects in recessions than in expansions using a regime-switching approach. Ramey and Zubairy examine a long US quarterly series covering major wars and deep downturns. Their estimates give little support to multipliers above one simply because unemployment is high. Compare how each study dates a spending surprise, measures slack, and treats spending the public already anticipated."],
        ["application","Translate the result cautiously","A local government commissioning flood repairs might employ idle workers, bid against a nearby private project, or buy imported machinery. The output effect and the value of the repairs are separate grounds for judgment. Write down the geographic boundary, the time horizon, and the public service the spending is supposed to deliver."]
      ],
      sources:multipliers,links:["effective-demand","unemployment-measures","public-goods"],
      card:{prompt:"Two equally valuable maintenance projects await funding. Which timing rule should the legislature adopt?",a:"Move work into recessions when labor and equipment appear underused.",b:"Keep a steady construction schedule to preserve capacity and reduce delays caused by abrupt policy changes."}
    },
    {
      id:"stabilization-mandate",kind:"Scenario",title:"Capstone · Write a two-crisis stabilization charter",
      summary:"Give a government and a central bank a division of responsibilities that survives both a banking panic and an input shortage.",
      blocks:[
        ["case","One charter, two surprises","In year one, solvent local lenders report deposit withdrawals while retail orders and employment fall. In year five, the bank system is stable but an energy shortage raises transport and food prices. Families on fixed incomes cut other purchases. Prepare a one-page charter before you know which crisis your council will face first."],
        ["design","Assign authority and make it conditional","Give the central bank an instrument and a reporting obligation. Give the legislature one fiscal instrument, a funding decision, and an end date. Specify an inflation measure, an employment measure, and an indicator of impaired payments or productive capacity. Explain when a rate move, a lending facility, a targeted transfer, or a public purchase would be a plausible response. Choose who can extend emergency authority."],
        ["review","Submit a dissent","Write the strongest objection to each intervention. Name a group that might bear an unintended cost, evidence that could distinguish demand weakness from a bottleneck, and the first decision you would change if the evidence moved against you. Compare your two answers with the Mississippi and pandemic studies. State one respect in which neither history is a close analogy."]
      ],
      sources:[transmission,pandemic,...multipliers],links:["bank-runs","pandemic-prices","monetary-transmission","fiscal-multipliers"],
      card:{prompt:"Which rule should your charter use to authorize temporary fiscal support?",a:"Preauthorize a schedule linked to published employment indicators, with periodic legislative review.",b:"Require a fresh legislative vote explaining the diagnosis, affected groups, and expiration for each intervention."}
    }
  ]
};

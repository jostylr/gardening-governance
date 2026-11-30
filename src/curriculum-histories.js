function dossier(id, title, summary, blocks, sources, links, prompt, a, b) {
  return {id, kind:"Historical case", title, summary, blocks, sources, links, card:{prompt,a,b}};
}

export default {
  id:"historical-stress-tests",
  title:"Eight historical tests of economic systems",
  summary:"Read policy makers alongside people who lived with their decisions. Follow a Soviet farm, a Yugoslav factory, a Cuban railway, and five more cases. Finish by writing a verdict narrow enough for the evidence to support.",
  lessons:[
    dossier("soviet-collective-farms","What did voluntary membership mean on a Soviet collective farm?",
      "Put a public defense of collectivization beside an internal letter and a physician's evidence from western Siberia.",
      [
        ["position","Moscow, March 1930","In Dizzy with Success Stalin celebrates the speed of collectivization, declares voluntary membership a principle, and faults officials who pursued it by compulsion. His response acknowledges abuses while locating responsibility in implementation. Pay attention to the incentive built into this account. A local official could be rewarded for rapid enrollment and reproached for the means used to obtain it."],
        ["households","A report that went up the chain","In April 1932 Feigin wrote to Sergo Ordzhonikidze after visits to collective farms in western Siberia. He described livestock losses, shortages of seed, and hunger. An enclosed medical memorandum reports visits to twenty homes and describes the food and illnesses the doctor found. The families appear in the record as individuals, including people local officials considered diligent collective farmers."],
        ["verdict","Whose explanation has been tested?","These are different places of observation and different dates. The correspondence documents severe hardship after the public correction. A criticism that quotas and sanctions made meaningful refusal impossible requires evidence about a household's options, instructions to officials, and appeals. The physician's findings establish local human costs. Estimating their geographic prevalence or separating procurement, harvest, and policy effects needs further evidence."],
        ["seminar","A two-sentence finding","Write one sentence about what the public leadership acknowledged and a second about what remained true in the households observed. Identify a document that could connect the center's orders to one district's actions. Distinguish a defender's stated principle, an official's incentive, and a resident's opportunity to refuse."]
      ],[
        ["Joseph Stalin, Dizzy with Success","Pravda, March 2, 1930, passages on voluntary collectivization and administrative pressure","https://www.marxists.org/reference/archive/stalin/works/1930/03/02.htm"],
        ["Feigin to Ordzhonikidze and medical memorandum, Library of Congress","April 1932 correspondence and physician's description of twenty homes, translated in Revelations from the Russian Archives","https://www.loc.gov/exhibits/archives/trans-aa2feign.html"]
      ],["nep-grain","cooperative-votes","ujamaa-villages"],
      "A public inquiry must test a government's claim that entry into agricultural associations was voluntary. Which sample should it investigate first?",
      "Households that refused or left, tracing what happened to their land, food access, and appeals.", "Local administrators, comparing their orders, targets, complaints, and records of enforcement."),
    dossier("yugoslav-worker-councils","How far could a Yugoslav workers' council govern?",
      "The 1950 law combined national ownership, enterprise councils, and an economic plan. Each allocated a different right.",
      [
        ["law","Start with the law's verbs","Yugoslavia's June 1950 Basic Law placed the management of state enterprises with workers' collectives acting on behalf of the community and within the plan. Workers elected councils. Management boards and directors also had specified functions. Look for each actor's authority to draft, approve, execute, or review a decision. Those verbs grant different powers."],
        ["case","Tito's claim and a later observation","Introducing the law, Tito defended Yugoslavia's distinct path and argued that other socialist countries could learn from experience without copying a uniform model. A later World Bank assessment reports that councils initially remained subordinate in practice to managers generally appointed by and accountable to the state. The assessment addresses an empirical gap between rights on paper and effective authority. It comes from a later observer."],
        ["probe","The meeting that would distinguish the readings","Suppose a council and director agree on a factory investment. Their agreement reveals little about who would prevail in a conflict. Seek minutes of a disputed investment, the enterprise plan, an appeal, and the eventual disbursement of funds. A worker could value election rights even when a ministry could block an investment. Record both findings if the evidence supports them."]
      ],[
        ["Yugoslav Federal Assembly, Basic Law on Management, excerpt","June 26, 1950, Fundamental Principles and duties of the councils and boards","https://www.marxists.org/subject/yugoslavia/self-management/1950/06/x01.htm"],
        ["Josip Broz Tito, Workers Manage Factories in Yugoslavia","June 26, 1950, defense of the Yugoslav path and explanation of the bill","https://www.marxists.org/archive/tito/1950/06/26.htm"],
        ["World Bank, Yugoslavia country economic report","Economic Management and Performance to 1975, printed p. 24, retrospective account of the 1950 law","https://documents1.worldbank.org/curated/en/870961468778151991/pdf/multi0page.pdf"]
      ],["codetermination","cooperative-commonwealth","mixed-economy"],
      "A publicly owned factory's elected council and the national investment board disagree over replacing a furnace. Which decision rule should govern?",
      "Let the elected council proceed if it can finance the investment from its retained earnings.", "Give a public investment board the final decision and require a published response to the council."),
    dossier("ujamaa-villages","When a voluntary village became a settlement policy",
      "In Tanzania, deciding where people would live and deciding how they would farm became two distinct political acts.",
      [
        ["promise","Nyerere on cooperation","In Socialism and Rural Development, Julius Nyerere treats a willingness to join as essential to creating a socialist community. Government could explain, encourage, and assist the groups. That position gives critics a standard against which to judge the government's own actions. Look separately at responsibility for settlement, household plots, and communal production."],
        ["turn","The change of instrument","Tanzania's development record distinguishes early voluntary experiments from the 1970s drive to concentrate dispersed rural settlements into villages. A World Bank retrospective identifies a 1973 directive that made villagization compulsory in the circumstances it describes. Count households moved, then ask how many chose collective farming. A statistic on village residence cannot answer both questions."],
        ["cost","Whose time does efficiency save?","Grouping homes could shorten a health worker's route and lengthen a farmer's walk to a field. Better access to a school and a lost pattern of land use could occur in the same village. To test the net effects, obtain settlement maps, dates, crop records, and accounts from displaced households. Nyerere's earlier defense of consent is evidence about his ideal. It leaves open his responsibility for the subsequent departure from it."]
      ],[
        ["Julius K. Nyerere, Ujamaa: Essays on Socialism","Socialism and Rural Development, p. 131, voluntariness and the government's role","https://www.maktaba.org/download/file/1237/Ujamaa_Julius_kambarage_nyerere.pdf"],
        ["World Bank, Tanzania sectoral development report","Discussion of the 1973 presidential circular and changes from voluntary ujamaa to compulsory villagization","https://documents1.worldbank.org/curated/en/140991468914352306/pdf/Sectoral-development.pdf"],
        ["Tanzania Human Development Report 2017","Agricultural and rural transformation, section on villagization and its initial voluntary approach","https://esrf.or.tz/wp-content/uploads/2021/01/THDR-2017_Main-Report_A4.pdf"]
      ],["anarchist-federation","irrigation","soviet-collective-farms"],
      "A district can finance a clinic network using either rule. Which should guide public spending?",
      "Fund a clinic for a voluntary new settlement and maintain mobile visits for dispersed households.", "Choose clinic sites by expected patient coverage and fund transport for people who remain distant."),
    dossier("cuba-sugar-harvest","Cuba's ten-million-ton target and the trains it diverted",
      "A leader's account of a missed target gives evidence about costs outside the industry being measured.",
      [
        ["campaign","A target with an audience","Cuba made ten million tons of sugar the goal for its 1970 harvest. In his July 26 address, Fidel Castro acknowledged that the campaign had missed the goal and described strains elsewhere in the economy. This is a documented concession by the political leadership. It makes the speech valuable to a critic as well as to someone seeking to understand the campaign on its own terms."],
        ["trains","Read across two sectors","In the transport section Castro reports that passenger rail transport in January through May was down 36 percent against the corresponding period in 1969. He attributes the decline both to moving locomotives to the harvest and to unavailable spare parts. A single before-and-after percentage cannot divide responsibility between those explanations. Nor can it measure the value to travelers of the trips forgone."],
        ["balance","Which comparison would be fair?","Construct two accounts of the campaign. One includes sugar output and export receipts. The other adds displaced freight, passenger travel, overtime, and wear on equipment. To compare the target with a less ambitious plan, allow for fixed costs, weather, and the availability of spare parts under each alternative. The critic's opportunity-cost question survives even if the harvest produced substantial output."]
      ],[
        ["Fidel Castro, speech of July 26, 1970","Spanish transcript, production and transport sections, especially the January–May railway comparison","https://filosofia.org/hem/dep/pch/n45p006.htm"]
      ],["mises-railway","prices","fagor-closure"],
      "A public crop campaign can reach a higher target by diverting trains from passenger routes. Which rule should a planning board adopt in advance?",
      "Protect a minimum passenger timetable and allocate the remaining locomotives to the harvest.", "Allow temporary diversions when their estimated benefits exceed the travel losses, with public accounting."),
    dossier("india-industrial-licensing","Who got permission to build India's industrial base?",
      "The same government tradition that defended industrial planning produced official evidence about the concentration of licenses.",
      [
        ["purpose","The case for licensing","India's 1991 Statement on Industrial Policy looks back on the 1956 commitment to a socialist pattern of society and the building of industrial capacity. Licensing gave officials a way to influence where capital went and what industries developed. Its rationale becomes concrete when a poor region and an established industrial center compete for the same new plant."],
        ["record","Read the licensing files","The Planning Commission's Industrial Planning and Licensing Policy report examined 5,598 applications. Its findings included a concentration of approvals among established industrial houses and limited geographic dispersal. Applications and approvals form a valuable administrative record. A license alone does not establish that a factory opened, employed local workers, or survived."],
        ["change","The 1991 reassessment","The 1991 statement both recognized industrial capabilities accumulated under earlier policy and announced broad delicensing with specified exceptions. This is an official revision of the instrument, accompanied by continuity in some stated goals. A defender of regional development can accept a criticism of discretionary licenses and propose infrastructure or direct subsidies instead. That proposed defense is an editorial possibility."],
        ["assessment","Design a historical comparison","Compare affected industries with those already delicensed, record when rules changed, and inspect earlier trends. Follow applications through investment and employment. Capital may move toward regions with better transport after a restriction is lifted. An increase in total output and a widening regional disparity can therefore be simultaneous findings."]
      ],[
        ["Government of India, Ministry of Industry, Statement on Industrial Policy","July 24, 1991, introductory historical review, Industrial Licensing and Annex II","https://www.dpiit.gov.in/static/uploads/2025/07/938d0755c4e8b3db4ed79db3aa382190.pdf"],
        ["R. K. Hazari, Industrial Planning and Licensing Policy: Final Report","Planning Commission, study of industrial license applications, archived by NITI Aayog","https://digitallibrary.niti.gov.in/items/b482c457-1281-4aa2-862f-ed9aab7c13e4"]
      ],["mises-railway","private-enterprise","transition-paths"],
      "A government wants new plants in regions private investors have passed over. Which policy should it try first?",
      "Offer published, time-limited location subsidies open to entrants that meet objective conditions.", "Allocate scarce industrial infrastructure through a public board with regional representation."),
    dossier("chile-pension-accounts","What did the Chilean pension account insure?",
      "The architect's case for individual accounts and the later solidarity reform addressed different risks.",
      [
        ["design","Read the architect","Chile introduced mandatory individual retirement accounts for covered workers in 1981 under military rule. José Piñera, a designer of the reform, later argued that personal accounts gave workers a stake in the assets funding retirement and a choice of administrator. The arrangement combined compulsory contributions, private managers, and public rules. Calling it privatization leaves those design choices to be specified."],
        ["gap","An account can work and still be small","Follow two people with similar wages while in paid employment. One contributes regularly for decades and another spends years in unpaid care or informal employment. Identical asset returns can produce different pensions because different sums were contributed. A judgment about portfolio performance and a judgment about protecting a population from old-age poverty use different denominators."],
        ["reform","The 2008 response","Article 1 of Chile's 2008 reform established a state-financed solidarity system alongside the contributory system. The 2015 Bravo Commission later examined pension outcomes and alternative reforms. The legislation records what was adopted. Piñera's earlier defense explains his case for accounts. It would take a later statement from him to establish his own verdict on the 2008 settlement."]
      ],[
        ["José Piñera, Empowering People: The Privatization of Social Security in Chile","1997 testimony, design of accounts, worker choice, and the transition","https://www.cato.org/testimony/empowering-people-privatization-social-security-chile-0"],
        ["Chile, Ley 20.255","March 17, 2008, articles 1–3 establishing the publicly financed solidarity component","https://www.previsionsocial.gob.cl/transparenciaactiva/adjgen/ley-20.255.pdf"],
        ["Comisión Asesora Presidencial sobre el Sistema de Pensiones, Informe Final","2015, history of the 2008 reform and assessment of pension outcomes","https://previsionsocial.gob.cl/sps/download/comision-usuarios/informes-cu/informe-final-comision-bravo-2015.pdf"]
      ],["employee-shares","mixed-economy","social-democracy"],
      "A pension system has a fixed additional budget to address gaps from unpaid care. Which protection should take priority?",
      "Credit care years to individual accounts as they occur.", "Guarantee an income floor in retirement regardless of the cause of contribution gaps."),
    dossier("britain-rail-franchises","Who was supposed to fix the delayed train?",
      "Two British transport policy statements eight years apart draw different lessons from the same era of rail franchising.",
      [
        ["promise","Competition for the contract","Under franchising, firms can compete for the contract to serve passengers on a route. Once a franchise is awarded, a traveler may still have only one suitable service. In a 2013 address the UK rail minister presented passenger growth and private involvement as evidence in favor of the British model. Growth is an outcome. Attributing it to franchising also requires a comparison."],
        ["criticism","When organizations share a timetable","The 2021 Williams–Shapps plan identified fragmentation and called for coordination across infrastructure, timetables, and passenger services. Consider a missed connection. Track maintenance, the train schedule, staffing, and ticket rules can each be handled by different bodies. Each may satisfy its contract while the passenger misses the last train home."],
        ["comparison","A real disagreement with several possible outcomes","Integrated planning and competitive service contracts can coexist. Ask whether the dispute concerns ownership of track, responsibility for connections, or how operators are selected and paid. To study whether franchising improved travel, compare passenger journeys, subsidies, fares, reliability, and accessibility over a defined period, accounting for changes in commuting and in the economy."]
      ],[
        ["UK Department for Transport, Rail growth through competition: the success of the UK model","November 12, 2013, ministerial case for competition and passenger growth","https://www.gov.uk/government/speeches/rail-growth-through-competition-the-success-of-the-uk-model"],
        ["UK Department for Transport, Great British Railways: Williams–Shapps plan for rail","May 2021, diagnosis of fragmentation and proposals for coordination","https://www.gov.uk/government/publications/great-british-railways-williams-shapps-plan-for-rail"]
      ],["mises-railway","ownership-bundle","private-enterprise"],
      "A region will keep common fares and a coordinated timetable. Who should operate passenger trains?",
      "A single public operator answerable to the authority setting the timetable.", "Operators selected by competitive contract, with connection and accessibility standards set centrally."),
    dossier("singapore-housing","Who owns a home built through public land policy?",
      "Singapore's home-ownership program looks different from the viewpoint of a household acquiring a flat and one leaving a village.",
      [
        ["program","From building flats to selling homes","Singapore's Housing and Development Board traces its home-ownership scheme to 1964. It identifies public land acquisition and the 1968 change permitting the use of Central Provident Fund savings for purchases as important parts of the program. Public construction and household asset ownership were combined by design."],
        ["memory","A shop that disappeared from the map","A first-person BiblioAsia account of Kampong Wak Hassan describes a grandfather's shop and adjoining house, later demolished, and the social life the shop supported. It supplies direct evidence about one household and place. It cannot tell us how every family valued rehousing, but it identifies things a count of new flats would miss."],
        ["comparison","Settle the unit of judgment","A resident may welcome secure housing and still regret losing a neighborhood network or an income source. A critic of compulsory acquisition could accept the program's construction achievements and question whose losses were recognized. Ask separately about compensation for land, access to a replacement home, and relocation of a business."],
        ["capstone","Write an eight-case verdict","Choose this housing program and one other case in the course. Write the strongest documented achievement, a documented cost, and the identity of the person or body making each claim. Propose one comparison that could change your judgment. Finish with a sentence explaining exactly which feature could transfer to another place and which historical condition might prevent it."]
      ],[
        ["Singapore Housing and Development Board, Our History","Home Ownership for the People Scheme, land acquisition, and CPF financing in the 1960s","https://www.hdb.gov.sg/about-us/our-story/our-history"],
        ["My Childhood Memories: A Slice of Kampong Life, BiblioAsia","2023, first-person account of Kampong Wak Hassan, grandfather's shop and redevelopment","https://biblioasia.nlb.gov.sg/all-sections/places-and-buildings-2023-11-childhood-memories-kampong-wak-hassan/"]
      ],["mixed-economy","ownership-bundle","ujamaa-villages"],
      "A public housing project will require relocation from a neighborhood with home-based shops. Which safeguard should receive priority in the project budget?",
      "Provide affected households with a secure replacement dwelling and individually assessed compensation.", "Reserve space and funding so groups of neighbors and small businesses can relocate together.")
  ]
};

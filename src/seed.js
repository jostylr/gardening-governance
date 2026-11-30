// Each paragraph has an enduring key for marginal notes.
export const entries = [
  ["factory", "Scenario", "Who gets the time a factory saves?", "A worker-owned factory can fill its orders in half the time. Its members have a decision to make.", [
    ["premise", "The decision", "Imagine the members can meet all existing orders in half their former hours. Current pay and the maintenance reserve are secure. Future demand is uncertain. At their annual meeting they must agree on a rule for the year ahead."],
    ["options", "Two rules for the same surplus", "One rule gives every member shorter hours at the same annual pay. Another guarantees the same option but lets members seek new orders and additional income. The second rule raises a further question. If sales fall short, who absorbs the loss?"],
    ["stakes", "What would change your answer?", "Consider a member caring for a child and another saving for a house. Does a collective decision protect their freedom equally? Could either member realistically refuse the arrangement? This thought experiment is an editorial comparison."]]],
  ["prices", "Proposition", "What can a price tell us?", "Users can economize on a scarce input without knowing what caused its scarcity.", [
    ["tin", "A shortage of tin", "Hayek asks what happens when tin becomes scarcer. A change in its price can lead manufacturers to conserve it and seek substitutes. Their suppliers and customers can adapt in turn, even when they never learn where the original demand arose."],
    ["scope", "What the example establishes", "This is an argument about communicating dispersed knowledge. Whether a given distribution of purchasing power is just, or which factory decisions should go to a vote, requires an additional argument."]]],
  ["surplus", "Proposition", "When does productivity become free time?", "Cutrone asks what freedom technical abundance makes possible when people still depend on employment.", [
    ["surplus", "The social surplus", "In his 2018 essay, Cutrone traces a tension between technical capacity and the organization of livelihoods around work. Greater output per hour makes freedom from work imaginable, even as people continue to need jobs."],
    ["question", "An institutional question", "Suppose workers own their plant and still depend on winning orders. Which constraints have they overcome? Which ones remain? This question extends the essay into a hypothetical case."]]],
  ["irrigation", "Historical case", "Who governs the water downstream?", "Nepalese irrigation systems give a concrete setting for examining authority, maintenance, and mutual dependence.", [
    ["case", "A canal has two ends", "Farmers near the head of a canal receive water first. Farmers downstream depend on upstream choices. Both groups may be needed to maintain the channel. Where do the rules come from, and who has reason to uphold them?"],
    ["evidence", "What was compared", "In her Nobel lecture, Ostrom describes research comparing farmer-managed and government-managed irrigation systems in Nepal. The measures included infrastructure condition, water reaching the tail end, and agricultural productivity. She reports stronger performance among the farmer-managed systems studied."],
    ["limits", "A question for comparison", "The result gives us a case to investigate. To transfer its lesson to a workplace, identify who can change the rules, which contributions are observable, and how the costs of exit differ."]]],
  ["capitalism", "Definition", "What counts as capitalism?", "Competitive exchange and a historical crisis of bourgeois society identify different objects of inquiry.", [
    ["friedman", "Milton Friedman's usage", "Friedman describes competitive capitalism through private enterprise and voluntary market exchange. The definition directs attention to how economic activity is coordinated."],
    ["cutrone", "Chris Cutrone's usage", "In the addendum to his 2018 essay, Cutrone tentatively describes capitalism as a crisis of bourgeois society. The historical diagnosis directs attention to what happens to the promises of freedom and equality as production changes."],
    ["boundary", "Try a boundary case", "Imagine an economy of competing worker-owned firms. It has market exchange and democratic authority within firms. To classify it, first say which features your definition requires."]]],
  ["socialism", "Definition", "Who decides what socialism means?", "Democratic control and freedom from the constraints of wage labor pose distinct institutional questions.", [
    ["dsa", "A democratic socialist account", "The Democratic Socialists of America describe working people governing economic life democratically. Their account allows room for planning and market mechanisms. Ask which decisions move into democratic institutions and how those institutions work."],
    ["cutrone", "A historical question", "Cutrone challenges the identification of socialism with state intervention. Read his diagnosis alongside his question about freedom from work. Which changes would count as overcoming the problem he identifies?"]]],
  ["hayek", "Thinker", "Friedrich A. Hayek", "Begin with dispersed knowledge and the coordination of separate decisions.", [
    ["reading", "Where to begin", "Read section V of The Use of Knowledge in Society. Trace the route from a change in the availability of tin to a decision by someone who has never heard about the original shortage."]]],
  ["cutrone", "Thinker", "Chris Cutrone", "Begin with the relation between capital, labor, and the possibilities that productive abundance opens.", [
    ["reading", "Where to begin", "Read the discussion of the social surplus immediately before the section titled Future in his 2018 essay. Then compare the addendum's account of capitalism with the discussion of statism in his 2020 talk."]]],
  ["ostrom", "Thinker", "Elinor Ostrom", "Begin with people who make and maintain rules for a resource they share.", [
    ["reading", "Where to begin", "Read the comparison of irrigation systems in Nepal in Beyond Markets and States. Who makes contributions, who receives water, and how does a researcher tell whether a system is working?"]]]
];
const hayek = ["F. A. Hayek · The Use of Knowledge in Society", "1945 · section V, tin example", "https://www.econlib.org/library/Essays/hykKnw.html"];
const cutrone = ["Chris Cutrone · The future of socialism", "2018 · discussion before “Future” and addendum", "https://platypus1917.org/2018/04/01/the-future-of-socialism-what-kind-of-illness-is-capitalism/"];
const talk = ["Chris Cutrone · Socialism in the 21st century", "2020 · opening section", "https://platypus1917.org/2020/05/01/socialism-in-the-21st-century/"];
const ostrom = ["Elinor Ostrom · Beyond Markets and States", "2009 Nobel lecture · section on irrigation systems in Nepal", "https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf"];
export const references = {
  prices:[hayek], hayek:[hayek], surplus:[cutrone], cutrone:[cutrone,talk], irrigation:[ostrom], ostrom:[ostrom],
  capitalism:[["Milton Friedman · Capitalism and Freedom", "Chapter I · Economic Freedom and Political Freedom", "https://hobbs4.people.clemson.edu/Friedman%20-%20Ch1%20of%20Capitalism%20and%20Freedom.pdf"],cutrone],
  socialism:[["Democratic Socialists of America · About Us","Organizational statement","https://www.dsausa.org/about-us/"], talk, cutrone]
};
export const relations = [
  ["hayek","argues for","prices"],["cutrone","develops","surplus"],["ostrom","examines","irrigation"],
  ["factory","raises a question about","surplus"],["factory","invites comparison with","irrigation"],
  ["prices","illuminates a constraint in","factory"],["cutrone","offers a reading of","capitalism"],
  ["cutrone","discusses","socialism"],["socialism","shares a boundary case with","capitalism"]
];

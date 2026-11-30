// This page connects the historical, Austrian, and macroeconomics courses.
export function moneyTopic({page,intro,link,entryLink}) {
  const readings=ids=>'<div class="reading-links">'+ids.map(entryLink).join("")+'</div>';
  const routes=[
    ["origins","Why accept it in the first place?","A miller takes an unfamiliar token. Is she expecting another buyer to take it, cancelling a debt, or saving it for a tax payment? Each story suggests a different piece of evidence to look for.",["money-saleability","money-credit-debt","money-state-acceptance"]],
    ["systems","What money can buy under different rules","Compare a purchase in a prisoner-of-war camp, an East German shop that requires a ration card, and a network of businesses extending credit to one another. For each purchase, name the person who can say the payment is insufficient and the rule that lets them do so.",["money-camp-currency","money-rations-and-marks","money-mutual-credit"]],
    ["issuers","Who should have the power to issue it?","Follow Hayek’s proposal for rival currency issuers, Rothbard’s case for commodity money, Milton Friedman’s rule for a public issuer, and Bob Murphy’s account of banking. A rule about the quantity of money still leaves the question of who enforces redemption.",["austrian-money-dispute","friedman-money-rules","murphy-money-mechanics"]],
    ["failure","What happens when a promise breaks?","A shop can keep quoting prices in the old unit even after a bank closes or an issuer stops redeeming its notes. Follow a payment through bank balance sheets, a suspension of gold conversion, and a digital transfer. Record who gets paid in each case.",["bank-balance-sheets","money-gold-window","money-digital-promises"]]
  ];
  page("/topics/money/","Money across the field guide",
    link("/courses/","Courses","crumb")+intro("Topic guide","What makes something money?","A silver coin, a bank deposit, and a debt written on a clay tablet pose different questions. Begin with the job each performed. What set the price, what changed hands, and when would both parties call the debt settled?")+
    '<div class="study-actions">'+link("/courses/money-across-systems/","Start the money course","button")+" "+link("/cards/decks/money-across-systems/","Open the card deck","under")+'</div>'+
    '<nav class="stage-index" aria-label="Money questions">'+routes.map(([id,title])=>link("/topics/money/#"+id,title)).join("")+'</nav>'+
    routes.map(([id,title,question,ids])=>`<section class="pathsection" id="${id}"><h2>${title}</h2><p>${question}</p>${readings(ids)}</section>`).join("")+
    '<section class="assignment"><h2>Try the distinction on payday</h2><p>Your employer offers to pay you in the unit that appears on your rent bill. Your landlord accepts only a bank transfer. Which problem has the employer solved? What further promise would make the payment usable, and whose promise would you trust?</p>'+
    readings(["forms-of-money","money-what-counts","money-design-lab"])+'</section>'+
    '<div class="reading-links">'+link("/courses/money-and-macroeconomics/","Continue to money, employment, and crises")+link("/courses/austrian-economics/#internal-debates","Read the Austrian disputes over banking")+'</div>');
}

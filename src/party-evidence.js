export const massachusetts = {
  id:"massachusetts-disaffiliation", kind:"Historical case",
  title:"Who left whom in Massachusetts?",
  summary:"Follow two committees that claimed to represent the same state party. The break left a paper trail all the way to the federal election regulator.",
  blocks:[
    ["two-accounts","Two accounts of the same organizing dispute","The group now called Liberty Alliance of Massachusetts says its elected committee voted in June 2022 to disaffiliate from the Libertarian National Committee. It describes that decision as protecting its organization from a rival group. Unified Libertarians of Massachusetts gives a different account. It says members called a special election after concluding that the former committee had exceeded its authority. Its account traces the dispute to January, months before the Reno convention. Read both groups’ explanations before deciding which event requires a causal explanation."],
    ["recognition","Follow the filing to the ballot","A December 2024 Federal Election Commission opinion records the earlier association’s October 2022 filing reporting disaffiliation. It also cites a letter from national chair Angela McArdle recognizing Unified Libertarians of Massachusetts. The new affiliate placed Chase Oliver on the Massachusetts presidential ballot. The commission concluded that the new organization qualified as a state party committee for federal campaign-finance purposes. Its opinion answers a narrower question than which organization best represented Massachusetts libertarians."],
    ["consequences","What changed for a member?","Imagine a member who approved of their local organization and also wanted a vote on the national presidential nominee. Before the split those loyalties could point to the same organization. Afterward, the recognized affiliate could send delegates to the national convention, while someone could stay with the former affiliate for its own work. The organizations’ records establish a real exit and its practical cost. To learn whether any particular member followed their committee, you would need that person’s testimony or membership record."]
  ],
  sources:[
    ["Liberty Alliance of Massachusetts · Why is LAMA no longer affiliated with the National Libertarian Party?","Former affiliate’s account of its June 2022 state committee vote","https://www.lpmass.org/why_is_lama_no_longer_affiliated_with_the_national_libertarian_party"],
    ["Unified Libertarians of Massachusetts · About Us","FAQ, “What is this other Libertarian Association?”, account of the special election and change of name","https://lpofma.org/about-us/"],
    ["Federal Election Commission · Advisory Opinion 2024-15","12 December 2024, pp. 1–2 and footnote 2, disaffiliation, national recognition, and Oliver’s ballot appearance","https://www.fec.gov/files/legal/aos/2024-15/2024-15.pdf"]
  ],
  links:["reno-delegates","oliver-and-rectenwald","exit-and-voice"],
  card:{prompt:"Two state organizations claim to speak for the same members. Which evidence should carry more weight when deciding which delegation to seat?",a:"A properly noticed membership vote whose eligibility and appeal rules were published before the dispute.",b:"A continuous authorization from the recognized affiliate, with a process to challenge or replace its elected officers."}
};

export const partyMembership = {
  id:"party-membership-record", kind:"Evidence dispute",
  title:"Did the party lose its members? Read the membership report",
  summary:"Changing the starting month, or changing who counts as a member, changes the story you can tell about the Reno takeover.",
  blocks:[
    ["same-series","Begin with one row on one page","The national committee’s February 2023 report gives a monthly series for members meeting the bylaws’ sustaining-member definition. It records 16,629 in February 2022, 16,254 in May, 16,818 in June, and 15,710 in February 2023. Take May as the baseline and June shows a gain of 564. Compare February with the same month a year later and the loss is 919, about 5.5 percent. Both calculations are reproducible. A claim that the count fell immediately after Reno runs into the June observation, and a claim that the increase persisted runs into the following February."],
    ["new-categories","Decide whether the later number is comparable","The executive director’s spring 2025 dashboard reports total membership of 9,954 and breaks membership down into sustaining and lifetime categories. Before splicing that figure onto the earlier series, check how lifetime members enter each report. A person registered to vote Libertarian, a donor, a lifetime member, a convention delegate, and a podcast listener can represent five different populations. Compare definitions and renewal windows before calculating a multi-year percentage."],
    ["explanations","Read what organizers thought the loss meant","In July 2025 vice chair Paul Darr described deterioration in donations and membership, and proposed recruiting members and candidates. The leadership elected in 2026 later appealed to former members to return and reported renewed growth. These are accounts from people trying to rebuild. To explain the earlier decline, ask for cohorts of new signups, renewals, and exits, and invite former members as well as people who stayed to describe their reasons. An election cycle or an expiring recruitment drive can move a count even if nobody changes their mind about the platform."]
  ],
  sources:[
    ["Libertarian National Committee · February 2023 membership report","March 2023 minutes, appendix I, pp. 95–96, month columns and total BSM row with definitions","https://lp.org/wp-content/uploads/2024/10/LNC-Meeting_2023-03-11-12_FINAL.pdf"],
    ["Libertarian National Committee · Executive director report","May–June 2025 meeting minutes, appendix H, Progress Dashboard, membership and membership breakdown","https://lp.org/wp-content/uploads/LNC-Meeting_2025-05-17-18_FINAL.pdf"],
    ["Paul Darr · July 2025 Vice Chair Report","Sections on the delegate-allocation membership contest and the State of the Libertarian Party","https://news.lp.org/july-2025-vice-chair-report/"],
    ["Libertarian Party · Come Home. Your Party is Back.","McMahon leadership’s membership appeal, its membership definitions, and its stated 2028 goal","https://lp.org/come-home-your-party-is-back/"]
  ],
  links:["reno-delegates","libertarian-vote-record","massachusetts-disaffiliation"],
  card:{prompt:"A party with a shrinking membership can afford one study before redesigning its convention. Which study would guide your decision?",a:"Follow comparable cohorts of members through renewal dates and compare retention before and after the convention.",b:"Interview a sample of leavers, renewers, and new members about when a party decision changed what they did."}
};

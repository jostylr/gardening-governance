import { teaching } from "./syllabus.js";
import { shortlists } from "./shortlists.js";
import { comparisons } from "./compare-readings.js";

// Each section begins at a stable lesson ID. The stored order drives both the
// numbered outline and the reader’s next/previous links.
const courseSections = {
  "libertarians-and-party-power": [
    ["people","Bob Murphy, Tom Woods, and Dave Smith","murphy-money-mechanics"],
    ["reason","Reason and libertarian journalism","reason-and-its-writers"],
    ["reno","Organizing, Reno, and the state affiliates","mises-caucus-project"],
    ["trump-and-the-ticket","Trump and the Libertarian ticket","libertarian-convention-invitation"],
    ["fallout","Testing the bargain and tracing the fallout","ulbricht-and-iran"]
  ],
  "money-across-systems": [
    ["origins","Commodity, credit, and state theories of money","money-what-counts"],
    ["historical-record","Tablets, coins, wampum, tallies, and bills","money-ur-accounts"],
    ["different-systems","Camps, planned economies, and clearing systems","money-camp-currency"],
    ["redemption","Gold, bank deposits, digital money, and design","money-gold-window"]
  ],
  "austrian-economics": [
    ["vienna","Foundations in Vienna","austrian-reading-map"],
    ["calculation-and-knowledge","Mises, Hayek, and economic calculation","mises-praxeology"],
    ["market-process","Cycles, entrepreneurship, and capital","austrian-cycle"],
    ["internal-debates","Rothbard, Hoppe, David Friedman, and their critics","rothbard-rights"],
    ["chicago-and-mainstream","Milton Friedman, Chicago, and mainstream economics","chicago-and-vienna"],
    ["sowell-and-loury","Thomas Sowell and Glenn Loury","sowell-knowledge"],
    ["political-records","Thatcher, Reagan, and Pinochet","thatcher-and-hayek"]
  ],
  "socialist-lineages": [
    ["early-socialists","Owen, Proudhon, and Marx","owen-character"],
    ["power-and-transition","Reform, revolution, democracy, and care","bernstein-revision"],
    ["revising-the-model","Land, bureaucracy, and socialist development","mariategui-land"],
    ["national-roads","German, African, and Chilean paths","godesberg-turn"],
    ["planning-and-beyond","Market socialism, democratic planning, and later revisions","lange-social-dividend"]
  ],
  "communal-experiments": [
    ["industrial","Owen, Godin, and Pullman","commune-comparison"],
    ["membership","Shakers, Amana, and Twin Oaks","shaker-covenant"],
    ["kibbutzim","Kibbutzim, care, reform, and land","kibbutz-equality"],
    ["feminist-anarchism","Goldman and Mujeres Libres","goldman-emancipation"],
    ["kurdish-self-government","Öcalan, Rojava, and women’s institutions","ocalan-confederalism"]
  ]
};

export function courseGuide(entries, {link, label, intro, esc, page, entryLink}) {
  const courseMap = new Map();
  for (const entry of entries) {
    const lesson = entry.lesson;
    if (!lesson) continue;
    if (!courseMap.has(lesson.course_id)) {
      courseMap.set(lesson.course_id, {
        id:lesson.course_id, title:lesson.course_title, summary:lesson.course_summary,
        order:lesson.course_order, lessons:[]
      });
    }
    courseMap.get(lesson.course_id).lessons.push(entry);
  }
  const courses = [...courseMap.values()].sort((a,b)=>a.order-b.order);
  courses.forEach(c=>c.lessons.sort((a,b)=>a.lesson.ordinal-b.lesson.ordinal));
  const lessons = courses.flatMap(c=>c.lessons);
  const courseUrl = c=>"/courses/"+c.id+"/";
  const cardUrl = e=>"/cards/"+e.id+"/";
  const lessonUrl = e=>"/read/"+e.id+"/";
  const courseLabel = c=>"Course "+(c.order+1);
  const tiles = (items, make) => '<div class="catalog">'+items.map(make).join("")+'</div>';
  function tile(href,kicker,title,summary,extra="") {
    return `<article class="tile">${label(kicker)}<h2>${link(href,title)}</h2><p>${esc(summary)}</p>${extra}</article>`;
  }
  const shortNav = tiles(shortlists,s=>tile("/guides/"+s.id+"/",s.points.length+" points",s.title,s.subtitle));
  page("/guides/","Short lists",intro("Curated guides","Four short lists","Choose the kind of question you want to investigate. These selections reflect editorial judgment about the field guide. Their order is a suggested reading order.")+shortNav);
  for (const s of shortlists) {
    page("/guides/"+s.id+"/",s.title,link("/guides/","All short lists","crumb")+intro("Curated guide",s.title,s.subtitle)+
      '<ol class="guide-points">'+s.points.map(([title,text,ids])=>`<li><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="reading-links">${ids.map(entryLink).join("")}</div></li>`).join("")+'</ol>');
  }
  const companionReadings = {
    "austrian-economics":[["/courses/libertarians-and-party-power/","Murphy, Woods, Smith, and the Libertarian Party"],["/topics/money/","Money across the field guide"]],
    "money-and-macroeconomics":[["/topics/money/","Money across the field guide"]],
    "money-across-systems":[["/topics/money/","Money across the field guide"]],
    "libertarians-and-party-power":[["/compare/murphy-woods-smith/","Compare the three public records"],["/courses/austrian-economics/","The Austrian economics readings"]]
  };
  const stages = [
    ["foundations","Ownership and coordination",["systems-and-meanings","governing-work","knowledge-and-coordination","governing-the-commons"]],
    ["institutions","Freedom and public institutions",["liberty-and-flourishing","collective-decisions","money-and-macroeconomics"]],
    ["evidence","Evidence, history, and interpretation",["trade-and-development","institutions-in-transition","historical-stress-tests","reading-political-economy"]],
    ["traditions","Schools of thought and communal experiments",["austrian-economics","socialist-lineages","communal-experiments"]],
    ["inquiries","Political movements and monetary systems",["libertarians-and-party-power","money-across-systems"]]
  ];
  const courseTiles = stages.map(([anchor,heading,ids])=>{
    const group = courses.filter(c=>ids.includes(c.id));
    return `<section id="${anchor}" class="stage"><h2>${esc(heading)}</h2>`+tiles(group,c=>tile(courseUrl(c),courseLabel(c)+" · "+c.lessons.length+" lessons",c.title,c.summary,
      `<small data-course-progress="${esc(c.id)}"></small>`))+"</section>";
  }).join("");
  page("/courses/","Course sequence",intro("Study sequence", "Courses in political economy",
    courses.length+" courses, "+lessons.length+" lessons. Begin with the meanings of capitalism and socialism, or choose a question below. Each course includes primary readings, a card deck, and a closing assignment.")+
    `<div class="study-actions">${link(courseUrl(courses[0]),"Start the first course","button")} ${link("/guides/","Take a shorter route","under")}</div>`+
    '<nav class="stage-index" aria-label="Course groups">'+stages.map(([id,t])=>link("/courses/#"+id,t)).join("")+'</nav>'+courseTiles);
  function exercise(c) {
    const t=teaching[c.id];
    return `<section id="assignment" class="assignment"><h2>Course assignment</h2><p>${esc(t.assignment)}</p><h3>Check your work</h3><p>${esc(t.check)}</p><button class="margin-action" data-margin="assignment">Write a private response</button></section>`;
  }
  function lessonList(items, start) {
    return `<ol class="lesson-list" start="${start}">${items.map(e=>`<li data-lesson-item="${e.id}"><div>${label(e.kind)}<h3>${entryLink(e.id)}</h3><p>${esc(e.summary)}</p></div></li>`).join("")}</ol>`;
  }
  function sequence(c,makeList,base,deck=false) {
    if (!courseSections[c.id]) return (deck ? "" : "<h2>Lesson sequence</h2>")+makeList(c.lessons,1);
    const sections=courseSections[c.id].map(([id,title,first])=>{
      const start=c.lessons.findIndex(e=>e.id===first);
      if (start<0) throw new Error("Missing section opening lesson "+first);
      return {id,title,start};
    });
    const contents=sections.map(s=>link(base+"#"+s.id,s.title)).join("");
    return '<h2>'+ (deck ? 'Deck sections' : 'Course sections') +'</h2><nav class="stage-index" aria-label="Sections">'+contents+'</nav>'+
      sections.map(({id,title,start},i)=>`<section class="stage" id="${id}"><h2>${esc(title)}</h2>${makeList(c.lessons.slice(start,sections[i+1]?.start),start+1)}</section>`).join("");
  }
  function relatedComparisons(readings) {
    const subjects=new Set(readings.map(e=>e.id));
    const matches=comparisons.filter(([, ,sides])=>sides.some(([, ,...refs])=>refs.some(ref=>subjects.has(ref.split("#")[0]))));
    if (!matches.length) return "";
    return '<details class="related-comparisons"><summary>Side-by-side readings</summary><ul>'+matches.map(([id,title])=>"<li>"+link("/compare/"+id+"/",title)+"</li>").join("")+"</ul></details>";
  }
  for(const [i,c] of courses.entries()) {
    const next=courses[i+1];
    const companion=companionReadings[c.id] || [];
    const follow=companion.length ? '<hr><h2>Read alongside</h2><ul>'+companion.map(([href,title])=>"<li>"+link(href,title)+"</li>").join("")+"</ul>" : "";
    page(courseUrl(c),c.title,link("/courses/","Course sequence","crumb")+intro(courseLabel(c)+" · "+c.lessons.length+" lessons",c.title,c.summary)+
      `<div class="course-layout"><div>${sequence(c,lessonList,courseUrl(c))}</div><aside class="side study-side"><h2>Learning goal</h2><p>${esc(teaching[c.id].goal)}</p>
      <a class="button" data-continue="${c.id}" href="${lessonUrl(c.lessons[0])}">Start reading</a><p data-course-progress="${c.id}"></p>${link("/cards/decks/"+c.id+"/","Practice the course cards","under")}${relatedComparisons(c.lessons)}${follow}</aside></div>`+exercise(c)+
      (next?`<p class="continue">${label("Next course")}${link(courseUrl(next),next.title)}</p>`:""));
  }
  function lessonContext(e) {
    if(!e.lesson)return {crumb:link("/library/","Library","crumb"),study:"",footer:""};
    const c=courseMap.get(e.lesson.course_id), n=e.lesson.ordinal, previous=c.lessons[n-1], next=c.lessons[n+1];
    return {
      crumb:`<div class="crumbs">${link("/courses/","Courses")}<span>/</span>${link(courseUrl(c),c.title)}</div>`,
      study:`<h2>In this course</h2><p>Lesson ${n+1} of ${c.lessons.length}</p>${link(cardUrl(e),"Try this lesson’s card","button")}<hr>`,
      footer:`<nav aria-label="Lesson progression" class="progression"><div><button class="secondary" data-complete="${e.id}" data-course="${c.id}" aria-pressed="false">Mark lesson complete</button></div><div class="reading-links">${previous?link(lessonUrl(previous),"Previous · "+previous.title):link(courseUrl(c),"Course outline")}${next?link(lessonUrl(next),"Next · "+next.title):link(courseUrl(c)+"#assignment","Finish with the course assignment")}</div></nav>`
    };
  }
  const deckTiles=tiles(courses,c=>tile("/cards/decks/"+c.id+"/",c.lessons.length+" cards",c.title,teaching[c.id].goal));
  for(const c of courses){
    page("/cards/decks/"+c.id+"/",c.title+" · Cards",link("/cards/","All card decks","crumb")+intro("Practice deck",c.title,"Work through the decisions in sequence, or pick one prompt. You can change your mind and revisit your earlier choices in My Garden.")+
      sequence(c,(items,start)=>`<ol class="lesson-list" start="${start}">`+items.map(e=>`<li><div><h3>${link(cardUrl(e),e.title)}</h3><p>${esc(e.lesson.prompt)}</p></div></li>`).join("")+"</ol>","/cards/decks/"+c.id+"/",true));
    for (const [i,e] of c.lessons.entries()){
      const l=e.lesson,next=c.lessons[i+1],previous=c.lessons[i-1];
      page(cardUrl(e),e.title+" · Decision card",link("/cards/decks/"+c.id+"/",c.title+" · Deck","crumb")+intro("Card "+(i+1)+" of "+c.lessons.length,e.title,l.prompt)+
        `<div class="options"><article>${label("Option A")}<p>${esc(l.option_a)}</p></article><article>${label("Option B")}<p>${esc(l.option_b)}</p></article></div>
        <p>${link(lessonUrl(e),"Read the lesson and inspect its sources","under")}</p>${voteForm(e.id+"-v1")}
        <nav aria-label="Card sequence" class="progression">${previous?link(cardUrl(previous),"Previous card"):link("/cards/decks/"+c.id+"/","Deck contents")}${next?link(cardUrl(next),"Next card · "+next.title):link(courseUrl(c)+"#assignment","Apply these choices in the course assignment")}</nav>`);
    }
  }
  const compareIndex=tiles(comparisons,([id,title,sides])=>tile("/compare/"+id+"/","Comparison",title,sides.map(s=>s[0]).join(" · ")));
  for(const [id,title,sides,task] of comparisons){
    page("/compare/"+id+"/",title,link("/compare/","All comparisons","crumb")+intro("Compare readings",title,"Read each position in its own terms, then apply the comparison to a shared problem.")+
      `<div class="options${sides.length===3?" three-readings":""}">${sides.map(([name,body,...refs])=>`<article><h2>${esc(name)}</h2><p>${esc(body)}</p><div class="reading-links">${refs.map(entryLink).join("")}</div></article>`).join("")}</div><section class="assignment"><h2>Test the distinction</h2><p>${esc(task)}</p></section>`);
  }
  return {courses, lessons, shortNav, deckTiles, lessonContext, compareIndex, relatedComparisons};
}

export function voteForm(id) {
  const choices=["A","B","Both","Neither","Depends","Unsure"];
  return `<noscript>Enable JavaScript to save a private choice in this browser.</noscript><form id="vote" hidden data-pair="${id}"><fieldset><legend>My choice</legend>${choices.map(t=>`<label class="choice"><input type="radio" name="choice" value="${t}" required> ${t}</label>`).join("")}</fieldset><label>Reasons or qualifications <textarea name="reason" rows="2"></textarea></label><button class="button">Save choice</button> <a href="/garden/" class="under">Open My Garden</a></form>`;
}

"use strict";
const one = selector => document.querySelector(selector);
const readerRoute = location.pathname;
const readerTitle = document.title.split(" · ")[0];
const recordKinds = new Set(["choice","comment","question","stop","visit","setting","completion"]);
const validRoute = s => typeof s === "string" && /^\/(?:|garden\/|cards\/(?:[a-z0-9-]+\/|decks\/[a-z0-9-]+\/)?|compare\/(?:[a-z0-9-]+\/)?|(?:courses|guides)\/(?:[a-z0-9-]+\/)?|library\/|paths\/|read\/[a-z0-9-]+\/)(?:#[\w-]+)?$/.test(s);
let database;
let noticeTimer;
function notify(text) {
  const box = one("#notice");
  box.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=>box.textContent="",5000);
}
function openBook() {
  if (!database) database = new Promise((resolve,reject)=>{
    const req = indexedDB.open("gardening-governance",1);
    req.onupgradeneeded = ()=>req.result.createObjectStore("records",{keyPath:"id"});
    req.onsuccess = ()=>resolve(req.result);
    req.onerror = ()=>reject(req.error);
  });
  return database;
}
async function access(mode, action) {
  const db = await openBook();
  return new Promise((resolve,reject)=>{
    const tx = db.transaction("records",mode);
    const request = action(tx.objectStore("records"));
    tx.oncomplete = ()=>resolve(request?.result);
    tx.onabort = tx.onerror = ()=>reject(tx.error);
  });
}
const getAll = ()=>access("readonly",s=>s.getAll());
const put = item=>access("readwrite",s=>s.put(item));
const make = (kind, fields) => ({id:crypto.randomUUID(),kind,at:new Date().toISOString(),title:readerTitle,route:readerRoute,revision:Number(document.body.dataset.revision),...fields});
const handle = fn => async event => {try {await fn(event)} catch(error) {notify("Could not finish: "+error.message)}};
function el(tag,text) {const node=document.createElement(tag); if(text!==undefined) node.textContent=text;return node}
function validate(item) {
  if (!item || !recordKinds.has(item.kind) || !validRoute(item.route) || typeof item.id!=="string" || !item.id || typeof item.title!=="string" || !Number.isFinite(Date.parse(item.at)) || !Number.isInteger(item.revision)) return false;
  if (["question","comment","choice"].includes(item.kind) && typeof item.text!=="string") return false;
  if(item.kind==="choice" && !["A","B","Both","Neither","Depends","Unsure"].includes(item.choice)) return false;
  if(item.kind==="setting" && (item.id!=="record-history" || typeof item.enabled!=="boolean")) return false;
  if(item.kind==="completion" && (!/^[a-z0-9-]+$/.test(item.lessonId) || !/^[a-z0-9-]+$/.test(item.courseId) || item.id!=="complete-"+item.lessonId)) return false;
  if(item.kind==="question" && !["open","answered"].includes(item.status)) return false;
  return true;
}
function download(records) {
  const data = {format:"gardening-governance-reader",schemaVersion:1,exportedAt:new Date().toISOString(),records};
  const a=el("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.download="gardening-governance-notebook.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function openMargin(button, selected) {
  const block = button.closest("section");
  const dlg = el("dialog");dlg.setAttribute("aria-label","Reader margin");
  dlg.innerHTML='<form><h2>In the margin</h2><p></p><blockquote></blockquote><label>Kind<select name="kind"><option value="comment">Comment</option><option value="question">Question</option></select></label><label>Your words<textarea name="text" required rows="4" maxlength="16000"></textarea></label><div class="actions"><button class="button">Save privately</button><button type="button" class="secondary">Cancel</button></div></form>';
  dlg.querySelector("p").textContent=block.querySelector("h2").textContent;
  dlg.querySelector("blockquote").textContent=selected;
  document.body.append(dlg);dlg.showModal();dlg.querySelector("textarea").focus();
  dlg.querySelector('[type="button"]').onclick=()=>dlg.close();
  dlg.onclose=()=>{dlg.remove();button.focus()};
  dlg.querySelector("form").onsubmit=handle(async event=>{
    event.preventDefault();
    const form=event.target;
    const text=form.elements.text.value.trim();
    if(!text) return;
    await put(make(form.elements.kind.value,{route:readerRoute+"#"+block.id,text,quote:selected,status:"open"}));
    dlg.close();await markMargins();notify("Saved in My Garden.");
  });
}
async function markMargins(){
  const buttons=document.querySelectorAll("[data-margin]");
  if(!buttons.length)return;
  const records=await getAll();
  buttons.forEach(b=>{
    const notes=records.filter(r=>["comment","question"].includes(r.kind) && r.route===readerRoute+"#"+b.dataset.margin);
    let container=b.nextElementSibling;
    if(!container?.classList.contains("reader-marks")) {container=el("div");container.className="reader-marks";b.after(container)}
    container.replaceChildren();
    notes.forEach(r=>container.append(el("p",(r.kind==="question"?"Your question · ":"Your comment · ")+r.text)));
  });
}
async function renderGarden(){
  const panel=one("#personal");if(!panel)return;
  const records=(await getAll()).sort((a,b)=>a.at.localeCompare(b.at));
  panel.replaceChildren();
  one("#history").checked=records.find(r=>r.id==="record-history")?.enabled || false;
  for(const [name,kinds,empty] of [["My path",["stop"],"Save a stop from any reading page."],["Margins and questions",["comment","question"],"Write beside a passage to find it here."],["Choices",["choice"],"Consider the two rules on the Cards page."],["Completed lessons",["completion"],"Use Mark lesson complete at the end of a course reading."],["Reading history",["visit"],"Recorded visits appear here when history is enabled."]]){
    const section=el("section");section.className="journal";section.append(el("h2",name));panel.append(section);
    const group=records.filter(r=>kinds.includes(r.kind));if(!group.length){section.append(el("p",empty));continue}
    if(kinds[0]!=="stop")group.reverse();
    const list=el(kinds[0]==="stop"?"ol":"ul");section.append(list);
    for(const r of group){
      const li=el("li");const a=el("a",r.title);a.href=r.route;li.append(a);
      const details=[r.selectedText?r.choice+" · "+r.selectedText:r.choice, r.kind==="question"?r.status+" question":"",r.text].filter(Boolean).join(" · ");
      if(details)li.append(el("div",details));
      if(r.quote)li.append(el("small","Selected passage: "+r.quote));
      li.append(el("small",new Date(r.at).toLocaleString()));
      if(r.kind==="question"){
        const state=el("button",r.status==="open"?"Mark answered":"Reopen");state.className="minor";li.append(state);
        state.onclick=handle(async()=>{await put({...r,status:r.status==="open"?"answered":"open"});await renderGarden()});
      }
      const del=el("button","Remove");del.className="minor";li.append(del);del.onclick=handle(async()=>{if(confirm("Remove this item from your notebook?")){await access("readwrite",s=>s.delete(r.id));await renderGarden()}});
      list.append(li);
    }
  }
}
if(one("#entries")){
  const items=[...document.querySelectorAll("#entries .listing")];
  const pageSize=18;
  let visibleCount=pageSize;
  const apply=()=>{
    const q=one("#search").value.toLowerCase().trim();
    const kind=one("#kind").value, course=one("#course-filter").value;
    let total=0;
    for (const card of items) {
      const matches=(!course || card.dataset.course===course)
        && (kind==="All types" || card.dataset.kind===kind)
        && (card.textContent+" "+card.dataset.search).toLowerCase().includes(q);
      if(matches)total++;
      card.hidden=!matches || total>visibleCount;
    }
    one("#result-count").textContent="Showing "+Math.min(total,visibleCount)+" of "+total+" entries";
    one("#empty").hidden=total>0;
    one("#more-entries").hidden=total<=visibleCount;
  };
  const filter=()=>{visibleCount=pageSize;apply()};
  one("#search").oninput=one("#kind").onchange=one("#course-filter").onchange=filter;
  one("#more-entries").onclick=()=>{visibleCount+=pageSize;apply()};
  apply();
}
async function renderProgress(){
  const button=one("[data-complete]");
  const counters=document.querySelectorAll("[data-course-progress]");
  if(!button && !counters.length)return;
  const completed=(await getAll()).filter(r=>r.kind==="completion");
  const finished=new Set(completed.map(r=>r.lessonId));
  if(button){
    const done=finished.has(button.dataset.complete);
    button.setAttribute("aria-pressed",String(done));
    button.textContent=done?"Completed · mark unread":"Mark lesson complete";
    button.onclick=handle(async()=>{
      const lessonId=button.dataset.complete;
      const id="complete-"+lessonId;
      if(done)await access("readwrite",store=>store.delete(id));
      else await put(make("completion",{id,lessonId,courseId:button.dataset.course}));
      await renderProgress();
    });
  }
  for(const counter of counters){
    const n=completed.filter(r=>r.courseId===counter.dataset.courseProgress).length;
    counter.textContent=n?n+" completed":"";
  }
  const items=[...document.querySelectorAll("[data-lesson-item]")];
  for(const li of items)if(finished.has(li.dataset.lessonItem)){
    const mark=el("span"," · Completed");li.querySelector(".label").append(mark);
  }
  const resume=one("[data-continue]");
  if(resume && items.some(li=>finished.has(li.dataset.lessonItem))){
    const next=items.find(li=>!finished.has(li.dataset.lessonItem));
    resume.href=next?next.querySelector("a").href:"#assignment";
    resume.textContent=next?"Continue reading":"Open course assignment";
  }
}
let selectedPassage, selectedBlock;
document.addEventListener("selectionchange",()=>{
  const sel=getSelection();
  if(!sel?.toString().trim())return;
  selectedPassage=sel.toString().trim().slice(0,2000);
  selectedBlock=sel.anchorNode?.parentElement?.closest("section");
});
document.querySelectorAll("[data-margin]").forEach(b=>b.onclick=()=>{openMargin(b,selectedBlock===b.closest("section")?selectedPassage:"");selectedBlock=null});
if(one(".save-stop"))one(".save-stop").onclick=handle(async()=>{await put(make("stop",{}));notify("Stop added to My Garden.")});
if(one("#vote"))one("#vote").onsubmit=handle(async e=>{
  e.preventDefault();
  const f=e.target;
  const choice=f.elements.choice.value;
  const option=document.querySelectorAll(".options article p")[["A","B"].indexOf(choice)];
  await put(make("choice",{choice,selectedText:option?.textContent || "",text:f.elements.reason.value.trim(),pairId:f.dataset.pair}));
  notify("Choice saved in My Garden.");
});
if(one("#vote"))one("#vote").hidden=false;
if(one("#personal")){
  one("#history").onchange=handle(async e=>{await put(make("setting",{id:"record-history",enabled:e.target.checked}));notify("History setting saved.")});
  one("#backup").onclick=handle(async()=>download(await getAll()));
  one("#restore").onchange=handle(async e=>{
    const f=e.target.files[0];e.target.value="";if(!f)return;
    if(f.size>20_000_000)throw Error("File exceeds the 20 MB pilot limit.");
    const data=JSON.parse(await f.text());
    if(data.format!=="gardening-governance-reader" || data.schemaVersion!==1 || !Array.isArray(data.records) || !data.records.every(validate) || new Set(data.records.map(r=>r.id)).size!==data.records.length)throw Error("Unrecognized notebook or invalid record.");
    const seen=new Map((await getAll()).map(r=>[r.id,r]));
    const fresh=data.records.filter(r=>!seen.has(r.id));
    const conflicts=data.records.filter(r=>seen.has(r.id)&&JSON.stringify(seen.get(r.id))!==JSON.stringify(r));
    if(!confirm("Import "+fresh.length+" new items? Existing items are kept, including "+conflicts.length+" with differing copies."))return;
    await access("readwrite",store=>{for(const r of fresh)store.add(r)});
    one("#import-result").textContent=fresh.length+" imported. "+conflicts.length+" differing copies retained in the backup file.";await renderGarden();
  });
}
handle(async()=>{
  if(readerRoute.startsWith("/read/")){
    if((await access("readonly",s=>s.get("record-history")))?.enabled)await put(make("visit",{}));
  }
  await markMargins();
  if(one("#vote")){
    const last=(await getAll()).filter(r=>r.kind==="choice"&&r.pairId===one("#vote").dataset.pair).sort((a,b)=>b.at.localeCompare(a.at))[0];
    if(last){one("#vote").elements.choice.value=last.choice;one("#vote").elements.reason.value=last.text}
  }
  await renderProgress();
  await renderGarden();
})();

import {openGarden,readGarden} from "./content.js";

export function exportEntry(db,id){
  const entry=readGarden(db).find(e=>e.id===id);
  if(!entry)throw Error("Unknown entry ID: "+id);
  const {title,summary,revision,blocks,sources}=entry;
  return {id,title,summary,revision,blocks:blocks.map(({id,title,body})=>({id,title,body})),sources:sources.map(({work,locator,url})=>({work,locator,url}))};
}
const filled=s=>typeof s==="string" && s.trim().length>0;
export function applyEntry(db,edit){
  if(!edit || !filled(edit.title) || !filled(edit.summary) || !Number.isInteger(edit.revision) || !Array.isArray(edit.blocks) || !edit.blocks.length || !Array.isArray(edit.sources))throw Error("Supply a complete exported entry.");
  if(!edit.blocks.every(b=>b && /^[a-z][a-z0-9-]*$/.test(b.id) && filled(b.title) && filled(b.body)) || new Set(edit.blocks.map(b=>b.id)).size!==edit.blocks.length)throw Error("Each block needs a unique stable ID, heading, and text.");
  if(!edit.sources.every(s=>s && filled(s.work) && filled(s.locator) && ["http:","https:"].includes(new URL(s.url).protocol)))throw Error("Supply a work, locator, and web URL for each source.");
  return db.transaction(()=>{
    const before=exportEntry(db,edit.id);
    if(before.revision!==edit.revision)throw Error("This entry has changed. Export a fresh copy and reconcile your edits.");
    db.query("UPDATE entry SET title=?, summary=?, revision=revision+1 WHERE id=?").run(edit.title,edit.summary,edit.id);
    db.query("DELETE FROM block WHERE entry_id=?").run(edit.id);
    edit.blocks.forEach((b,i)=>db.query("INSERT INTO block VALUES(?,?,?,?,?)").run(edit.id,b.id,i,b.title,b.body));
    db.query("DELETE FROM citation WHERE entry_id=?").run(edit.id);
    edit.sources.forEach((s,i)=>db.query("INSERT INTO citation VALUES(?,?,?,?,?)").run(edit.id,i,s.work,s.locator,s.url));
    return edit.revision+1;
  }).immediate();
}
if(import.meta.main){
  const [action,arg]=process.argv.slice(2), db=openGarden();
  try {
    if(action==="show")console.log(JSON.stringify(exportEntry(db,arg),null,2));
    else if(action==="apply")console.log("Saved revision",applyEntry(db,await Bun.file(arg).json()));
    else throw Error("Use show ENTRY_ID or apply FILE.json.");
  }catch(error){console.error(error.message);process.exitCode=1}finally{db.close()}
}

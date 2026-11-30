import { Database } from "bun:sqlite";
import {closeSync, existsSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, writeFileSync} from "node:fs";
import {join} from "node:path";

const kinds = new Set(["Note","Comment","Question","Correction","Source to find"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function notebook(dir="notes") {
  mkdirSync(dir,{recursive:true,mode:0o700});
  const inbox=join(dir,"to-deal-with.md"), archive=join(dir,"handled.md");
  const mutex=new Database(join(dir,".writer.sqlite"),{create:true});
  mutex.exec("PRAGMA busy_timeout=5000");
  function flush(path,data,mode){
    const fd=openSync(path,mode,0o600);
    try {writeFileSync(fd,data);fsyncSync(fd)} finally{closeSync(fd)}
  }
  function entries(path){return readFileSync(path,"utf8").split(/(?=^## [0-9a-f-]{36} · )/m)}
  function contains(rows,id){return rows.find(row=>row.startsWith("## "+id+" · "))}
  mutex.transaction(()=>{
    if(!existsSync(inbox))flush(inbox,"# To deal with\n\n","wx");
    if(!existsSync(archive))flush(archive,"# Handled\n\n","wx");
  }).immediate();
  const save=mutex.transaction(n=>{
    if(!uuid.test(n.id)||!kinds.has(n.kind)||typeof n.body!=="string"||!n.body.trim()||n.body.length>16000||typeof n.route!=="string"||!/^\/[a-z0-9/-]*(#[\w-]+)?$/.test(n.route)||!Number.isInteger(n.revision)||typeof n.quote!=="string"||n.quote.length>2000)throw Error("Invalid note.");
    if(contains(entries(inbox),n.id)||contains(entries(archive),n.id))return n.id;
    const indent=s=>s.trim().split(/\r?\n/).map(line=>"    "+line).join("\n");
    let row="## "+n.id+" · "+n.kind+"\n\n- Recorded: "+new Date().toISOString()+"\n- Target: "+n.route+"\n- Revision: "+n.revision+"\n";
    if(n.quote)row+="\nSelected passage\n\n"+indent(n.quote)+"\n";
    row+="\n"+indent(n.body)+"\n\n";
    flush(inbox,row,"a");return n.id;
  });
  const handle=mutex.transaction((id,resolution)=>{
    if(!uuid.test(id)||!resolution?.trim())throw Error("Supply the note ID and a resolution.");
    const rows=entries(inbox), row=contains(rows,id), archived=contains(entries(archive),id);
    if(!row){if(archived)return;throw Error("Note ID was not found.")}
    if(archived && !archived.startsWith(row.trimEnd()+"\n\n- Handled:"))throw Error("The inbox and archive versions differ. Reconcile them manually.");
    if(!archived)flush(archive,row.trimEnd()+"\n\n- Handled: "+new Date().toISOString()+"\n- Resolution: "+resolution.replace(/\s+/g," ").trim()+"\n\n","a");
    const replacement=join(dir,".inbox-"+crypto.randomUUID()+".tmp");
    flush(replacement,rows.filter(e=>e!==row).join(""),"wx");renameSync(replacement,inbox);
  });
  return {save:n=>save.immediate(n),handle:(id,res)=>handle.immediate(id,res),close:()=>mutex.close()};
}

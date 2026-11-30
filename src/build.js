import {copyFileSync,mkdirSync,writeFileSync} from "node:fs";
import {join} from "node:path";
import {openGarden,readGarden} from "./content.js";
import {renderPages} from "./render.js";

export const assets=["style.css","reader.js","irrigation.webp"];
export function build(db,dir="docs"){
  const pages=renderPages(readGarden(db));
  for(const [route,html] of pages){
    const folder=join(dir,route);mkdirSync(folder,{recursive:true});writeFileSync(join(folder,"index.html"),html);
  }
  mkdirSync(join(dir,"assets"),{recursive:true});
  for(const file of assets)copyFileSync(join("assets",file),join(dir,"assets",file));
  writeFileSync(join(dir,"CNAME"),"garden.jostylr.com\n");
  writeFileSync(join(dir,".nojekyll"),"");
  return pages.size;
}
if(import.meta.main){
  const db=openGarden();
  try{console.log("Built",build(db),"pages in docs/")}finally{db.close()}
}

import {openGarden,readGarden} from "./content.js";
import {renderPages} from "./render.js";
import {assets} from "./build.js";
import {notebook} from "./notebook.js";
const db=openGarden(), book=notebook(),token=crypto.randomUUID();
const port=Number(process.env.PORT || 4173);
const panel=`<button id="author-open" data-token="${token}">Author notebook</button><aside id="author-panel" aria-label="Local author notebook" hidden><header><h2>Author notebook</h2><button class="minor close-author">Close</button></header><p>Local editorial notes</p><output></output><blockquote></blockquote><button class="secondary attach-author">Attach current passage</button><form><label>Kind<select name="kind"><option>Note</option><option>Comment</option><option>Question</option><option>Correction</option><option>Source to find</option></select></label><label>Working note<textarea name="body" rows="6" required maxlength="16000"></textarea></label><button class="button" type="submit">Save to notebook</button></form><p role="status"></p></aside><script src="/__author/author.js" defer></script>`;
let renderedVersion, pages;
function releasePages(){
  const version=db.query("PRAGMA data_version").get().data_version;
  if(version!==renderedVersion){
    pages=db.transaction(()=>renderPages(readGarden(db)))();
    renderedVersion=version;
  }
  return pages;
}
const server=Bun.serve({hostname:"127.0.0.1",port,maxRequestBodySize:100000,async fetch(req){
  const u=new URL(req.url);
  if(u.host!=="127.0.0.1:"+port && u.host!=="localhost:"+port)return new Response("Unknown host",{status:403});
  if(req.method==="POST" && u.pathname==="/__author/notes"){
    if(req.headers.get("origin")!==u.origin || req.headers.get("X-Author-Token")!==token)return new Response("Forbidden",{status:403});
    try{const note=await req.json();return Response.json({id:book.save(note)})}catch(e){return new Response(e.message,{status:400})}
  }
  if(req.method!=="GET" && req.method!=="HEAD")return new Response("Method not allowed",{status:405});
  const path=u.pathname;
  if(assets.some(a=>path==="/assets/"+a))return new Response(Bun.file("."+path));
  if(["/__author/author.js","/__author/author.css"].includes(path))return new Response(Bun.file("src/"+path.split("/").pop()));
  const pages=releasePages();
  if(!path.endsWith("/") && pages.has(path+"/"))return Response.redirect(u.origin+path+"/"+u.search,308);
  const html=pages.get(path);
  if(!html)return new Response("Page not found",{status:404});
  return new Response(html.replace("</head>",'<link rel="stylesheet" href="/__author/author.css"></head>').replace("</body>",panel+"</body>"),{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}});
}});
console.log("Gardening Governance:",server.url.href);

(()=>{
  const launch=document.querySelector("#author-open");
  const panel=document.querySelector("#author-panel");
  const form=panel.querySelector("form");
  const target=panel.querySelector("output");
  const message=panel.querySelector('[role="status"]');
  const storage="gg-author-draft";
  const here=()=>({id:crypto.randomUUID(),route:location.pathname+location.hash,revision:Number(document.body.dataset.revision),quote:"",body:"",kind:"Note"});
  let draft=here();
  try{draft=JSON.parse(sessionStorage.getItem(storage))||draft}catch{}
  const remember=()=>sessionStorage.setItem(storage,JSON.stringify(draft));
  function show(){
    target.textContent=draft.route+" · rev "+draft.revision;
    panel.querySelector("blockquote").textContent=draft.quote;
    form.elements.kind.value=draft.kind;form.elements.body.value=draft.body;
  }
  function open(visible){
    panel.hidden=!visible;launch.hidden=visible;document.body.classList.toggle("author-visible",visible);
    sessionStorage.setItem("gg-author-open",visible?"1":"0");
  }
  function capture(){
    const selection=getSelection();
    const p=selection?.anchorNode?.parentElement;
    const block=p?.closest("main section[id]");
    const quote=p?.closest("main")?selection.toString().trim().slice(0,2000):"";
    draft.route=location.pathname+(block?"#"+block.id:location.hash);
    draft.revision=Number(document.body.dataset.revision);draft.quote=quote;
    remember();show();
  }
  launch.onmousedown=e=>e.preventDefault();
  launch.onclick=()=>{if(!draft.body.trim())capture();open(true);form.elements.body.focus()};
  panel.querySelector(".close-author").onclick=()=>{open(false);launch.focus()};
  const attach=panel.querySelector(".attach-author");
  attach.onmousedown=e=>e.preventDefault();
  attach.onclick=capture;
  form.oninput=()=>{draft.kind=form.elements.kind.value;draft.body=form.elements.body.value;remember()};
  form.onsubmit=async event=>{
    event.preventDefault();if(!draft.body.trim())return;
    const submit=form.querySelector('[type="submit"]');submit.disabled=true;
    try{
      const res=await fetch("/__author/notes",{method:"POST",headers:{"Content-Type":"application/json","X-Author-Token":launch.dataset.token},body:JSON.stringify(draft)});
      if(!res.ok)throw Error("Could not save the note. Your draft is still here.");
      draft=here();remember();show();message.textContent="Saved to to-deal-with.md.";form.elements.body.focus();
    }catch(e){message.textContent=e.message}finally{submit.disabled=false}
  };
  if(!draft.body.trim())draft=here();
  show();open(sessionStorage.getItem("gg-author-open")==="1");
})();

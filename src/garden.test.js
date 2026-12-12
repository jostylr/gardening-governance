import {expect,test} from "bun:test";
import {mkdtempSync,readFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {build} from "./build.js";
import {openGarden,readGarden} from "./content.js";
import {applyEntry,exportEntry} from "./edit.js";
import {renderPages} from "./render.js";
import {notebook} from "./notebook.js";

test("Shared links resolve in static output and private author controls stay local",()=>{
  const dir=mkdtempSync(join(tmpdir(),"garden-build-")), db=openGarden(":memory:");
  try{
    const pages=renderPages(readGarden(db));expect(build(db,dir)).toBe(pages.size);
    expect(readFileSync(join(dir,"CNAME"),"utf8")).toBe("garden.jostylr.com\n");
    expect(readFileSync(join(dir,".nojekyll"),"utf8")).toBe("");
    for(const [route,html] of pages){
      expect(readFileSync(join(dir,route,"index.html"),"utf8")).toBe(html);
      expect(html).not.toMatch(/__author|to-deal-with\.md|author-panel/);
      const anchors=Array.from(html.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
      expect(new Set(anchors).size).toBe(anchors.length);
      for(const [,href] of html.matchAll(/href="(\/[^"]*)"/g)){
        const [path,anchor]=href.split("#");if(path.startsWith("/assets/"))continue;
        expect(pages.has(path)).toBe(true);
        if(anchor)expect(pages.get(path)).toContain('id="'+anchor+'"');
      }
    }
  }finally{db.close();rmSync(dir,{recursive:true,force:true})}
});
test("Editing survives restart, updates markup, and rejects stale revisions",()=>{
  const dir=mkdtempSync(join(tmpdir(),"garden-edit-")), file=join(dir,"test.sqlite");
  let db=openGarden(file);
  try{
    const edit=exportEntry(db,"prices");edit.blocks[0].body="A revised <passage>.";
    expect(applyEntry(db,edit)).toBe(edit.revision+1);expect(()=>applyEntry(db,edit)).toThrow("changed");
    db.close();db=openGarden(file);
    expect(renderPages(readGarden(db)).get("/read/prices/")).toContain("A revised &lt;passage&gt;.");
  }finally{db.close();rmSync(dir,{recursive:true,force:true})}
});
test("Notes keep their passage, ignore retries, and archive with the resolution",()=>{
  const dir=mkdtempSync(join(tmpdir(),"garden-notes-")), book=notebook(dir);
  try{
    const n={id:crypto.randomUUID(),kind:"Question",route:"/read/prices/#tin",revision:1,quote:"A shortage",body:"Compare the source."};
    book.save(n);book.save(n);
    expect(readFileSync(join(dir,"to-deal-with.md"),"utf8").split(n.id)).toHaveLength(2);
    book.handle(n.id,"Linked the cited passage.");book.handle(n.id,"Retry");book.save(n);
    const handled=readFileSync(join(dir,"handled.md"),"utf8");
    expect(handled).toContain(n.body);expect(handled).toContain(n.route);expect(handled).toContain("Linked the cited passage.");
    expect(handled.split(n.id)).toHaveLength(2);
    expect(readFileSync(join(dir,"to-deal-with.md"),"utf8")).not.toContain(n.id);
  }finally{book.close();rmSync(dir,{recursive:true,force:true})}
});

test("The curriculum upgrade preserves an edited pilot database and installs complete decks once",()=>{
  const dir=mkdtempSync(join(tmpdir(),"garden-upgrade-")), file=join(dir,"pilot.sqlite");
  let db=openGarden(file);
  try {
    const revised=exportEntry(db,"prices");
    revised.summary="An author's existing local revision.";
    applyEntry(db,revised);
    // Reconstruct the old schema and its nine entries, then run normal startup twice.
    db.exec(`DELETE FROM relation WHERE subject IN (SELECT entry_id FROM lesson) OR object IN (SELECT entry_id FROM lesson);
      DELETE FROM block WHERE entry_id IN (SELECT entry_id FROM lesson);
      DELETE FROM citation WHERE entry_id IN (SELECT entry_id FROM lesson);
      CREATE TEMP TABLE old_lessons AS SELECT entry_id FROM lesson;
      DROP TABLE lesson; DROP TABLE course; DELETE FROM entry WHERE id IN (SELECT entry_id FROM old_lessons);
      PRAGMA user_version=1;`);
    db.close();db=openGarden(file);
    expect(exportEntry(db,"prices").summary).toBe(revised.summary);
    expect(exportEntry(db,"prices").revision).toBe(revised.revision+1);
    const lessons=readGarden(db).filter(e=>e.lesson);
    const pages=renderPages(readGarden(db));
    const pairs=new Set();
    for(const e of lessons){
      const {prompt,option_a,option_b}=e.lesson;
      expect(prompt.trim().length).toBeGreaterThan(10);
      expect(option_a).not.toBe(option_b);
      expect(e.sources.every(s=>s.locator && /^https?:\/\//.test(s.url))).toBe(true);
      expect(e.sources.length).toBeGreaterThan(0);
      const id=e.id+"-v1";pairs.add(id);
      expect(pages.get("/cards/"+e.id+"/")).toContain('data-pair="'+id+'"');
    }
    expect(pairs.size).toBe(lessons.length);
    expect(pages.get("/cards/")).toContain('data-pair="factory-hours-v1"');
    expect(db.query("PRAGMA foreign_key_check").all()).toEqual([]);
    db.close();db=openGarden(file);
    expect(db.query("SELECT count(*) AS n FROM lesson").get().n).toBe(lessons.length);
  }finally{db.close();rmSync(dir,{recursive:true,force:true})}
});

test("The reading review refreshes untouched material once and preserves local revisions and cards",()=>{
  const dir=mkdtempSync(join(tmpdir(),"garden-review-")), file=join(dir,"existing.sqlite");
  let db=openGarden(file);
  try {
    const reviewed=exportEntry(db,"bohm-marx-exchange");
    expect(reviewed.blocks.map(b=>b.id)).toContain("calculation");
    const cards=db.query("SELECT * FROM lesson ORDER BY entry_id").all();
    db.exec(`DELETE FROM block WHERE entry_id='bohm-marx-exchange' AND id IN ('calculation','prices','inputs');
      DELETE FROM citation WHERE entry_id='bohm-marx-exchange' AND ordinal=0;
      UPDATE citation SET url='https://example.org/old' WHERE entry_id='prices';
      UPDATE entry SET revision=1;
      PRAGMA user_version=4;`);
    const stale=exportEntry(db,"bohm-marx-exchange");
    const local=exportEntry(db,"pullman-strike");
    local.blocks[0].body="My interpretation of the strike.";
    local.sources[0].locator="My annotated copy.";
    local.revision=applyEntry(db,local);
    for(let i=0;i<2;i++){
      db.close();db=openGarden(file);
      expect(exportEntry(db,"pullman-strike")).toEqual(local);
      expect(exportEntry(db,"bohm-marx-exchange")).toEqual(reviewed);
      expect(exportEntry(db,"prices").sources[0].url).toContain("econlib.org");
      expect(exportEntry(db,"marx-surplus").revision).toBe(1);
      expect(db.query("SELECT * FROM lesson ORDER BY entry_id").all()).toEqual(cards);
      expect(()=>applyEntry(db,stale)).toThrow("changed");
      expect(db.query("PRAGMA foreign_key_check").all()).toEqual([]);
    }
  } finally {db.close();rmSync(dir,{recursive:true,force:true})}
});

// Reopen an installation from each release through the same entry point as the local server.
for (const [oldVersion,existingCourses,editedId] of [[2,11,"economic-calculation"],[3,14,"hayek-knowledge"]]) {
  test(`Version ${oldVersion} keeps edited lessons and installs complete new courses once`,()=>{
    const dir=mkdtempSync(join(tmpdir(),"garden-courses-upgrade-")), file=join(dir,"existing.sqlite");
    let db=openGarden(file);
    try {
      const expectedDecks=db.query(`SELECT c.id, count(*) AS n FROM lesson l JOIN course c ON c.id=l.course_id
        WHERE c.ordinal >= ? GROUP BY c.id ORDER BY c.id`).all(existingCourses);
      expect(expectedDecks.map(c=>c.id)).toContain("money-across-systems");
      expect(expectedDecks.map(c=>c.id)).toContain("libertarians-and-party-power");
      expect(expectedDecks.length).toBe(oldVersion===2 ? 5 : 2);
      db.query(`CREATE TEMP TABLE later_entries AS SELECT l.entry_id FROM lesson l
        JOIN course c ON c.id=l.course_id WHERE c.ordinal >= ?`).run(existingCourses);
      db.exec(`DELETE FROM relation WHERE subject IN later_entries OR object IN later_entries;
        DELETE FROM block WHERE entry_id IN later_entries;
        DELETE FROM citation WHERE entry_id IN later_entries;
        DELETE FROM lesson WHERE entry_id IN later_entries;
        DELETE FROM entry WHERE id IN later_entries;`);
      db.query("DELETE FROM course WHERE ordinal >= ?").run(existingCourses);
      db.exec("PRAGMA user_version="+oldVersion);
      const originalCourses=db.query("SELECT * FROM course ORDER BY ordinal").all();
      expect(originalCourses.length).toBe(existingCourses);
      const originalCard=db.query("SELECT * FROM lesson WHERE entry_id=?").get(editedId);
      const edited=exportEntry(db,editedId);
      edited.blocks[0].body="My local reading of the original argument.";
      edited.sources[0].locator="Page numbers from my own annotated edition.";
      edited.revision=applyEntry(db,edited);
      for(let startup=0;startup<2;startup++) {
        db.close();
        db=openGarden(file);
        expect(db.query("PRAGMA user_version").get().user_version).toBe(5);
        expect(db.query("PRAGMA foreign_key_check").all()).toEqual([]);
        expect(db.query("SELECT * FROM course WHERE ordinal < ? ORDER BY ordinal").all(existingCourses)).toEqual(originalCourses);
        expect(db.query("SELECT * FROM lesson WHERE entry_id=?").get(editedId)).toEqual(originalCard);
        expect(exportEntry(db,editedId)).toEqual(edited);
        expect(db.query(`SELECT c.id, count(*) AS n FROM lesson l JOIN course c ON c.id=l.course_id
          WHERE c.ordinal >= ? GROUP BY c.id ORDER BY c.id`).all(existingCourses)).toEqual(expectedDecks);
      }
      const pages=renderPages(readGarden(db));
      for(const {id} of expectedDecks) {
        expect(pages.get("/courses/")).toContain(`href="/courses/${id}/"`);
        expect(pages.get(`/courses/${id}/`)).toContain(`href="/cards/decks/${id}/"`);
      }
    } finally {db.close();rmSync(dir,{recursive:true,force:true})}
  });
}

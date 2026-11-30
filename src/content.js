import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { foundationCourses, specialistCourses, inquiryCourses } from "./curriculum.js";
import { entries, references, relations } from "./seed.js";

function installCourses(db,courses,firstOrdinal) {
  const insert = db.query("INSERT INTO entry(id,kind,title,summary) VALUES(?,?,?,?)");
  for (const [index,c] of courses.entries()) {
    db.query("INSERT INTO course VALUES(?,?,?,?)").run(c.id,firstOrdinal+index,c.title,c.summary);
    for (const [ordinal,l] of c.lessons.entries()) {
      insert.run(l.id,l.kind,l.title,l.summary);
      l.blocks.forEach(([key,title,body],i) => db.query("INSERT INTO block VALUES(?,?,?,?,?)").run(l.id,key,i,title,body));
      l.sources.forEach((ref,i) => db.query("INSERT INTO citation VALUES(?,?,?,?,?)").run(l.id,i,...ref));
      db.query("INSERT INTO lesson VALUES(?,?,?,?,?,?)").run(l.id,c.id,ordinal,l.card.prompt,l.card.a,l.card.b);
    }
  }
  for (const c of courses) for (const l of c.lessons) {
    for (const id of new Set(l.links)) db.query("INSERT INTO relation VALUES(?,?,?)").run(l.id,"read alongside",id);
  }
}

export function openGarden(path = "db/garden.sqlite") {
  if (path === "db/garden.sqlite") mkdirSync("db", { recursive: true });
  const db = new Database(path, {create:true});
  db.exec("PRAGMA foreign_keys = ON; PRAGMA busy_timeout=5000");
  db.transaction(() => {
    if (db.query("PRAGMA user_version").get().user_version !== 0) return;
    db.exec(`
      CREATE TABLE entry (id TEXT PRIMARY KEY, kind TEXT NOT NULL, title TEXT NOT NULL, summary TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1);
      CREATE TABLE block (entry_id TEXT REFERENCES entry, id TEXT, ordinal INTEGER, title TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(entry_id,id));
      CREATE TABLE citation (entry_id TEXT REFERENCES entry, ordinal INTEGER, work TEXT NOT NULL, locator TEXT NOT NULL, url TEXT NOT NULL, PRIMARY KEY(entry_id,ordinal));
      CREATE TABLE relation (subject TEXT REFERENCES entry, predicate TEXT, object TEXT REFERENCES entry, PRIMARY KEY(subject,predicate,object));
    `);
    for (const [id,kind,title,summary,blocks] of entries) {
      db.query("INSERT INTO entry(id,kind,title,summary) VALUES(?,?,?,?)").run(id,kind,title,summary);
      blocks.forEach(([key,heading,body], i) => db.query("INSERT INTO block VALUES(?,?,?,?,?)").run(id,key,i,heading,body));
      (references[id] || []).forEach((ref,i) => db.query("INSERT INTO citation VALUES(?,?,?,?,?)").run(id,i,...ref));
    }
    for(const edge of relations) db.query("INSERT INTO relation VALUES(?,?,?)").run(...edge);
    db.exec("PRAGMA user_version = 1");
  }).immediate();
  db.transaction(() => {
    if (db.query("PRAGMA user_version").get().user_version !== 1) return;
    db.exec(`
      CREATE TABLE course (id TEXT PRIMARY KEY, ordinal INTEGER NOT NULL UNIQUE, title TEXT NOT NULL, summary TEXT NOT NULL);
      CREATE TABLE lesson (entry_id TEXT PRIMARY KEY REFERENCES entry, course_id TEXT NOT NULL REFERENCES course, ordinal INTEGER NOT NULL,
        prompt TEXT NOT NULL, option_a TEXT NOT NULL, option_b TEXT NOT NULL, UNIQUE(course_id, ordinal));
    `);
    installCourses(db,foundationCourses,0);
    db.exec("PRAGMA user_version = 2");
  }).immediate();
  db.transaction(() => {
    if (db.query("PRAGMA user_version").get().user_version !== 2) return;
    const {next} = db.query("SELECT coalesce(max(ordinal), -1) + 1 AS next FROM course").get();
    installCourses(db,specialistCourses,next);
    db.query(`UPDATE citation SET url=?
      WHERE url=? AND work=? AND locator=? AND entry_id IN (SELECT id FROM entry WHERE revision=1)`)
      .run("https://www.marxists.org/reference/archive/bernstein/works/1899/evsoc/ch03-2.htm",
        "https://www.marxists.org/reference/archive/bernstein/works/1899/evsoc/ch03-3.htm",
        "Eduard Bernstein, Evolutionary Socialism", "1899, chapter III(c), Democracy and Socialism");
    db.exec("PRAGMA user_version = 3");
  }).immediate();
  db.transaction(() => {
    if (db.query("PRAGMA user_version").get().user_version !== 3) return;
    const {next} = db.query("SELECT coalesce(max(ordinal), -1) + 1 AS next FROM course").get();
    installCourses(db,inquiryCourses,next);
    db.exec("PRAGMA user_version = 4");
  }).immediate();
  return db;
}
export function readGarden(db) {
  const courseLessons = new Map(db.query(`
    SELECT lesson.*, course.title AS course_title, course.summary AS course_summary, course.ordinal AS course_order
    FROM lesson JOIN course ON course.id=lesson.course_id
  `).all().map(l=>[l.entry_id,l]));
  return db.query("SELECT * FROM entry ORDER BY rowid").all().map(entry => ({
    ...entry,
    lesson: courseLessons.get(entry.id),
    blocks: db.query("SELECT * FROM block WHERE entry_id=? ORDER BY ordinal").all(entry.id),
    sources: db.query("SELECT * FROM citation WHERE entry_id=? ORDER BY ordinal").all(entry.id),
    related: db.query("SELECT subject,predicate,object FROM relation WHERE subject=? OR object=? ORDER BY rowid").all(entry.id,entry.id)
  }));
}

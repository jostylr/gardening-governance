# Gardening Governance

*Design and development brief · 29 November 2026 · Proposed home: `garden.jostylr.com`*

**How should people organize their lives, individually and together?** Start with a question that makes the stakes tangible. Suppose a factory can produce the same goods in half the working time. Who decides whether the gain becomes shorter hours, lower prices, higher returns, or fewer jobs? A reader should be able to follow any one of those answers into an account of ownership, an argument about freedom, a historical comparison, and a question of their own.

Build the first edition around the contested meanings of *socialism* and *capitalism*. Give every consequential assertion an address, every attribution a passage a reader can inspect, and every reader a private place to think. Bun will turn a locally authored SQLite database into a static website. The same pages, viewed locally by the author, will carry a writing sidebar that can capture unfinished work exactly where it arises.

**Contents**

1. [Scope and editorial method](#scope-and-editorial-method)
2. [A worked editorial example](#a-worked-editorial-example)
3. [Reading, comparing, and choosing](#reading-comparing-and-choosing)
4. [My Garden, margins, and paths](#my-garden-margins-and-paths)
5. [Content model and data schema](#content-model-and-data-schema)
6. [Local development and static publishing](#local-development-and-static-publishing)
7. [The author's sidebar and notebook](#the-authors-sidebar-and-notebook)
8. [Portability, privacy, and PondMind](#portability-privacy-and-pondmind)
9. [Delivery phases and acceptance tests](#delivery-phases-and-acceptance-tests)
10. [Decisions and open questions](#decisions-and-open-questions)

## Scope and editorial method

Include economics, political power, institutional arrangements, ethics, and human flourishing. A proposed topic belongs when an editor can name the question about how people live and draw the connection. Individualism can lead from freedom of association to the obligations of friendship and the meaning of a good life. Climate change can enter through the distribution of flood risk, collective action, discounting future harms, or responsibility for adaptation. Put the physical estimate on a cited evidence page and carry its uncertainty through to the policy argument. Flat-earth debates fall outside the remit.

The basic editorial unit is a **proposition** that someone could examine and qualify. “Capitalism is exploitative” can open an essay. Its component questions deserve individual pages. What makes an exchange voluntary? Can an exchange be exploitative when both parties benefit? What does ownership entitle a person to decide? Keep the larger argument visible when a reader follows a component. Splitting a claim is worthwhile when a reader could accept one part while disputing another.

### A common set of questions for each perspective

| Ask in the same terms of each perspective | Record on the page |
| --- | --- |
| What do its proponents mean by socialism and by capitalism? | Two independently sourced definitions, speaker, work, date, and scope. Show who uses each sense, a boundary case, and any change of meaning across works. |
| What arrangement would count? | Who owns which assets, controls investment, sets terms of work, bears losses, chooses leaders, and can change the rules. Distinguish what a writer specifies from what remains open. |
| What is worth achieving? | The account of freedom, justice, prosperity, agency, or flourishing. Ask whose experience counts and how proponents would recognize improvement. |
| Which examples do proponents claim? | A favorable case, a failure they acknowledge, a promising start followed by deterioration, and a disputed classification, wherever documented. Give dates, criteria, and the proponent's explanation of the outcome. |
| What do critics point to? | The critic's target definition, the adverse mechanism or outcome, relevant evidence, and any answer by a named respondent. Link rival explanations to the same event. |
| What may be compelled, by whom, and under what conditions? | The baseline entitlement, decision procedure, sanction, groups affected, rights of dissent, appeal, realistic exit, and burdens on third parties. Apply this to contract and property enforcement as well as public mandates. |
| How could the arrangement come about? | Reform, electoral change, voluntary experiments, revolutionary rupture, combinations or stages, preservation of an existing order, or an explicitly unrealizable ideal. Record agent, preconditions, timescale, and whether the writer predicts, desires, or merely considers it. |

A camp may have several incompatible answers. Date and name the current, organization, or representative making each one. A party platform establishes what its signatories said at that date. A thinker's later work can amend an earlier claim. Leave an uncovered cell visible as **Source needed**. Reserve **Declines to specify** or **Rejects the premise** for cases where there is a passage supporting that description.

### Make the disagreement inspectable

For each critique, record the critic, target, proposition under dispute, relevant definition, and consequence alleged. In the response, ask separately **Does this describe your proposal? Do you expect this consequence? How do you judge it?** A respondent can dispute the definition, dispute the mechanism or magnitude, accept the cost reluctantly, welcome the consequence, or change their proposal. Multiple answers can coexist. Show a direct reply, a later commentator's reconstruction, and an editor's question under their own bylines. When a reply has yet to be located, say so.

Use primary passages for a person's position. Use records and empirical studies for claims about institutions and outcomes. In a case study, separate the chronology, the measured outcome, the proposed explanation, and the judgment that it succeeded or failed. State the comparison period, population, baseline, and important rival explanations. A source can establish that a speaker believes something while leaving its truth unsettled. Match the weight of a claim to its evidence. Editorial fairness means giving each side its strongest documented formulation and applying the same evidentiary questions to each.

For every published paraphrase or quotation, preserve author, work, edition or date, a durable locator, and a link where available. Mark translations and editorial reconstructions. Quote only as much as readers need to check context. Publish correction dates, what changed, and links to affected comparisons. Review the work against the source before approving an attribution. Cross-check contentious summaries with a knowledgeable second reader when available.

## A worked editorial example

**Entry question: What does an economy gain when nobody has to direct every adjustment?** Build the following as a small collection. The sources answer different questions. The juxtaposition and the factory scenario are editorial work.

| Record | Page content | What the source supports |
| --- | --- | --- |
| Proposition P1 · economic mechanism | A change in price can help users economize on a scarce input even when they do not know what caused the scarcity. | Hayek's tin illustration describes a chain of local substitutions. Link Hayek to P1 with a sourced endorsement and attach the example to P1. [Hayek, *The Use of Knowledge in Society*, §V](https://www.econlib.org/library/Essays/hykKnw.html) |
| Proposition P2 · historical diagnosis | Technical advances can expand productive capacity while the organization of livelihoods around jobs limits what people can do with the surplus. | Cutrone places this problem at the center of the question of freedom from work. Link him to this paraphrase with the passage immediately preceding the section “Future.” [Cutrone, *The future of socialism*, 2018](https://platypus1917.org/2018/04/01/the-future-of-socialism-what-kind-of-illness-is-capitalism/) |
| Definition D1 · capitalism | In one formulation, Cutrone understands capitalism as a crisis of bourgeois society. | Preserve his tentative wording in the addendum and connect the definition to the historical diagnosis. His discussion of socialism also challenges its identification with statism. [Cutrone, 2018, addendum](https://platypus1917.org/2018/04/01/the-future-of-socialism-what-kind-of-illness-is-capitalism/) · [Cutrone, *Socialism in the 21st century*, opening section](https://platypus1917.org/2020/05/01/socialism-in-the-21st-century/) |
| Case H1 · Nepalese irrigation | Compare farmer-managed and government-managed systems. Ask how much water reaches tail-end farmers, who maintains the canals, and how upstream and downstream users negotiate. | Ostrom reports comparative findings on water delivery, system condition, and productivity. Record the sample and measures alongside the findings. Generalizing to other resource systems requires a further argument. [Ostrom, Nobel lecture, section on irrigation in Nepal](https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf) |

A comparison page can show that P1 and P2 are compatible. A reader can accept price coordination and still ask who has the power to turn a productivity gain into free time. The substantive dispute worth investigating is what kinds of collective direction would expand freedom, what knowledge each would require, and which decisions people could still make independently. Publish that as an editorial question. Keep the field for a direct Hayek–Cutrone exchange empty unless a source establishes one. An analogy between competition and evolution could become a linked essay once it specifies what varies, what gets selected, and how the analogy bears on institutional choice.

### Testing the definitions against a boundary case

Give *capitalism* at least two entries in the seed index. Alongside Cutrone's crisis diagnosis, enter Friedman's *competitive capitalism*, an arrangement in which private firms coordinate much of economic life through market exchange. For *democratic socialism*, the Democratic Socialists of America describe working people governing economic life democratically, and their account allows a role for markets. Keep the organization's formulation dated and attributed. [Friedman, *Capitalism and Freedom*, chapter I](https://hobbs4.people.clemson.edu/Friedman%20-%20Ch1%20of%20Capitalism%20and%20Freedom.pdf) · [Democratic Socialists of America, *About Us*](https://www.dsausa.org/about-us/)

Now ask where each definition places an economy of worker-owned firms that compete for customers. A reader can identify features relevant to more than one sense: private exchange between firms, democratic authority within firms, and competitive pressure on livelihoods. Whether any named thinker would classify the entire economy a particular way remains a research question. The next useful entry is a passage addressing that boundary case.

Historical judgments need the same care. Cutrone describes the period after the 1917 Russian Revolution as a failure of socialism. Enter that statement as his historical judgment. Open separate questions for the initial promise, the turning point he identifies, his causal explanation, and the institutional record a critic might use to contest it. Each can acquire its own evidence without changing who made the original judgment. [Cutrone, *Socialism in the 21st century*, opening section](https://platypus1917.org/2020/05/01/socialism-in-the-21st-century/)

### From a comparison to a choice

**Illustrative card pair.** A worker-owned factory can halve the hours needed to fill its orders. Assume demand, safety, and a reserve for maintenance are fixed. The members must choose a default for the next year. Which rule would you support?

| Option | Text on the card | A question behind it |
| --- | --- | --- |
| A | Shorten every member's paid schedule proportionately and preserve annual pay. | Who gains control over time, and what happens to members who want additional income? |
| B | Offer shorter schedules individually and let members who prefer their former hours produce for new orders, if available. | Who bears the risk that the additional orders never arrive? |

Each option links to its own proposition. Attach an editorial objection to B about risk falling on particular workers. An illustrative response might accept that risk and propose a common reserve. A second response might dispute the premise because the members already pool earnings. These are two different answers to the same objection. Label both as hypothetical. Keep thinker affiliations empty for the pair until the particular rule has a source.

A reader chooses **Depends**, writes “Does everyone have a veto over changing the pay rule?”, and opens P2. On H1 they ask whether the people who maintain the canals also decide water allocations. Saving the three stops as *Who gets to decide?* preserves the reasoning connecting them. The case supplies a way to investigate the distribution of authority. Its outcome supplies no verdict on the factory vote.

## Reading, comparing, and choosing

**Entry and navigation.** Lead the home page with a question, a search field, and a few named starting paths, such as *What counts as socialism?*, *Who governs a workplace?*, and *When is exit meaningful?* Persistent navigation offers Explore, Compare, Cards, Paths, and My Garden. Search across terms, aliases, thinkers, propositions, and case titles. A term with several definitions opens a list of senses with authors and dates. Every result has an ordinary link.

**Reading page.** Use a narrow text column, generous line spacing, and a quiet margin for references and personal marks. Start with the proposition or question, a two-sentence orientation, and the relevant definition. Follow with the argument, sources, qualifications, strongest objections, responses, cases, and open questions. A full article composes linked sections. An embedded snippet displays a short version of a canonical proposition with a permalink and a “Read in context” link. A source drawer shows the locator next to the wording it supports and links to the full work. Keep a dated revision link near the claim.

**Persistent comparison lens.** A reader pins thinkers, traditions, definitions, or periods of a case. Carry those selections between pages and optionally save several named lenses. For each topic, align columns by questions such as ownership, coercion, transition, or treatment of failure. Each populated cell opens its underlying assertion and source. “Outside the scope of this case,” “Source needed,” and a documented rejection have distinct meanings. Keep all other perspectives reachable and show when a lens narrows the view. On small screens align stacked answers under each question. An explicit **Compare with my positions** action may add a private column.

**Graph view.** Begin with a one-step neighborhood grouped under verbs such as “supports,” “qualifies,” and “is challenged by.” Show direction, source, and the reason for inclusion. Allow expansion one node at a time, filters by period/type/perspective, and a reset to the current page. The identical relationships must be browsable as text links. A large interactive graph is a later enhancement.

**Pairwise comparison.** Give the scenario, scope, and two choices equal space. Offer **A**, **B**, **Both**, **Neither**, **Depends**, **Unsure**, and **Skip**. Keep evidence and objections accessible before and after a choice. Hide affiliations initially and let the reader reveal them. Store option IDs independently of visual order. A relative preference records precisely the choice made in that scenario. Offer a separate action to endorse either underlying proposition. Skip advances the deck without recording a belief. Allow reconsideration and undo.

**Visual and interaction design.** Use an editorial serif for the reading column and a clear sans serif for controls, dates, and evidence labels. Begin around 65–75 characters per line. Use restrained greens for navigation and a single distinct accent for private marks. Pair color with text or icons. Use landmarks, real headings and links, labeled controls, keyboard-operable cards, visible focus, and reduced-motion support. Opening and closing a drawer must preserve reading position and return focus to its trigger. At narrow widths or high zoom, put the margin after the relevant paragraph or in a labeled drawer. Use the garden vocabulary where it helps someone find their way, particularly *My Garden* and *Paths*.

## My Garden, margins, and paths

My Garden opens on **positions I have taken**, **questions still open**, and **paths I want to revisit**. A position can hold agreement (opposed, mixed, supportive, or undecided), optional confidence, optional importance, qualifications, and a date. Let readers revise a position and inspect their previous reasoning. Keep “I have never considered this” distinct from “I considered this and remain unsure.”

Comparisons with thinkers operate only on identical, current proposition revisions with explicit sourced positions. Show each match, difference, and qualification. For example, “Of the six claims you marked, this lens has sourced answers on two. You agree on one and qualified the other.” Link directly to both and list the four gaps. Pair choices, shared vocabulary, and reading history do not generate endorsements. Later, a reader might request a card that tests a tension or presents unfamiliar evidence. Explain why that card was offered and let the reader choose another.

| Reader action | Stored result | How the reader returns |
| --- | --- | --- |
| Write in the margin | Private comment attached to a page, block, source passage, or card revision. Keep the selected words and their immediate context. | A marker by the passage and a notebook sortable by date or topic. |
| Ask a question | Private question with open, investigating, or answered status, related records, and optional answer or source. | Open questions view, “return to passage,” and a link from the eventual answer. Reopen at any time. |
| Record a visit | When history is enabled, a dated visit to an internal page/anchor, optionally with the preceding visit ID. | Chronological trail with repeats, backtracking, and gaps while recording was paused. Clear a visit or a date range. |
| Make a path | An ordered, named selection of stops with captions explaining the connections. Create manually or select visits from a trail. | Edit, reorder, branch by making a copy, resume at the last stop, or export a selected path. Clearing history preserves saved paths. |

Curated paths are public sequences authored in the content database. A reader can copy one into a private path and add a question at any stop. Preserve repeat visits when they mean something. A path might return to the original card after a case study with the caption “I changed my mind here.”

**Stable anchors.** Give each content block a persistent ID from creation. A margin target contains the entity ID, revision, block ID, optional exact selected text with prefix/suffix, and the original route. On updates, try the stable block, then a unique quote within it. Mark changed wording and request confirmation before reattaching across blocks. When matching is ambiguous or the target was withdrawn, show the saved excerpt, original revision, and a manual reattach action. Preserve the note through every outcome.

## Content model and data schema

SQLite is the authoritative local store for reviewed knowledge and work in progress. Assign opaque, permanent text IDs. Titles, display order, slugs, and editions can change. A definition has its own ID even when its label is simply “capitalism.” A thinker and an ideology are separate entities. Membership in a tradition never automatically assigns all of its propositions to a thinker.

The following is a logical schema for the first migrations. Each row names a table or a closely related pair. `FK` means a checked foreign key. The examples P1, P2, D1, and H1 above are human-readable aliases for stable IDs.

| Table | Keys and essential fields | Rule or purpose |
| --- | --- | --- |
| `entity` | `id PK, kind, slug UNIQUE, current_rev, published_rev` | Kinds include concept, definition, proposition, thinker, ideology, institution, case, argument, question, scenario, comparison, article, path, and assertion. A null published revision keeps a new draft private. |
| `revision` | `(entity_id, rev) PK, title, summary, payload_json, editor, created_at, review_state, change_note` | Immutable version of the editorial record. Both revision pointers must belong to that entity. Validate the payload against its kind. A major change of meaning creates a new entity linked to its predecessor. |
| `block` | `(entity_id, rev, block_id) PK, ordinal, body_md, embed_entity_id?` | FK to revision, unique ordinal per revision. Carry block IDs across edits. An embed retrieves a canonical snippet and records its revision in the release manifest. |
| `assertion` | `(entity_id, rev) PK/FK, subject_id FK, predicate, object_id FK, asserted_by_id? FK, basis, scope, period, rationale` | A versioned edge is itself an entity, so a critic can challenge a specific attribution or interpretation. Pin target revisions when wording matters. |
| `source` | `id PK, creator, title, edition, issued, publisher, url?, identifier?, accessed_at?` | One record per identifiable edition. A print source can be cited by bibliographic details and page. Corrections to edition identity use a new ID. |
| `citation` | `id PK, entity_id, rev, block_id?, source_id FK, locator, evidence_role, excerpt?, paraphrase?` | Targets a revision, optionally a block in that revision. Supports both individual edges and article passages. Roles include attribution, empirical evidence, counterevidence, and context. |
| `comparison_option` | `(pair_id, pair_rev, option_id) PK, proposition_id, proposition_rev, ordinal` | Each pair has a common prompt, a scenario reference where needed, and exactly two distinct options at publication. Store rationale and applicability in the pair revision. |
| `path_stop` | `(path_id, path_rev, stop_id) PK, ordinal, target_id FK, block_id?, caption` | Ordered public path. Distinct stop IDs permit a deliberate return to a page. |
| `alias` and `release_item` | `alias(old_route PK, entity_id FK)` and `release_item(release_id, entity_id, rev, disposition)` | Preserve old links, published revisions, and withdrawals. A release pins the revision of every rendered entity and assertion. |

**Kind-specific fields.** Store proposition text, claim type, scope, and material assumptions. Types include definitional, normative, empirical, causal, predictive, institutional, logical, and experiential. For a definition store the term ID, sense, and inclusion/exclusion criteria. For a case store place, interval, participants, institutional rules, metric, and baseline. For a critique store the challenged claim and grounds through typed edges. For a response add the kind of concession or dispute. For an ideology or thinker compose the profile from attributed assertions and dated blocks. Use normalized keys for anything traversed, ordered, or checked by a foreign key. Reserve JSON for typed presentation fields such as a scenario's assumptions.

**Relationship vocabulary.** Use `defines` (definition → concept), `uses_definition` (actor → sense), `endorses` or `rejects` (actor → proposition), `supports`, `challenges`, `qualifies`, `presupposes`, and `implies` with a stated rationale. Use `responds_to` for an actual response, `tests` for a case bearing on a claim, and `classifies_as` for an attributed reading of a case. In the latter, the case is the subject, the definition is the object, and the classifier is the asserting actor. Keep observation, classification, and evaluation separately citable. Basis values distinguish direct attribution, scholarly interpretation, and editorial inference. An editor can also write an unattributed hypothetical pair. The interface should say which it is.

**Example traversal.** For “Who endorses P1, and why?”, start from the release's assertions with object P1 and predicate `endorses`. Join each subject to its published actor record and each assertion revision to its own citations. Render the locator alongside the paraphrase. An edge from a case to P1 appears under evidence, with its own authority and source. Index both `(subject_id, predicate)` and `(object_id, predicate)`, and index citations by target revision. Bound graph depth and handle cycles. Enable foreign keys on every connection. Validate predicate endpoint kinds, publication status, block references, and the evidence required for each assertion type before building.

## Local development and static publishing

Maintain three stores with different owners and lifetimes.

| Store | Writer | Contents and destination |
| --- | --- | --- |
| Local SQLite database | Author through Bun commands or a local editor | Drafts, reviewed content, citations, revisions, relationships. Bun reads an approved release and renders its public projection. |
| Local author notebook | Development sidebar and triage command | Contextual working notes in `notes/to-deal-with.md` and `notes/handled.md`. Both stay on the author's machine or in an explicitly private backup. |
| Browser IndexedDB | Reader on this origin | Choices, position revisions, comments, questions, lenses, visits, and paths. Use localStorage only for small interface preferences. Reader export is a user-initiated file download. |

Suggested project layout and command names below describe implementation work.

```text
db/migrations/         numbered SQL migrations
db/garden.sqlite       local working database
src/content/           typed records, validation, revision and release queries
src/render/            page templates, snippet renderer, public projections
src/reader/            browser interaction, private storage, export and import
src/author/            loopback preview, sidebar, notebook writer and triage
notes/                 to-deal-with.md and handled.md
tests/fixtures/        miniature garden, old releases, synthetic reader backups
docs/                  generated public files for GitHub Pages
```

1. **Initialize.** Pin a tested Bun version and commit migrations and lockfile. `bun run db:init` creates or migrates the local file and verifies its schema version. Use the built-in SQLite driver for transactions and parameterized reads and writes. [Bun SQLite documentation](https://bun.com/docs/runtime/sqlite)
2. **Author.** Register a work and locator, write a proposition and its qualifications, then connect it to a definition, actor, or case. A Bun command such as `bun run edit -- <id>` can open a record as Markdown with structured fields in the author's editor. Validate and commit the revision, blocks, edges, and citations together. Reject a stale base revision and show both edits for reconciliation. A temporary editing file is a convenience. SQLite holds the accepted record.
3. **Preview and triage.** `bun run dev` starts the Bun preview on a loopback address. Render drafts with the same templates as a public build and a visible Draft marker. Keep author controls in a development entry point. A public-preview switch lets the author exercise the released reader experience. Local draft URLs carry the same entity and block IDs they will have after publication.
4. **Review.** `bun run check` validates references, required locators, attributions, identical card scope, accessible labels, and old-route mappings. Human review settles whether a paraphrase is fair and whether a cited passage actually bears on a case. Mark an explicit revision approved. Keep newer drafts separate from the approved release pointer.
5. **Build.** `bun run build` selects the approved revision set in one consistent SQLite transaction. Generate semantic HTML, citation lists, backlinks, curated comparison pages, a search index, small public JSON files for lenses and cards, and bundled CSS/JS. Resolve links against the release manifest. Sort deterministically. Reuse one snippet renderer for articles, lists, and cards. The first release can rebuild all pages on each change.
6. **Publish.** Validate a fresh staging directory, serve it as static files, then deploy only its allowlisted contents to the configured subdomain. Keep the preceding release for rollback. Use content-hashed assets, a release ID on indexes and pages, and revision mismatch handling in the browser. Retain a withdrawal page with a replacement link where one exists. Keep private database backups and periodically rehearse restoring them, including the notebook pair.

Public routes can use `/ideas/<slug>/`, `/thinkers/<slug>/`, `/definitions/<slug>/`, `/cases/<slug>/`, `/compare/<slug>/`, `/paths/<slug>/`, `/cards/`, and `/my-garden/`. Resolve opaque IDs to routes from the release manifest. Supply static compatibility pages or host redirects for renamed slugs. Core reading, citation links, relationships, and curated paths work in plain HTML. Small browser modules handle saved lenses, choices, notes, history, and arbitrary comparisons. An initial title/alias index can be searched in the browser.

Use Bun's native server for local preview and the few local write actions. Omit Hono. Static hosting needs no application server. Revisit routing infrastructure only if a specified future service has requirements that warrant it.

## The author's sidebar and notebook

While researching a page, the author should be able to highlight a sentence, type “Find the earliest edition using this definition,” save it, and keep reading. In development the sidebar stays available across pages. It remembers its width, open state, and the draft for each target. Navigation must preserve an unfinished note's original target. Show **Author notebook · local** and the current page, block, and revision above the editor. A separate reader margin can be tested on the same page.

1. Select text, a card, a comparison cell, or a page. Choose note, comment, question, correction, or source to find. A page-level note needs no selection. For a comparison cell capture its supporting assertion IDs and the active lens as well.
2. On save, send an ID generated once for the submission, UTC recording time, kind, entity/revision, block or card ID, route/fragment, selected text, and body to the local writer. The Bun process validates the record and appends a readable entry to `notes/to-deal-with.md`. Show the saved ID only after durable write. Keep the draft and offer retry on failure.
3. During triage, open the note target, examine the old text against the current revision, and choose an outcome: revise content, find a source, promote a question to the public editorial queue, defer, or close with a reason. Deferred items stay in the inbox. Promotion creates an independently reviewed public record. No working-note text is published automatically.
4. When resolved, move the complete original entry to `notes/handled.md`, adding handled time, disposition, resolution, and a reference to the resulting record or revision. Keep both files readable in an ordinary text editor.

Illustrative inbox entry:

```markdown
## 2026-11-29T15:42:18Z · Question · note-71cf

- Target: prop-42 @ revision 3, block b-07
- Location: /ideas/price-and-local-knowledge/#b-07
- Selected words: “users can economize on the input”
- Context: comparison cmp-05, option opt-a

Does the example require knowledge of the cause of scarcity?
Check the tin passage and link to the exact section.
```

Illustrative metadata appended to that entry when archived:

```markdown
- Handled: 2026-12-02T10:14:03Z
- Outcome: source added
- Resolution: Linked section V and narrowed the paraphrase.
- Result: prop-42 @ revision 4, citation cite-13
```

Use one writer lock for append and archive operations. Parse entries by stable IDs and escape reserved delimiters in note bodies. Deduplicate retries by ID across both files. For a move, first durably append the full archived entry, then atomically replace the inbox with a version omitting that ID. After interruption, reconcile matching duplicates and preserve conflicting text for review. Detect external file changes during a rewrite and reread before saving. Serialize multiple tabs. Exercise this workflow with concurrent saves and a simulated stop between the archive and inbox writes.

Bind the writer to loopback, require the expected host and origin plus a per-session token, and accept writes only to the two configured files. The public build uses a separate entry point and exports approved fields explicitly. A release check looks for the notebook filenames, private fixture text, draft records, database files, and author routes in all public artifacts, including search indexes. The public reader margin writes directly to the browser.

## Portability, privacy, and PondMind

**Browser records.** Give every personal record its own ID and created/updated times. Store position and choice changes as revisions with parent IDs so a reader can see what changed. A choice includes pair and option revisions, the scenario, outcome, and an optional reason. A lens lists entity IDs. A path owns ordered stops and captions. A visit holds a target and time. Comments and questions share the anchor format and have different follow-up fields. Keep timestamps in UTC and display local dates. A reader can delete a record and its private revisions.

**Backup and selective export.** Offer a versioned UTF-8 JSON file for a lossless round trip. Default a full backup to all personal collections and settings. Also offer selected paths, notes, questions, or choices, with a preview of what will travel, including quoted text. Export only the referenced private items the reader selects. Make portable path stops self-contained with titles, public IDs, and captions. Offer a readable Markdown export of a path or notebook for reading and writing elsewhere. JSON is the restore format.

A minimal selective backup of one question could look like this. IDs and dates are illustrative.

```json
{
  "format": "gardening-governance-reader",
  "schemaVersion": 1,
  "siteId": "gardening-governance",
  "contentRelease": "pilot-001",
  "exportedAt": "2026-11-29T16:00:00Z",
  "included": ["questions"],
  "records": {
    "questions": [{
      "id": "q-82",
      "revisionId": "qr-01",
      "parentRevisionId": null,
      "createdAt": "2026-11-29T15:46:00Z",
      "updatedAt": "2026-11-29T15:46:00Z",
      "status": "open",
      "text": "Who sets the water schedule during a drought?",
      "target": {
        "entityId": "case-19", "rev": 2, "blockId": "b-04",
        "route": "/cases/irrigation-in-nepal/#b-04",
        "quote": "water reaching downstream farmers"
      }
    }]
  }
}
```

**Import.** Read the file locally. Validate format, version, types, lengths, record counts, and internal references. Migrate known older versions on a copy. An unfamiliar newer format leaves the existing garden intact. Preview counts for new, identical, conflicting, and unresolved records. Deduplicate by stable record/revision IDs, fast-forward a known descendant, and preserve divergent edits until the reader chooses one or keeps both. Deletions or omissions in an imported file never silently clear an existing garden. Offer explicit replacement separately with a backup opportunity. Commit the accepted import in a single IndexedDB transaction. Retain original IDs, excerpts, and display titles for missing site content. Mark unresolved targets for repair. Render imported text as inert text.

**Privacy controls.** Save reader activity on this device and origin. Start visit recording off, provide a visible pause, and allow manual path creation at any time. Offer deletion by item, collection, date range for visits, or entire garden. Explain that clearing browser data may remove the garden and that a downloaded backup contains readable political and personal material. If storage is unavailable or full, report the failure, keep work in memory where feasible, and offer a download before navigation. Use self-hosted assets and omit analytics and third-party embeds in the initial release. Hosting can expose ordinary requests for public pages and assets to the host. Keep answers, free text, lens selections, and private path contents out of URLs, logs, and network requests. Batch public comparison data into topic files so answering a card does not fetch an answer-specific asset.

**Future PondMind handoff.** Begin with the same user-selected export. A later adapter can map a question or margin to a PondMind note, a path to an ordered collection, and a source to a reference. Carry a namespaced external ID, original timestamps, public permalink, entity/revision/block, excerpt, and provenance. Keep unknown fields available for round-trip recovery. Show the chosen destination and transferred fields before sending anything. Confirm PondMind's actual import contract, identity model, and conflict semantics with a manual fixture when it is available. Live sync, account linking, and bidirectional deletion require separate decisions. The first edition works independently.

## Delivery phases and acceptance tests

Build one complete reading journey before scaling the catalog. These phases have observable exit conditions. Their order puts contextual capture into the author's hands during the earliest research.

| Phase | Work to undertake | Ready to proceed when |
| --- | --- | --- |
| 1 · Kitchen-table prototype | Draft the factory scenario, two senses of capitalism, one sense of socialism, P1, P2, and one historical case. Sketch the definition page, source drawer, and one comparison on a narrow screen. | Another reader can identify a change of definition, an open institutional question, and a passage that supports a specific attribution. Rework the wording where they get stuck. |
| 2 · Local authoring loop | Migrate SQLite, implement register/edit/approve, render one topic and its sources, and add the persistent notebook sidebar and triage command. | Highlight a sentence, save a question, navigate away, resolve it in a content revision, and find the full original note and resulting revision in the archive after restart. |
| 3 · Static reading pilot | Build published projections, page templates, old-route handling, question pages, relationship lists, curated comparison, title search, and a short public path. Add one documented adverse example and a sourced response where available. | Serve only the generated directory on a plain static host. A reader can follow definition → case → competing interpretation → primary passage with JavaScript disabled. The draft-only fixture appears nowhere. |
| 4 · Personal exploration | Implement the comparison lens, paired cards, independent position ratings, private margins/questions, history controls, editable paths, and JSON transfer together. | Complete the sample journey, export, clear the test profile, and import in a fresh browser. Recover answers, qualifications, question states, passage anchors, and ordered stops. |
| 5 · First public release | Conduct editorial, accessibility, storage, and leakage reviews. Obtain a private backup, rehearse rollback, confirm the hostname, publish a small coherent collection, and invite qualitative feedback. | A second machine can reproduce the release from a backup of approved content. The author can fix a cited passage and publish a revision while an old reader note stays recoverable. |
| 6 · Expansion | Add traditions, lived experiences, cases, and paths in response to actual unanswered questions. Try reader-requested follow-up cards, a visual neighborhood map, and the PondMind adapter against a real import contract. | Each addition demonstrates a reading or research task that the existing site handled poorly. Review unbalanced coverage and the ongoing cost of maintaining sources. |

For the first public collection, aim for enough material to make the lens meaningful: roughly 3–5 perspectives, 12–20 propositions, two contrasting cases, four to six card pairs, and two guided paths. Treat those as planning estimates. One well-documented failure with competing explanations is worth publishing before adding a dozen unsourced matches. An early expansion path could move from freedom and property to coercion and exit, then to the forms of association that make a good life possible.

### Release test matrix

| Check | Fixture or action | Passing result |
| --- | --- | --- |
| Schema and editorial integrity | Migrate both an empty database and the previous release. Try an unsupported endorsement, a dangling locator target, duplicate options, a cycle, and two simultaneous edits. | Invalid records cannot publish, legitimate cycles render finitely, stale edits require reconciliation, and old content still builds. |
| Rendering and navigation | Crawl internal links, source links and block anchors. Rename a slug, retire a proposition, publish an edit with a new draft pending. | Old links reach the intended entity or withdrawal notice. Cards, snippets, source references, and lens cells agree on the released revision. Flag unreachable external sources for editorial review. |
| Card semantics | Choose B, swap presentation order, choose Both, revise to Depends, skip a pair, and inspect My Garden. | Original option IDs and revision history survive. Only explicit proposition stances affect agreement summaries. |
| Reader data and revisions | Annotate identical phrases in two blocks, then reorder, edit, and remove blocks. Pause history, delete a visit, reopen a question, copy a path. | Notes resolve to the correct block or ask for repair. Paused visits stay absent. Saved paths and reopened questions survive reload. |
| Portability and resilience | Round-trip every record kind. Repeat an import, merge diverging copies, import a prior schema and a future schema, and simulate a full storage device. | No duplicate or silently overwritten work. Rejected imports leave prior data readable. The reader can recover unsaved text or export it. |
| Author notebook | Save from two tabs, retry a timed-out append, and stop after the archive write. Then edit the inbox manually before retrying. | Each ID is accounted for, the original context survives, and reconciliation preserves external edits. |
| Privacy and publication | Inspect network traffic while marking a card and writing a private comment. Scan every output file with known private sentinel strings. Request a local-write route on the public host. | No reader content leaves the browser. Drafts and notebook data are absent from the release. The public host has no write handler. |
| Accessibility and comprehension | Complete reading, sourcing, comparing, choosing, marginal writing, and export by keyboard, screen reader, and narrow viewport. Ask a reader to explain a contested case aloud. | Reading order, focus, labels, and stacked comparisons work. The reader can distinguish the historical result, its interpretation, and an unanswered question. |

## Decisions and open questions

| Settle now | Working decision |
| --- | --- |
| Intellectual focus | Begin with capitalism and socialism, and admit new topics through a traceable institutional, ethical, or flourishing question. |
| Unit of publication | Addressable, versioned propositions and attributed relationships. Full prose remains available wherever a short card would lose its meaning. |
| Ownership of writing | Reviewed content in SQLite, working editorial marginalia in the two local Markdown files, and a reader's personal records in their browser. |
| Publication stack | Bun constructs static HTML and assets from a release of SQLite. Native Bun preview locally. No Hono dependency. |
| Reader agency | Optional history, reversible choices, private questions, visible gaps in comparisons, and portable JSON from the first release with personal data. |

| Revisit | Provisional choice and trigger |
| --- | --- |
| Public hostname | Use `garden.jostylr.com` in mockups. Confirm the name before inviting readers to accumulate browser data, since a new origin requires an export/import handoff. |
| Density of the comparison lens | Start with two or three visible columns. Observe a reader comparing a thinker, a tradition, and a case on a phone before setting limits. |
| Editorial granularity | Split a proposition when a real disagreement turns on one clause. Preserve the original broad question and backlink. Review the first ten splits together. |
| Public participation | Launch with private reader margins and author-reviewed public questions. If readers want to contribute publicly, design consent, attribution, moderation, correction, and withdrawal first. |
| Multiple editors | Assume one local author with occasional outside review. Revisit roles, concurrent editing, and shared-source versioning when a second regular author joins. |
| Archival coverage | Preserve cited edition and locator now. Decide which public revision pages and source snapshots to host after reviewing demand, storage, and reproduction rights. |
| PondMind | Start with a hand-carried file. Agree on a fixture both systems can read before choosing an API or a sync policy. |

The first editorial milestone is a reader returning to the factory question with a more precise answer than the one they started with. The first development milestone is the author finding that reader's *kind* of question during research, recording it beside the exact passage, and turning it into a sourced improvement anyone can follow.

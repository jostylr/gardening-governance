# Gardening Governance

A local field guide to political economy, institutions, ethics, and human flourishing. Start with the factory scenario, follow the price or productivity argument to its source, then try the card and write a question in the margin.

## Run locally

From this directory, with Bun installed, run:

```sh
bun run dev
```

Open [the local field guide](http://127.0.0.1:4173/). The first run creates the SQLite database and two Markdown notebooks. No package installation is required. Use Control-C in the serving terminal to stop. To change the port, use `PORT=4174 bun run dev`. Reuse the same URL for access to the same browser notebook.

## Explore the field guide

- **Courses** organizes 222 lessons into 16 courses. Each syllabus has a learning goal, an ordered reading sequence, a deck of decision cards, and a closing assignment. Mark lessons complete to resume at the first unfinished reading. You can write a private response beside the assignment.
- **Specialist courses** are accessible directly from the home page. Browse [Austrian economics](http://127.0.0.1:4173/courses/austrian-economics/), [Marx and socialist lineages](http://127.0.0.1:4173/courses/socialist-lineages/), [communal experiments](http://127.0.0.1:4173/courses/communal-experiments/), [the Mises Caucus and party politics](http://127.0.0.1:4173/courses/libertarians-and-party-power/), or [money across systems](http://127.0.0.1:4173/courses/money-across-systems/). Both the syllabus and card deck include links to individual sections.
- **[Money across the field guide](http://127.0.0.1:4173/topics/money/)** links the origin theories and historical evidence with the Austrian debates, monetary policy, and bank balance sheets.
- **Short lists** offers four editorial selections covering common points, overlooked distinctions, hidden agreements, and disputed empirical findings. Each point links to readings with sources.
- **Library** contains 231 entries. Combine a search by topic or author with the course and entry-type filters. **Compare** offers 19 side-by-side readings, also linked from the readings they discuss. **Paths** includes seven short reading sequences.
- **Cards** contains one deck per course plus the original factory card. Save a preference and a reason, skip to the next question, or follow the linked lesson before choosing. Each card keeps its own choice history.
- **My Garden** keeps private comments, follow-up questions, course progress, one ordered list of saved stops, and optional reading history in IndexedDB. Revisit open questions, mark them answered, and export or import a full JSON backup. Import previews additions and retains the current version on ID conflicts.
- **Author notebook** opens a local-only writing sidebar. Select a passage before opening it, or use **Attach current passage** while it is open. A draft with text keeps its target when navigating within the tab. Saving appends an ID, timestamp, type, route, revision, quoted words, and body to `notes/to-deal-with.md`.
- Open the inbox in a text editor to triage it. Archive an entry with its resolution using the ID in its heading:

```sh
bun run notes:handle NOTE_UUID "Added the section V citation to the prices entry."
```

## Edit content and build

The original entries live in `src/seed.js`. The curriculum is assembled in `src/curriculum.js`. The version 2 upgrade installs the foundation courses, version 3 adds three specialist courses, and version 4 adds the courses on libertarian party politics and the history of money. Version 5 refreshes 31 readings and their citations, skipping any reading already revised with the editor. Its original passage IDs and the existing decision cards stay in place so saved margins and choices still work. After that, `db/garden.sqlite` owns the working entries. To edit an existing page, export it to a scratch file, edit its text or sources, and apply it from this directory:

```sh
bun src/edit.js show prices > /tmp/garden-prices.json
# Edit /tmp/garden-prices.json in your text editor.
bun src/edit.js apply /tmp/garden-prices.json
```

Keep existing block IDs when revising a passage so its margins still resolve. Applying an edit checks the base revision and updates the entry, blocks, and citations in one transaction. Refresh the page to see the change. The seed collection's typed connections, curated comparison layout, and paths are developer-authored in this edition.

```sh
bun test
bun run build
```

The build renders the current SQLite content as static pages in `docs/` with relative-to-origin links, local JavaScript, styles, and artwork. The build writes the custom domain to `docs/CNAME` and includes `docs/.nojekyll` so Pages serves the generated files directly. The local preview adds the author sidebar separately. Keep research drafts in the author notebook until they are ready to appear in an entry. Every entry in the pilot database is included in the static build.

### Publish on GitHub Pages

After pushing the repository to GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/docs**, and save. Set the custom domain to `garden.jostylr.com`. At the DNS provider for `jostylr.com`, point the `garden` CNAME record to `<repository-owner>.github.io`, using the GitHub account or organization that owns the repository. Enable **Enforce HTTPS** when GitHub makes it available.

For later updates, run `bun run build` locally and commit the regenerated `docs/` with the source changes before pushing.

The ignored `db/` and `notes/` directories hold the author's durable local work. Stop the server before copying those directories for a file-level backup. Reader data is stored separately in each browser and is backed up through My Garden.

## Design and next milestones

The [design and development brief](gardening-governance.md) describes the broader project. Saved lenses, multiple named personal paths, a publication review queue, recovery of annotations on removed blocks, and PondMind integration are future work. The landscape on the opening page is an original AI-generated illustration of an imagined valley.

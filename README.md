# AXIOMERA Research Lab website maintenance

This is the existing static GitHub Pages website at https://axiomera-lab.github.io/. The original hero, colours, typography, header, footer and animation engine are preserved. No packages, framework, administrator access, paid service or backend are needed. Node.js v24 is already installed on the current laptop; Python's Windows shortcut was unavailable during this update.

## Start here (Windows CMD)

Open CMD and run:

```bat
cd /d C:\Users\sk895\Downloads\axiomera-website
node scripts\build.mjs
node scripts\check.mjs
node scripts\serve.mjs
```

Keep CMD open and visit **http://127.0.0.1:8000/** in Chrome. Stop with Ctrl+C. The server binds only to your laptop. If port 8000 is occupied, stop the previous preview process. No installation command is required. Local edits are not public until pushed to the configured deployment branch and successfully deployed by GitHub Pages.

In Sublime Text, use **File → Open Folder** and select this existing folder. In Codex, open this same local folder as the project. Do not create a replacement repository or worktree. Open `AGENTS.md` before making changes. JSON edits need generation before refreshing the browser. CSS/JS edits need only refresh; use Ctrl+Shift+R if cached. Internal page links explicitly include index.html, so they open directly both when double-clicking local HTML files and when using localhost or GitHub Pages.

## Complete repository structure

```text
.git/                              Existing Git history/configuration; do not edit
.nojekyll                          GitHub Pages static hosting marker
AGENTS.md                          Permanent maintenance constraints
README.md                          This manual
VERIFICATION.md                    Sources, delivery inventory and test limitations
CONTRIBUTING.md                     Contributor onboarding
CONTRIBUTING.html                  Generated public contributor guide
index.html                         Generated homepage
contact.html                       Generated contact page
robots.txt                         Generated crawler instructions
sitemap.xml                        Generated production URL list
templates/home.html                Original homepage shell/design source
scripts/build.mjs                  Static HTML generator (Node built-ins only)
scripts/check.mjs                  JSON, link, asset, SEO and preservation checks
scripts/serve.mjs                  Loopback-only local preview server
data/links.json                    Production, community form, GitHub, social links
data/people.json                   Founders and future academic members
data/news.json                     Approved announcements and article bodies
data/publications.json             Verified formal publication records
data/projects.json                 Approved projects and unpublished public-safe stubs
data/research.json                 Three existing research directions
data/opportunities.json            Collaboration opportunities
data/funding.json                  Acknowledgements and supplied logo filenames
founding-members/index.html        Generated founding recognition page
team/index.html                    Generated team page by academic role
news/index.html                    Generated chronological archive
news/<id>/index.html               Generated full news articles (nine initially)
projects/index.html                Generated project directory
projects/pysimpace/index.html       Generated verified software page
publications/index.html            Generated searchable publication directory
assets/css/site.css                Original approved stylesheet — unchanged
assets/css/content.css             Minimal styles for added content
assets/js/site.js                  Original menu and animation engine — unchanged
assets/js/content.js               News controls, filters, subpage menu
assets/img/logo.svg, logo.png       Existing AXIOMERA logo
assets/img/wordmark.svg, wordmark.png Existing AXIOMERA wordmark
assets/img/people/neil-vaughan.png   Supplied photograph — unchanged
assets/img/people/snehil-kumar.jpeg  Supplied photograph — unchanged
assets/img/logos/university-of-exeter.png Supplied logo — unchanged
assets/img/logos/epsrc.jpeg          Supplied funding logo — unchanged
```

## Content rules and workflow

Edit `data/*.json` in Sublime Text, save UTF-8, then run `node scripts\build.mjs` and `node scripts\check.mjs`. Review both the data and generated HTML in Git. **Do not edit generated pages directly**: generation overwrites them. The source template preserves the original design; general biography, article and project templates live in `scripts/build.mjs`. No build is required on GitHub Pages: generated HTML is committed alongside sources and remains readable without JavaScript.

JSON uses double quotes, no comments and no trailing commas. An absent optional string, `""`, empty list or empty links object hides the corresponding content. Only store public, approved material; `approved:false` is not privacy protection because JSON is in the public repository. IDs use lower-case hyphen-separated names and must be unique; they become descriptive URLs. Internal assets use paths from the repository root without a leading slash. External links use full `https://` URLs; emails are stored as plain addresses.

Dates support `YYYY`, `YYYY-MM` and `YYYY-MM-DD`. Use actual dates, never an invented first day for a month-only announcement. Full dates support structured publication metadata. Month/year values retain their precision. Undated news appears separately after dated news in the archive and is excluded from the homepage recent-news carousel. Dated news is sorted newest first; featured items are prioritised within the five recent entries shown on the homepage.

### News and full articles

Append an object to the array in `data/news.json` (with a comma between existing entries):

```json
{
  "id": "reproducibility-workshop",
  "title": "Research reproducibility workshop",
  "date": "2027-02",
  "category": "Research Community",
  "approved": false,
  "featured": true,
  "body": ["Replace with a verified announcement.", "Add confirmed practical information."],
  "source": "https://axiomera-lab.github.io/",
  "sourceNote": "Replace with the actual verification source.",
  "join": true,
  "image": "",
  "imageAlt": ""
}
```

Required: `id`, `title`, `category`, `body` (array of plain-text paragraphs), `approved`. Optional: date, featured, source/sourceNote, join, image/imageAlt and `publication` (an existing verified publication ID). Keep the example unapproved until its contents are real. Generation automatically creates `news/reproducibility-workshop/index.html` when approved; no separate article file is needed. `join:true` adds the centrally configured form button. Do not place raw HTML in prose; the generator escapes it. Optional images can be placed in `assets/img/news/`. Delete an article only after reviewing any old links; the generator does not delete old output files automatically. If unapproving an already generated article, remove its exact old HTML file manually after review and rerun checks; do not leave confidential material anywhere in Git.

### Academic members and biographies

Append an object to `data/people.json`:

```json
{
  "id": "researcher-name",
  "name": "Confirmed researcher name",
  "founder": false,
  "role": "Doctoral Researcher",
  "category": "Doctoral Researchers",
  "institution": "Confirmed institution",
  "department": "Confirmed department",
  "email": "",
  "photo": "",
  "bio": "Replace with an approved public biography.",
  "interests": ["Trustworthy artificial intelligence"],
  "projectTitle": "Approved doctoral project title",
  "funding": "Confirmed funding source",
  "responsibilities": [],
  "links": {}
}
```

Required: id, name, role, bio and founding status. Institution/department should be supplied if applicable; optional email/photo/interests/responsibilities/links are hidden when missing. Doctoral members may also provide `projectTitle` (plain-text project title) and `funding` (confirmed funding source), displayed as labelled fields below the biography. Categories: Principal Investigators, Postdoctoral Researchers, Doctoral Researchers, Visiting Researchers and Alumni. Only use a confirmed category: co-founder recognition does not establish an investigator or leadership role. Founding recognition is displayed only on the separate Founding Members page. The separate Team page includes all members grouped by academic role: Principal Investigators (PI), with Professor Neil Vaughan first, followed by the other confirmed categories, including Doctoral Researchers (Snehil Kumar). Keep Neil first in the data array. Empty categories are hidden. Founding status does not determine academic hierarchy. The homepage links to both pages and does not display profile cards. Update a biography by editing `bio` and `interests`. For personal academic/social links, add confirmed URLs using descriptive labels:

```json
{
  "University profile": "https://experts.exeter.ac.uk/34310-neil-vaughan",
  "ORCID": "https://orcid.org/0000-0001-5038-6560"
}
```

The same object can support Google Scholar, LinkedIn, GitHub and other verified labels/URLs. Do not reuse someone else's example links. Snehil's university profile is omitted until supplied. Personal email and profile links are independently editable.

### Photographs, logos and IMG support

Use the actual supplied filename, including extension and case. Portraits belong in `assets/img/people/`, approved institutional logos in `assets/img/logos/`. PNG and JPEG/JPG are supported now, with SVG/WebP usable for suitable browser images. **`.img` filenames are also accepted when the file contains real PNG, JPEG, GIF or WebP image bytes**: the generator embeds those unchanged bytes with their correct image type, avoiding host MIME ambiguity. A disk image or other non-image `.img` cannot display as a photograph; generation reports that error. Do not merely rename a disk image. Prefer ordinary PNG/JPEG filenames where available for smaller generated HTML and straightforward sharing. No image conversion package is needed.

Set `photo` or a funding logo path to the chosen file and rebuild. Descriptive portrait alt text is generated from the person's name. Portraits use a consistent frame with `object-fit:contain`, preserving the whole image without stretching. Logos retain their colours and proportions on a plain light backing. Missing optional files are omitted with a build warning; the acknowledgement text remains. Never recreate, recolour or generate official branding or alternative portraits.

### Publications and BibTeX

Example of the implemented publication schema (use confirmed records only):

```json
{
  "id": "worm-paths-3d",
  "title": "Mathematical model for worm path simulation in 3D",
  "authors": ["Neil Vaughan"],
  "date": "2026-09-11",
  "venue": "PLOS ONE",
  "type": "Journal article",
  "doi": "10.1371/journal.pone.0358065",
  "publisher": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0358065",
  "researchers": ["neil-vaughan"],
  "themes": ["Computational modelling"],
  "projects": [],
  "verified": true,
  "source": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0358065"
}
```

Required: all fields in this example, except publisher/source metadata may be supplemented as needed; researchers/themes/projects may be empty arrays. Optional `dateNote` explains date precision. Use `Conference publication`, `Preprint` or `Accepted abstract` accurately when applicable. Never publish private accepted submissions or unpublished manuscripts. The ATTD 2027 acceptance is a news announcement only, without invented titles or citations. Set `verified:false` until title, full ordered authors, date, venue and DOI are checked.

BibTeX is generated from the same record; it cannot drift from the displayed author order. Authors use normal given-name surname form. Complex compound surnames should be reviewed in the generated BibTeX before use; the current formatter splits at the final space. For example:

```bibtex
@article{worm-paths-3d,
  title = {Mathematical model for worm path simulation in 3D},
  author = {Vaughan, Neil},
  year = {2026},
  journal = {PLOS ONE},
  doi = {10.1371/journal.pone.0358065},
  url = {https://doi.org/10.1371/journal.pone.0358065}
}
```

Open the publication's **BibTeX** disclosure to copy it. Search matches visible title, authors and themes; filters cover researcher, year and type. Without JavaScript, every publication remains visible. Always preserve all original published authors in their original order, including when Snehil appears before Neil.

### Projects, technical illustrations and descriptions

Append to `data/projects.json`:

```json
{
  "id": "confirmed-project",
  "title": "Confirmed project title",
  "summary": "A concise verified summary.",
  "description": ["Approved scientific context.", "Public methods and limitations."],
  "objectives": ["A confirmed research objective"],
  "methodology": "An approved public description of the approach.",
  "researchers": ["neil-vaughan", "snehil-kumar"],
  "themes": ["Medical imaging research"],
  "status": "Confirmed public status",
  "publications": [],
  "repository": "",
  "documentation": "",
  "demonstration": "",
  "contributions": "Discuss a suitable task with the maintainer.",
  "image": "",
  "imageAlt": "",
  "caption": "",
  "featured": false,
  "approved": false
}
```

Required for display: id, title, summary, non-empty description and `approved:true`. Other fields are optional; arrays can be empty. Researchers reference people IDs; publications reference verified publication IDs. Approved projects automatically get descriptive individual pages and directory cards. `featured` is available for editorial use; the initial small directory displays all approved entries. Put approved illustrations in `assets/img/projects/` and fill image/imageAlt/caption; illustrations preserve aspect ratio. Do not include private datasets or unpublished results. PyBrush is a public-safe hidden stub until its description is verified. PySimPace links to its original owner; no ownership transfer is implied.

### Research themes and opportunities

`data/research.json` contains the three existing cards, in their existing order. Update their title, summary and tags while preserving the existing three-card layout:

```json
{"title":"Trustworthy learning","summary":"Generative modelling, machine unlearning, robustness, uncertainty and reproducible learning systems.","tags":"Learning theory · Privacy · Reliability"}
```

To add a topic, incorporate it into the relevant existing direction and use the same theme label in publications/projects. A fourth top-level direction requires an explicitly approved layout change; do not silently replace the existing icon or design architecture. The nine interests in About can be maintained in the corresponding About copy in `scripts/build.mjs`; this is prose, separate from the three research cards.

`data/opportunities.json` is a simple array of strings:

```json
["Collaborative academic research and publications", "Scientific software documentation and reproducible research"]
```

Only describe confirmed opportunities. MSc projects require appropriate academic approval. Do not advertise unconfirmed funding or promise supervision, authorship or employment. Keep the contribution recognition wording when changing these entries.

### Form, social links and funding

The Microsoft Forms URL is configured once in `data/links.json`; every generated button uses it:

```json
{
  "site": "https://axiomera-lab.github.io/",
  "interest": "https://forms.cloud.microsoft/e/ffKeTffq77",
  "github": "https://github.com/axiomera-lab",
  "social": {}
}
```

Add confirmed LinkedIn, Instagram, Facebook or X URLs as label/value entries in `social`. Empty objects produce no placeholders. Rebuild after changing any link. Microsoft Forms opens safely in a new tab; this website does not collect personal information. Do not change `site` for localhost preview: canonicals and sitemap must retain the production URL.

Funding data:

```json
{
  "institution": "University of Exeter",
  "institutionLogo": "assets/img/logos/university-of-exeter.png",
  "funder": "Engineering and Physical Sciences Research Council (EPSRC)",
  "funderLogo": "assets/img/logos/epsrc.jpeg",
  "acknowledgement": "Snehil Kumar's doctoral research at the University of Exeter is supported by the Engineering and Physical Sciences Research Council (EPSRC) through a doctoral studentship."
}
```

Logo paths are optional; keep the text if a file is missing. EPSRC branding is used only in funding acknowledgements. Do not imply whole-lab EPSRC funding or invent a grant number. Only use approved institutional assets.

## Quality assurance before publication

Run `node scripts\build.mjs`, `node scripts\check.mjs`, `node --check assets\js\content.js`, `node --check assets\js\site.js` and `git diff --check`. The checker validates JSON, local links and section anchors, image signatures, generated metadata, structured JSON, safe external tabs and exact hero preservation. It does not prove external URLs remain available or replace browser testing.

In Chrome, check the homepage, founder portraits, institutional logos, all directory links, full news pages, project page, citation disclosures and contact page. Check both mailto links in your configured mail client. Click a community button and confirm the correct Microsoft Forms title; do not submit a test response containing personal information. Visit DOI links and compare the actual publisher citation against the data file. Review `VERIFICATION.md` for initial evidence and limitations.

Use Chrome DevTools (F12): Console should show no new errors. Toggle the device toolbar (Ctrl+Shift+M), then test widths 375, 760 and 1280px. Check no horizontal page overflow, usable menus, readable cards and uncut images. Test publication search, each filter, a no-result search and clearing filters. Verify the news advances slowly, loops, pauses on hover/focus and with Pause, and supports Previous/Next. Emulate reduced motion in DevTools Rendering: automatic news movement should stop; the original animation engine retains its own existing reduced-motion behaviour. Compare the hero and original section designs against `templates/home.html`. Check View Source for unique titles, descriptions, production canonical/OG URLs, alt text, JSON-LD, robots and sitemap. Confirm no private documents, credentials or clinical data are included in `git status` or the staged diff.

## Git review, synchronisation and publication

No commit, push, merge or deployment was performed during this update. Do not alter remotes or Git configuration. Review locally:

```bat
git status --short
git diff -- index.html
git diff --check
git diff -- assets/css/site.css assets/js/site.js
```

New files do not appear in ordinary `git diff` until staged. Review them in Sublime first. Make a dated backup of the folder (including uncommitted content) outside this repository before significant maintenance; do not add backups to the public repository. `git fetch` can inspect upstream without changing local files. If the working tree is clean and you intend to synchronise, use `git pull --ff-only`; if not clean, back up and resolve the local work first. Never use destructive reset/clean commands as routine maintenance.

After your explicit review and approval, publish with these exact CMD commands from this folder (current branch is `main`):

```bat
node scripts\build.mjs
node scripts\check.mjs
git diff --check
git add index.html contact.html CONTRIBUTING.html CONTRIBUTING.md README.md VERIFICATION.md AGENTS.md robots.txt sitemap.xml data templates scripts news projects publications team founding-members assets/css/content.css assets/js/content.js assets/img/people assets/img/logos
git diff --cached --stat
git diff --cached
git commit -m "Prepare AXIOMERA website for academic demonstration"
git push
```

The existing branch's upstream is used by `git push`; inspect `git branch -vv` if unsure. Do not change remotes or infer an upstream. GitHub Pages must already be configured for the existing deployment branch/root; verify its workflow/deployment result in GitHub after pushing. A successful push alone does not prove a successful Pages deployment. Do not install a build service: `.nojekyll` and the committed HTML provide static compatibility.

To unstage a mistakenly selected file without discarding edits, use `git restore --staged -- exact-file`. To roll back a published change, first back up uncommitted work, then review `git log --oneline` and use `git revert <reviewed-commit-id>` followed by a reviewed push. Do not rewrite shared history. To recover a local source file, restore it from your backup or copy from an explicitly chosen earlier commit after checking the diff; do not discard unrelated local work. Rebuild after restoring content data.

A future custom domain requires explicit approval: configure DNS and GitHub Pages using the domain's actual records, add the approved `CNAME`, then change `site` in links.json and rebuild all metadata/sitemap. Review HTTPS and canonical redirects. No domain or hosting configuration was changed here.

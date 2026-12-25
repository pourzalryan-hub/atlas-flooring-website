# SEO agent log — atlasrugflooring.com

Twice-weekly runs (Tue/Fri). Each entry: date, post title, slug, target keyword, technical fixes.
Never repeat a topic or target keyword listed here or already in `src/lib/blog.ts`.
**Pick each run's topic from the blog queue in `docs/keyword-map.md` (section 3), in order,** and
skip anything in its "Skip" list. These targets come from real Keyword Planner data.

## Posts that existed before the agent started
| Slug | Topic / keyword |
|---|---|
| best-stair-runner-materials | stair runner materials (wool vs nylon vs polyester) |
| stair-runner-cost-toronto | stair runner cost Toronto |
| carpet-vs-hardwood | carpet vs hardwood |
| hardwood-vs-vinyl-flooring | hardwood vs vinyl |
| best-flooring-basements | best flooring for basements |
| condo-flooring-guide-toronto | condo flooring Toronto |
| how-long-floor-refinishing | how long does floor refinishing take |
| laminate-vs-vinyl-flooring | laminate vs vinyl |
| best-flooring-pets | best flooring for pets |
| flooring-trends-toronto-2024 | flooring trends Toronto |
| carpet-store-toronto-guide | carpet store Toronto |
| carpet-installation-cost-toronto | carpet installation cost Toronto |
| types-of-carpet-toronto | types of carpet |
| how-to-choose-laminate-flooring | how to choose laminate flooring |

## Runs

### 2026-11-20
- **Post:** Stair Runner vs Full Carpet on Stairs: Which Is Right for Your Home?
- **Slug:** `stair-runner-vs-carpeted-stairs`
- **Target keyword:** stair runner vs carpet on stairs (also: runner vs wall-to-wall stair carpet)
- **Technical check (first run of November):**
  - All public pages have titles/meta descriptions (via page or layout metadata).
  - 368 internal links scanned, 0 broken.
  - No `<Image>`/`<img>` missing alt text.
  - Fixed: `/privacy` was missing from the sitemap, so I added it at low priority.
  - Left as-is: `/review` is not in the sitemap. That's correct, because the page is `noindex`.

### 2026-11-24
- **Post:** How Long Does Carpet Installation Take? A Realistic Toronto Timeline
- **Slug:** `how-long-does-carpet-installation-take`
- **Target keyword:** how long does carpet installation take
- **Technical fixes:** none. The monthly check already ran on 2026-11-20.

### 2026-11-27
- **Post:** What Size Area Rug for Your Living Room? A Simple Sizing Guide
- **Slug:** `what-size-area-rug-living-room`
- **Target keyword:** what size area rug for living room
- **Category:** Area Rugs. A secondary topic to keep the mix at about 2 of every 3 posts on carpet or stair runners.
- **Technical fixes:** none (not the first run of the month).

### 2026-12-01
- **Post:** Carpet Underpad Guide: Which Carpet Pad Is Best for Your Home?
- **Slug:** `best-carpet-underpad-guide`
- **Target keyword:** best carpet underpad (also: carpet pad, which underpad for stairs)
- **Technical check (first run of December):**
  - All public pages have titles/meta descriptions (via page or layout metadata).
  - 394 internal links scanned, 0 broken.
  - No `<Image>`/`<img>` missing alt text.
  - Sitemap covers every public route. `/review` is left out on purpose because it's `noindex`.
  - All blog titles are 70 characters or fewer, and all blog descriptions are 70–170 characters.
  - No fixes needed.

### 2026-12-04
- **Post:** Waterfall vs Hollywood Stair Runner: Which Installation Style Is Best?
- **Slug:** `waterfall-vs-hollywood-stair-runner`
- **Target keyword:** waterfall vs hollywood stair runner (also: stair runner installation styles, wrapped stair runner)
- **Technical fixes:** none (monthly check done 2026-12-01).

### 2026-12-08
- **Post:** Stair Runner Installation: What a Professional Install Involves
- **Slug:** `stair-runner-installation`
- **Target keyword:** stair runner installation (also: carpet runner for stairs installation). From keyword-map blog queue #1.
- **Technical fixes:** none (monthly check done 2026-12-01).

### 2026-12-11
- **Post:** Broadloom vs Carpet: What Does "Broadloom" Actually Mean?
- **Slug:** `broadloom-vs-carpet`
- **Target keyword:** broadloom vs carpet (also: broadloom, what is broadloom, broadloom carpet). From keyword-map blog queue #2.
- **Technical fixes:** none (monthly check done 2026-12-01).

### 2026-12-15
- **Post:** Stair Runners for Wood Stairs: Adding a Runner to Hardwood Stairs
- **Slug:** `stair-runners-for-wood-stairs`
- **Target keyword:** stair runners for wood stairs (also: hardwood stairs with runner). From keyword-map blog queue #3.
- **Technical fixes:** none (monthly check done 2026-12-01).
- **Note:** the GBP draft mentions the Dec 18 – Jan 4 holiday closure. The post itself is undated so it stays evergreen.

### 2026-12-18
- **Post:** Modern Stair Runner Ideas: Herringbone, Striped & Patterned Styles
- **Slug:** `modern-stair-runner-ideas`
- **Target keyword:** modern stair runners (also: herringbone / striped / patterned stair runner). From keyword-map blog queue #4.
- **Small fixes:**
  - Changed the hero photo on `stair-runner-installation`. It showed fully carpeted stairs, so it now shows a striped runner (leslieville.jpeg).
  - Changed the hero photo on `stair-runners-for-wood-stairs`. It showed black-painted stairs, so it now shows a runner on stained wood stairs (beaches.jpg).
- **⚠ For Ryan (not fixed):** most stair-runner project photos don't match their write-ups in `src/lib/projects.ts`. For example:
  - `project-stair-runner-yorkville.jpg` shows a black/cream geometric runner, but the text says grey herringbone.
  - `high-park.jpg` shows fully carpeted charcoal stairs, but the text says a navy/cream striped runner.
  - `annex.jpg` shows a beige textured runner, but the text says a navy geometric.
  - `riverdale.jpg` shows a black pinstripe on painted stairs, but the text says cream with a charcoal border.
  - `beaches.jpg` shows a flecked grey runner, but the text says sisal with brass rods.
  - `midtown.jpg` shows a solid black runner, but the text says a red Persian design.
  - `etobicoke.jpg` and `north-york-semi.jpg` show fully carpeted stairs, but the text says runners.
  - `leslieville.jpeg` shows a striped runner, but the text says fully carpeted.
  - `rosedale.jpeg` shows stripes, but the text says a navy border on curved stairs.

  Only Forest Hill is close. Either the photos or the stories need correcting. I didn't change them, because I can't tell which is right. The new post describes each photo only by what's visible and doesn't repeat any project story.

### 2026-12-22
- **Post:** Non-Slip Stair Runners & Carpet: Safer Stairs for Kids, Seniors & Pets
- **Slug:** `non-slip-stair-runners`
- **Target keyword:** non slip runners / non slip carpet for stairs. From keyword-map blog queue #5.
- **Technical fixes:** none (monthly check done 2026-12-01).
- **Still open for Ryan:** stair-runner project photos vs write-ups mismatch (see 2026-12-18 entry).

### 2026-12-25
- **Post:** Stair Runners for Curved Stairs, Winders and Landings
- **Slug:** `stair-runner-for-curved-stairs`
- **Target keyword:** stair runner for curved stairs (also: curved stair runner, winder stairs). From keyword-map blog queue #6.
- **Technical fixes:** none (monthly check is due on the first run of January).
- **Note:** landings are only touched on briefly so queue #7 (stair runner with landing) can go deep next run.
- **Still open for Ryan:** stair-runner project photos vs write-ups mismatch (see 2026-12-18 entry).

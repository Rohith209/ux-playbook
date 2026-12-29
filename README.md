# The UX Playbook

**Understand the psychology. Master the principles. Design better experiences.**

The UX Playbook is an interactive learning and reference platform designed to help UX designers, UI developers, and product designers understand the psychology behind effective digital experiences.

Explore established UX principles, discover the science behind user behavior, learn from real-world product examples, and experiment with interactive demonstrations that bring design concepts to life.

## What you'll find

- **UX Principles:** Explore foundational principles such as Jakob's Law, Hick's Law, Fitts's Law, and the Gestalt principles.
- **Design Psychology:** Understand how perception, memory, attention, and cognitive behavior influence user experiences.
- **Real-world Examples:** Learn how established products apply UX principles in practice.
- **Interactive Demonstrations:** Experiment with practical examples to understand how design decisions affect usability.
- **Nielsen's Heuristics:** Explore all 10 usability heuristics and evaluate interfaces using a practical UX audit toolkit.
- **Learning Progress:** Track your exploration and revisit important concepts.

## Built with

HTML5 · CSS3 · JavaScript

No frameworks, no build step, no network requests. Fonts are bundled.

## Philosophy

Great user experiences are not accidental. They are shaped by an understanding of people, their behavior, and the principles that make digital interactions intuitive.

This playbook brings those principles together in one place.

---

## Run it

Open `index.html` in a browser. For everyday use, serve the folder instead:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Progress, theme and audit data are kept in `localStorage`. Chromium-based browsers don't always keep that data for pages opened directly from disk, so use a local server for anything you want to keep, and use **Save a copy** in the audit toolkit for real audits.

## Structure

```
index.html              Home
chapters/               Six chapter pages
laws/                   One page per principle (20) and heuristic (10)
toolkit/                Usability audit toolkit
css/
  tokens.css            Colour, type and spacing tokens, light and dark themes
  global.css            Reset, base type, page grid
  components.css        All components, demos and the audit toolkit
  responsive.css        Breakpoints, print and forced colours
js/
  content.js            Chapters and the content registry
  content/              Principle and heuristic text, one file per chapter
  utils.js              DOM helpers and form controls
  progress.js           Everything saved in localStorage
  navigation.js         Header, contents, search, theme, reading progress
  figures.js            The illustration for each principle
  interactions.js       The interactive demonstrations
  audit.js              The audit toolkit
  app.js                Renders each page from its content
tools/build-pages.mjs   Regenerates the HTML shells
tests/smoke.cjs         Browser checks for every page
```

The HTML files are thin shells. Each names a page and an id, and `js/app.js` renders it from the content. JavaScript is therefore required.

## Common changes

**Edit text:** change the entry in `js/content/`. Nothing else is needed.

**Add a principle:**

1. Add an entry to the right file in `js/content/`, using an existing one as a template.
2. Add a figure with the same id in `js/figures.js`.
3. Add a demo in `js/interactions.js` and name it in the entry's `demo` field.
4. Run `node tools/build-pages.mjs`.

**Change the look:** start in `css/tokens.css`.

## Test

```sh
npm i -D playwright && npx playwright install chromium
node tests/smoke.cjs
```

This loads every page at four widths and in both themes. It checks for script errors, broken links, overflow, heading order, control names and text contrast. It then operates every demo, search, progress, and the audit toolkit.

## Accessibility

Built with WCAG 2.2 AA as the target: semantic landmarks and headings, full keyboard use, visible focus, status messages for screen readers, no meaning carried by colour alone, and support for reduced motion and forced colours. The automated checks don't replace testing with assistive technology, which has not been done yet.

## Sources and trademarks

Each principle page lists its sources. Product names are used as examples only and belong to their owners. Data inside the demonstrations is invented and labelled as sample data.

Cardo and Fira Sans are used under the SIL Open Font License. See `assets/fonts/`.

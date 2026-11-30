# Design systems

Each folder is one complete design system: tokens, components, templates, guides and a viewer.

| Folder | What it is |
| --- | --- |
| [`jaemans-pages/`](jaemans-pages/) | Jaeman's Pages — the personal site, writing and internal tools. Console (product) and Editorial (writing) modes, dark and light, Korean and English. |

## Using one in a project

Point the agent at the folder, not at a copy of it:

> Design work follows `DesignSystems/jaemans-pages/SKILL.md`. Read it first. A visual change is done only when `scripts/measure-page.mjs` shows it changed.

To vendor a system into a project, copy the folder as a whole and record its version (`tokens.json` → `version`). Never edit the copy; update it by replacing it. Project-specific overrides live in the project.

## Browsing

```
cd jaemans-pages
node scripts/build-catalog.mjs   # after adding a card, doc, template or font
npx serve .                      # then open /index.html
```

# Portfolio prototype — dual-side concept

An experimental redesign that splits the portfolio into two sides: software development and indie game development. It is isolated in `prototype/` so the live site at the repository root keeps working unchanged.

## Preview

Serve the repository root and open `/prototype/`:

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000/prototype/>.

## What is here

- HUD/terminal shell with shared profile panel and status bars.
- Three views: `01 SOFTWARE`, `02 GAME DEV`, `03 ABOUT`, plus a home view.
- Light and dark themes, persisted in `localStorage`.
- Wireframe/model toggle for the profile art.
- Real project content: NookSuite, Fandom TUI, Nether's Reach, and the next game experiment.

## Notes

- NookBin screenshots are used for the NookSuite card for now; NookEdit shots can be added later.
- The NookSuite title links to the live site, with the repository linked separately on the card.

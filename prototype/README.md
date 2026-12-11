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
- Landing page built around the low-poly avatar, with a button on each hand: Software and Game Dev.
- Three views: `01 SOFTWARE`, `02 GAME DEV`, `03 ABOUT`, plus a home view.
- Light and dark themes, persisted in `localStorage`.
- Profile panel with a MODEL / WIREFRAME toggle: MODEL shows `assets/mera.glb` in an interactive `<model-viewer>` (auto-rotate, drag to orbit), WIREFRAME shows the original torus sketch.
- About view with a contact form that prepares an email to `kabelorabalao.dev@outlook.com`.
- Real project content: NookSuite, Fandom TUI, Nether's Reach, and the next game experiment.

## Notes

- `assets/mera.glb` is the supplied full-body avatar, resized to 512px textures and converted to WebP (3 MB → 248 KB). `model-viewer` loads from the Google CDN; the model itself is local.
- NookBin screenshots are used for the NookSuite card for now; NookEdit shots can be added later.
- The NookSuite title links to the live site, with the repository linked separately on the card.
- The contact form uses `mailto:` because the site is static, so it opens the visitor's email app with the message ready to send. Swap in a form endpoint such as Formspree or FormSubmit if direct inbox delivery is needed.

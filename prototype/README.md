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
- Direct contact icons on the landing page: email, GitHub, LinkedIn and itch.io.
- Three views: `01 SOFTWARE`, `02 GAME DEV`, `03 ABOUT`, plus a home view.
- Light and dark themes, persisted in `localStorage`.
- Custom wireframe-avatar favicon at `assets/favicon.svg`.
- About view lists programming languages, engineering skills and tools alongside the profile details.
- Profile panel with a MODEL / WIREFRAME toggle: MODEL shows `assets/mera.glb` in an interactive `<model-viewer>` (auto-rotate, drag to orbit); WIREFRAME swaps in `assets/mera-wire.glb`, the same avatar as edge geometry, on a light render viewport.
- About view with a contact form that prepares an email to `kabelorabalao.dev@outlook.com`.
- Real project content: NookSuite (with NookBin and NookEdit called out), Nether's Reach, and the next game experiment.

## Notes

- `assets/mera.glb` is the supplied full-body avatar, resized to 512px textures and converted to WebP (3 MB → 248 KB). The wireframe `assets/mera-wire.glb` is the supplied edge-converted model, also resized and converted (6.2 MB → 250 KB). `model-viewer` loads from the Google CDN; both models are local.
- NookBin uses its real screenshots; NookEdit uses an editor wireframe illustration until desktop shots are available.
- The NookSuite title links to the live site, with the repository linked separately on the card.
- The contact form uses `mailto:` because the site is static, so it opens the visitor's email app with the message ready to send. Swap in a form endpoint such as Formspree or FormSubmit if direct inbox delivery is needed.

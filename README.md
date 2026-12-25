# Kabelo Rabalao — Portfolio

A dual-sided portfolio for software development and indie game development. The site is static, uses a lightweight hash router, and publishes directly from the repository root through GitHub Pages.

Live at <https://anti00noir.github.io/portfolio_website/>.

## Preview

Serve the repository root:

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000/>.

## What is here

- HUD/terminal shell with shared profile panel and status bars.
- Landing page built around the low-poly avatar, with a button on each hand: Software and Game Dev.
- Direct contact icons on the landing page: email, GitHub, LinkedIn and itch.io.
- Four views: `01 SOFTWARE`, `01.1 NOOKSUITE` (case study), `02 GAME DEV`, `03 ABOUT`, plus a home view.
- Download CV is available from the top bar on every view.
- Light and dark themes, persisted in `localStorage`.
- Custom wireframe-avatar favicon at `assets/favicon.svg`.
- About view opens with an open-to-work snapshot (role, availability, education, location, email) and lists programming languages, engineering skills and tools alongside the profile details.
- Profile panel with a MODEL / WIREFRAME toggle: MODEL shows `assets/mera.glb` in an interactive `<model-viewer>` (auto-rotate, drag to orbit); WIREFRAME swaps in `assets/mera-wire.glb`, the same avatar as edge geometry, on a light render viewport.
- Contact form posts to FormSubmit for direct inbox delivery, with a `mailto:` fallback if the endpoint is unavailable. A copy-email button is available in both the contact form and the open-to-work panel.
- Real project content: NookSuite (one case study plus NookBin and NookEdit modules), Nether's Reach, and the next game experiment.

## Contact form setup

The form posts to `https://formsubmit.co/ajax/kabelorabalao.dev@outlook.com` (set on the form's `data-endpoint`) and uses the same address in the form's `action` fallback. FormSubmit requires a one-time activation:

1. Submit the form once from the deployed site.
2. Open the activation email sent to `kabelorabalao.dev@outlook.com` and confirm the address.
3. Submit again to verify delivery.

To use a different service, replace both `action` and `data-endpoint` in `index.html`. The form falls back to a prepared `mailto:` if the request fails.

## Notes

- `assets/mera.glb` is the supplied full-body avatar, resized to 512px textures and converted to WebP (3 MB → 248 KB). The wireframe `assets/mera-wire.glb` is the supplied edge-converted model, also resized and converted (6.2 MB → 250 KB). `model-viewer` loads from the Google CDN; both models are local.
- Case-study screenshots are ten 1600×1000 assets captured from the released NookBin 0.2.1 extension and the NookEdit 0.6.0 desktop build against a fictional demo library (`Harbor & Pine`), including page insert, inline form filling, annotation, redaction, password protection, document properties, and certificate signature views, with NookBin driven in a clean Edge profile over a neutral local upload page. No real documents, personal filenames, or user paths appear in them.
- The NookSuite title links to the live site, with the repository linked separately on the card and in the case study.
- The case study is reachable at `#nooksuite`; the top navigation keeps Software active while it is open.
- The contact form falls back to `mailto:` when no endpoint is configured or the request fails. Without JavaScript, the form's `action` posts directly to FormSubmit.
- Every push to `main` republishes the repository root with GitHub Pages; there is no build step.

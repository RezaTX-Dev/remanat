# REMNANT — Efficient Local AI

A bold, responsive static concept site for REMNANT. The redesign uses a midnight-indigo palette with cyan, violet and coral accents, an animated layered system illustration, pointer-responsive hero art, an animated concept ticker, an interactive architecture walkthrough, detailed proposed technical areas, a phased roadmap, a launch-status console and an FAQ.

The content is intentionally honest about what has and has not been verified. It includes no token purchase flow, fabricated tokenomics, contract address, audit claims, benchmark figures or launch date. Architecture visuals and roadmap phases are labeled as concepts or plans, not shipped features or completed work.

## Run locally

No framework installation, API key or backend is required. With Python 3 installed, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static file server also works.

## Build static files

```sh
./build.sh
```

The ready-to-serve site is written to `dist/`. Relative asset references support both a custom domain and a GitHub Pages project path.

## Publish on GitHub Pages

1. Upload the project files to a GitHub repository.
2. In **Settings → Pages**, choose **Deploy from a branch** and publish the `main` branch from the repository root.
3. Alternatively, run `./build.sh` and publish the contents of `dist/` with your chosen Pages workflow.

The site can also be hosted by any static-file provider. It does not require a server, database or wallet connection.

## Safe launch edits

Update the launch-status rows in `index.html` only after the related information has been independently verified. Before adding a contract address, verify the deployment on the official BNB Chain explorer and link to the actual record. Publish tokenomics and security materials only when the source documents exist. Add the real public site URL to canonical and social metadata after a domain is selected; no address is guessed here.

The roadmap uses proposed milestones, not dates or completion claims. The technical illustrations are conceptual and contain no claimed memory-saving percentage. Review all copy, token details, legal disclosures and links with qualified advisers before any public token launch.

## Files

- `index.html` — page content, metadata, architecture story, roadmap, FAQ and launch-status placeholders.
- `styles.css` — responsive visual system, layered layout, animation and reduced-motion behavior.
- `app.js` — mobile menu, scroll progress, interactive workflow, reveal effects and decorative particle network.
- `remnant-mark.svg` / `favicon.svg` — original vector brand mark and tab icon.
- `manus-routes.json` — page-route manifest for the managed preview environment.
- `build.sh` — dependency-free static build.

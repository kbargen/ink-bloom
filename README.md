# Ink Bloom

A small, single-page canvas toy: click or drag anywhere to bloom particles that drift, fade, and blend into soft ink-like trails.

## Running it

No build step or dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder locally and open it there:

```powershell
./serve.ps1
```

This starts a minimal static file server at `http://localhost:8080/`.

## Controls

Click the `☰` button (top right) to show/hide the controls panel:

| Control | Effect |
| --- | --- |
| Hue mode | `Rainbow` cycles hue over time, `Fixed color` uses one hue, `Mono` varies shade/lightness of one hue |
| Hue | Base hue used by `Fixed` and `Mono` modes |
| Particles per bloom | How many particles spawn per click/drag step |
| Spread force | Initial particle speed |
| Gravity | Downward pull applied to particles each frame |
| Fade trail | How quickly the canvas trail fades to black |
| Particle size | Base radius of each particle |
| Clear canvas | Wipes the canvas and removes all particles |

## Files

- `index.html` — page structure and controls markup
- `style.css` — layout and panel styling
- `app.js` — particle simulation and input handling
- `serve.ps1` — tiny PowerShell static file server for local testing

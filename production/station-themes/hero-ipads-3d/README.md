# Hero visual: 3 iPads in 3D (station themes LP)

- `tool/`: the control page (artifact "iPad stack 3D set-up"). It's real 3D in WebGL (three.js 0.169.0 from cdn.jsdelivr.net).
  - The model is an iPad Air 11 at real proportions: 420 × 583 px, 14.3 px thick (6.1 mm). It has a rounded metal rim, glass front, front camera on the long bezel, two raised volume buttons and a flush strip on the right rim, and a top button.
  - Body colours: space grey, space black, silver. Bead-blasted aluminium (fine roughness grain).
  - Measured from Apple's iPad Air 11 (M4) Space Gray gallery photos (via istyle.hu, product MH304HC/A), on the flat back view (5.24 px/mm):
    - Volume buttons: pill-shaped, about 9.5 mm long and 3.2 mm wide, 2.3 mm apart, the first starting 20 mm from the top. They're raised about 0.45 mm and sit in a fine dark groove.
    - Back camera ring: about 11.8 mm across, about 13 mm in from the top corner.
    - Pencil magnet strip lower on the right rim: flush.
    - ⚠ The top button's length and position weren't measured.
  - Joe poses the iPads there and copies the settings JSON. The old `thickness` value is kept in the JSON but no longer changes the model.
- `render.js`: renders a settings file at 2× with a transparent background. three.js is served from a local npm copy:
  `npm i three@0.169.0` (in a scratch folder), then
  `THREE_DIR=<that>/node_modules/three NODE_PATH=$(npm root -g) node render.js settings.json out.png`
- `fade.py`: applies the bottom fade to the pixels after the render.
- `cfg-joe-v2.json`: Joe's settings (26 Dec), unchanged. `render-joe-v2-transparent.png` is the 2560 × 1480 render; `render-joe-v2-on-black.png` shows it on black.
- `cfg-row3.json`: the earlier row pose.
- Screens: 6 screens × 7 themes, Figma exports (iPad Portrait, 2×, WebP q88) of the "Station screen /" component sets: Home (`screens/<theme>.webp`), Calling, In call, Rating, Choices, Languages (`screens/<screen>-<theme>.webp`). Each device has `img` (theme) and `scr` (screen; missing = Welcome/Home).
- Lighting: a studio environment with softboxes for the metal; the glass has its own dimmer reflections so the screens stay true. Neutral tone mapping.

## Editable copy in Figma (26 Dec 2026, 21:11 UTC)
- `render-layers.js` exports, for each iPad of a settings file: `device-n.png` (the body with a transparent hole where the screen is), `glass-n.png` (reflections only, used with Screen blend) and `corners.json` (the screen corners and 80 projected strips per screen).
  `THREE_DIR=… NODE_PATH=$(npm root -g) node render-layers.js cfg-joe-v2.json <outdir>`
- The tool's render mode has `PARAMS.only` (device index) and `PARAMS.layer` (`device` or `glass`). `window.__corners()` and `window.__strips(N)` return projected screen points. The normal control page is unchanged.
- Figma has no perspective transform. Each screen is therefore 80 vertical strips; each strip is a skewed frame holding a clipped, scaled instance of the source component. Maximum error is about 0.45 px.
- Figma file `qK3KyrNBtBinTTvl8DsFYP`, page `4454:21818`:
  - Visual (v4, 28 Dec): "Hero visual · 3D iPads (editable screens)" `4654:2630`, inside Hero `4625:2480`.
  - Source screens: "Edit screen here · Left iPad" `4636:2508`, "· Middle iPad" `4636:2550`, "· Right iPad" `4636:2586`. Swap the instance inside one, or drop an image on it (834 × 1194), and the 3D screen follows.
  - The device and glass PNGs are baked from Joe's settings (now `cfg-joe-v4.json`). A new pose needs a new export.

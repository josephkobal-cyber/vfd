# Hero visual: 3 iPads in 3D (station themes LP)

- `tool/`: the control page (also an artifact, "iPad stack 3D set-up"). Joe poses the iPads there and copies the settings JSON.
- `render.js`: renders the final image from a settings file at 2×, with a transparent background:
  `NODE_PATH=$(npm root -g) node render.js settings.json out.png`
- `cfg-row3.json`: the default pose ("Row, edges to viewer", after Joe's reference angle). `preview-row-on-black.png` shows it on black.
- The screens are Figma exports of "Station screen / Home", iPad Portrait (7 themes), as WebP.

# Hero visual: 3 iPads in 3D (station themes LP)

- `tool/`: the control page (artifact "iPad stack 3D set-up"). It's real 3D in WebGL (three.js 0.169.0 from cdn.jsdelivr.net).
  - The model is an iPad Air 11 at real proportions: 420 × 583 px, 14.3 px thick (6.1 mm). It has a rounded metal rim, glass front, front camera on the long bezel, two raised volume buttons and a flush strip on the right rim, and a top button.
  - Body colours: space grey, space black, silver.
  - Joe poses the iPads there and copies the settings JSON. The old `thickness` value is kept in the JSON but no longer changes the model.
- `render.js`: renders a settings file at 2× with a transparent background. three.js is served from a local npm copy:
  `npm i three@0.169.0` (in a scratch folder), then
  `THREE_DIR=<that>/node_modules/three NODE_PATH=$(npm root -g) node render.js settings.json out.png`
- `fade.py`: applies the bottom fade to the pixels after the render.
- `cfg-joe-v2.json`: Joe's settings (26 Dec), unchanged. `render-joe-v2-transparent.png` is the 2560 × 1480 render; `render-joe-v2-on-black.png` shows it on black.
- `cfg-row3.json`: the earlier row pose.
- Screens: 6 screens × 7 themes, Figma exports (iPad Portrait, 2×, WebP q88) of the "Station screen /" component sets: Home (`screens/<theme>.webp`), Calling, In call, Rating, Choices, Languages (`screens/<screen>-<theme>.webp`). Each device has `img` (theme) and `scr` (screen; missing = Welcome/Home).
- Lighting: a studio environment with softboxes for the metal; the glass has its own dimmer reflections so the screens stay true. Neutral tone mapping.

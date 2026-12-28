# Fix Auto logo (SVG)

Traced 28 Dec 2026 18:30 UTC from the logo PNG Joe supplied (Fix Auto's `FNC_fixauto_vert_collision_logo.png`, 2000 × 1174).

- `fixauto-logo.svg`: as supplied, a white mark on navy `#003157`, 2000 × 1174 viewBox.
- `fixauto-logo-white.svg`: white mark only, transparent, cropped to the mark (+8 px).
- `fixauto-logo-navy.svg`: the same in navy `#003157`, for light backgrounds.

Method: threshold at 50% luminance, then potrace (`potracer`, alphamax 1, opticurve). The render matches the source within 1 px everywhere (0.19% of the mark's pixels differ, all on anti-aliased edges). About 6 KB each, one path.

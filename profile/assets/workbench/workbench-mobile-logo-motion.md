# workbench-mobile: motion contract

Original AI workbench composition. Three physical rails, material carriers,
processing stations and usable outputs. The official logo is fixed in the
header, with unchanged canonical path and presentation attributes. Manrope
450/700 is outlined from the canonical brand font. No Galaxy artwork or
celestial animation is reused.

Canvas: 480 × 560, dark, native phone composition.
Duration: 16 seconds, infinite loop. GIF: 15 fps, 240 frames, under 4,000,000 bytes.
SVG master and browser derivative: each under 250,000 bytes.

The durable numeric layout is `workbench-mobile-motion-data.json`.
Executable recipe: `workbench-mobile-logo-animation.mjs`, with `workbench-motion.mjs`.

Logo, headline, labels, rails, fixed input objects and complete finished
outputs are visible from time zero and never move. Moving carriers are
additional explanatory material; they do not represent actual live activity.

For lane i, p = (t / 8 + i / 3) modulo 1. A carrier moves horizontally from
fromX to toX; cubic smoothstep easing (3p² - 2p³). Its opacity is sin(πp)²,
so wraparound is invisible. Before the processing station its face uses the
input color; after it, the output color. The material retains its geometry.
Scanner y is scannerY + scannerTravel × (1 - cos(2πp)) / 2. The finished object's
outline opacity is 0.14 + 0.32 × (1 + cos(2πp)) / 2. All animations repeat twice
in the 16-second master loop. Numeric state at 16 s equals zero exactly.

Browser CSS uses 64 linear samples per 8-second cycle and is active only for
prefers-reduced-motion: no-preference. The comparison and README explicitly
choose the complete static PNG when reduced motion is active. Static PNG is
the exact raster first frame. Raster recipes flatten the transparent outer
edge against the intentionally opaque theme background for efficient GIF
encoding. Source SVG master preserves its small transparent outer edge.

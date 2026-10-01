# Company profile artwork: KI-Werkbank

Headline: **TODOs in. Ta-das out.** TODO is the developer task marker;
“ta-da” is the little celebration when useful work is done. The three
production lanes connect tasks to workflows, documents to answers, and
building blocks to tools.

Workflow: animate
Source route: existing-svg
Provider state: not-eligible
Approval state: not-required
Local-tool approval: not-required
Motion readiness: ready
Animation delivery: completed

## Branding and source

The official logo's paths and presentation attributes are preserved exactly.
The light composition uses the canonical black mark; dark and phone use the
white mark. The original blue AI accent is unchanged. Canonical logo SHA-256:
light `05fc7efdc5bf7d68f94861021fdc79a85dd7437d5296e95f696644b2048073e9`;
dark `799b125d59a6044c360029fb42b693b73b0987607d72456559c26d35ed2ebf39`.

Manrope 450/700 is outlined from the company font. The workbench geometry and
motion renderer are original. Each variant includes a static SVG master,
CSS animation derivative, numeric layout, human motion contract, executable
frame recipe, PNG first frame and GIF. Previous design proposals remain in
the local workspace.

## Delivery

Desktop: 960 × 560, light/dark. Phone: independent 480 × 560 composition.
GIFs loop infinitely for 16 seconds at 15 fps (240 frames). All content is
visible in the first frame; logo and typography stay fixed. The numeric
16-second state exactly matches zero. See each `*-logo-motion.md` for motion
rules and `*-logo-animation.mjs` for deterministic export parameters.

The profile README chooses GIFs for regular motion, PNGs for reduced motion,
and the phone composition at 640 px and below. Desktop theme selection uses
GitHub's actual theme. Reduced-motion desktop uses the complete dark PNG to
avoid GitHub rewriting compound theme/media queries. The optional browser
SVG derivative also honors reduced motion. Native links remain below the
image; the image itself links to the company website.

## Validation

All three static masters passed strict SVG validation and canonical logo
parity. All recipes passed the unmodified deterministic checker. Final GIFs
passed the unmodified animated-image inspector: clean metadata, 240 frames,
16-second duration, infinite loop, less than 0.43 MB each. Both SVG forms are
under 107 KB. PNG pixels match the exact first frame.

Browser previews passed desktop light/dark and phone light/dark, including
opposite OS/GitHub themes, correct source selection and aspect ratio, visible
motion, stable reduced-motion PNGs and no overflow. The local viewer and
standalone SVG also passed their motion controls. Validation receipts and
screenshots are retained in the task workspace.

Export tooling deviation: the installed exporter forces `-gifflags 0`, which
exceeds the 4 MB budget. A reviewed temporary copy uses native FFmpeg
`+offsetting+transdiff` delta encoding. Its frame, timing, structural and
metadata checks are retained; the installed skill and global tools are
unchanged. Every final GIF also passes the unmodified standalone inspector.

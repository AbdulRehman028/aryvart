# Design

## Idea

The six-colour ring in the Aryvart logo drives the whole site. It is the 3D object in the hero, the source of every colour and of the lines that illustrate each page.

- **Hero:** the ring turns to the job a visitor picks. It shows each job once, then waits. Choosing a job stops the tour.
- **Product posters:** each AI product owns one ring colour: magenta, yellow, orange or blue.
- **Split board:** visitors divide a workflow between AI and their own people. Tasks marked `always` stay with people. The result travels to the contact form as `?plan=workflow.012` and is rebuilt from known tasks only (`src/lib/plan.ts`).
- **Inner pages:** each takes one ring colour and a flat drawing made of "metro lines", the ring's colours unrolled (`src/components/ring/PageArt.tsx`, geometry in `src/lib/lines.ts`). The lines draw the page's idea: a knot that straightens (solutions), systems joining at an interchange (technology), a question mark (insights), three linked stations (company). The owner found 3D on every page too much, so 3D belongs to the homepage hero only.
- **Closing section:** every line leads into the ribbon of its own colour on the logo ring, which surrounds the visitor's idea.

## Logo

The mark was redrawn as a vector from the logo on the owner's earlier public site. That logo carries the line "Staffing | Outsourcing", which is left out because staffing must not appear on Aryvart. The owner should approve the redrawn mark or supply the original vector file. Geometry and colours live in `src/lib/ring.ts`; `app/icon.svg` uses the same shapes.

## Type

Bricolage Grotesque for headings and Hanken Grotesk for text, both self-hosted under the SIL Open Font License (`src/fonts/`).

## Ring image

`public/images/ring-hero.webp` is a capture of the 3D ring in its opening pose. It shows first, and stays when 3D is unavailable, too slow or unwanted. After changing the scene, capture it again at time zero on a transparent 680 x 680 canvas at double density, or the picture will jump when the 3D version appears.

## Form

`src/components/ring/Select.tsx` is a custom dropdown that follows the ARIA select-only combobox pattern: arrow keys, Home, End, typing, Enter, Escape and Tab. A hidden required input carries the value. Fields show one border that changes colour on focus, with a soft halo.

## Contact details

`contactDetails` in `src/content/companies.ts` feeds the footer, the contact page and the search-engine data. The owner supplied it on 28 December 2026.

## Motion

Reduced-motion preferences remove the 3D scene and every loop. There is no pause button, matching the owner's decision for CloudNausor, so WCAG 2.2.2 (Pause, Stop, Hide) is not fully met.

## Content to approve

- English copy in `src/content/home.ts` and its French draft.
- Platform logos (`public/images/platforms/SOURCES.md`). The page states that no partnership is implied.

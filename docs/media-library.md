# IOTSL technology media library

## Visual direction
Use real high-resolution technology photographs, cinematic crops, a navy material treatment, fine orbital lines and restrained cyan accents. These complement the original procedural orbit; they do not replace its interactive service selection. Keep all images illustrative rather than implying IOTSL-owned facilities, students, clients, equipment or completed work.

## Architecture
- `src/types/media.ts`: typed image keys and asset metadata.
- `src/constants/media.ts`: the single image catalogue with descriptive alt text, focal points, photographers, source pages and provider licenses.
- `src/lib/media.ts`: deterministic CDN transforms and a seven-width responsive source set, from 320px to 1920px.
- `TechImage`: async decoding, explicit image dimensions, native lazy loading, high-priority hero loading, restrained fade-in and a meaningful failure state.
- `TechVisual`: a consistent image treatment with orbital accents and optional editorial captions.
- `src/styles/media.css`: isolated media styles, fixed aspect ratios, mobile layouts, reduced-motion and forced-colors support.
- `/image-credits`: a public photographer/source directory linked from the footer.

## Placement
Hero: circuit-board photography behind the original interactive orbit.
Home: manual story-carousel photography, individual service-chapter photographs and a virtual-learning image in the Academy feature.
Services: alternating discipline images and matching detail-page visuals.
Academy: a wide introductory learning image, discipline photographs on programme cards and matching course-page photography.
Existing founder portraits and approved project images are preserved; no stock image is substituted for evidence of delivered client work.

## Source register
| Key | Photographer | Provider | Original source |
| --- | --- | --- | --- |
| hero | Ivan Chumak | Pexels | https://www.pexels.com/photo/high-resolution-macro-of-a-circuit-board-with-chips-40342986/ |
| software | Markus Spiske | Unsplash | https://unsplash.com/photos/captcha-cvBBO4PzWPg |
| ai | Jakub Pabis | Pexels | https://www.pexels.com/photo/close-up-of-computer-circuit-board-components-36169769/ |
| data | ThisIsEngineering | Pexels | https://www.pexels.com/photo/graph-on-laptop-screen-3861957/ |
| video | Genie Music | Pexels | https://www.pexels.com/photo/close-up-of-camera-lens-17145198/ |
| academy | Czapp Árpád | Pexels | https://www.pexels.com/photo/woman-sitting-by-desk-working-on-laptop-in-darkness-16058830/ |

Pexels and Unsplash license pages were checked during implementation. They permit website use and modification; attribution is appreciated, not required. Subjects and providers must not be presented as endorsing IOTSL. Keep source and license information when replacing assets. No generated asset is imported: the image-generation service failed, so the hero uses licensed photography with original interactive overlays instead.

## Extending or replacing an image
Change its one catalogue entry to update every placement. Use stable, approved CDN URLs rather than random image endpoints. Keep alt text factual and include the actual photographer/source. Set `position` to preserve the subject when cropped. New disciplines require a typed key and an approved asset; do not select arbitrary runtime URLs. The current transform helper supports Pexels and Unsplash only; add an explicit provider adapter before using another CDN. For local approved assets, import from `src/assets` and extend the helper rather than referencing `/src/assets` URLs.

The library is frontend configuration, not an added CMS. Existing project and team image fields remain dashboard-managed. No backend records were changed for this visual enhancement.

## Verification
Added contract and browser regression tests in `tests/media-contracts.test.mjs` and `tests/media.spec.ts`. Run `node --test tests/media-contracts.test.mjs`, `npx playwright test tests/media.spec.ts`, strict type checks and the production build in an execution-enabled environment. Tests and measured performance were not run in this editor. Verify source-image delivery on the published host, the CSP, 360px layouts, dark/light modes, keyboard carousel operation, reduced motion and the blocked-image fallback.

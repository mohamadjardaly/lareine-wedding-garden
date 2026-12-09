# La Reine Wedding Garden — modern bilingual preview

## Local preview

From this folder:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/` and `http://localhost:8000/social.html`. The gallery requires HTTP serving because PhotoSwipe is bundled as local ES modules.

## Implementation

- Plain HTML, CSS, and vanilla JavaScript.
- English and Arabic content with RTL Arabic section and language switch.
- Local PhotoSwipe 5.4.4 assets in `assets/photoswipe/` with its license notice.
- Local photos from the supplied brief; confirm publication rights and credits before launch.
- `assets/logo-transparent.png` is a cleaned transparent export of the original artwork from the public Instagram profile image; `assets/logo-instagram.jpg` is retained as the source reference. Confirm logo usage and replace with an official high-resolution transparent SVG/PNG if provided.
- Mobile sticky actions for “Ask about your date” and Directions.
- WhatsApp drafts are editable and never sent automatically.
- `assets/site-config.js` is the single editable source for venue links and gallery metadata.
- `A Wedding at La Reine` is a locally rendered sequence using distinct supplied stills for Ceremony, Dinner, and Night Celebration; it does not claim a matched-angle transformation.
- The three SVG QR codes are local assets for Instagram, Google Maps, and direct WhatsApp. No website QR is included because no public website URL is known.

## Owner-confirmation checklist

- [ ] Confirm the preview WhatsApp number `+961 70 618 210` is the official booking number.
- [ ] Confirm capacity by layout: seated, standing, ceremony, dance floor, and seasonal limits.
- [ ] Confirm packages, inclusions, pricing, deposits, cancellation policy, and fees.
- [ ] Confirm parking, guest drop-off, accessibility, and restroom details.
- [ ] Confirm catering policy, menus, outside vendors, and dietary options.
- [ ] Confirm the rain/weather plan and any covered or indoor backup space.
- [ ] Confirm operating hours, visit hours, and response hours.
- [ ] Approve the supplied gallery photos, rights, photographer credits, and captions.
- [ ] Provide and approve the official logo and final brand usage.

## Sources / references

- Instagram: https://www.instagram.com/lareineweddinggarden/
- Google Maps: https://www.google.com/maps/search/?api=1&query=La+Reine+Wedding+Garden+Maghdoucheh&query_place_id=ChIJkeonPNzxHhUR5XEdudyXQIk
- Venue directory: https://www.qa3at.com/en/lb/p/la-reine-maghdouche
- Mirrored venue post reference: https://www.findglocal.com/LB/Sa%C3%AFda/182268595209310/La-Reine-Wedding-Garden

## Testing report

Static checks cover both HTML pages, local assets, RTL markers, exact external link destinations, URL-decoded WhatsApp drafts, PhotoSwipe import paths, QR SVG/XML structure, and the three-scene sequence hooks. The local HTTP server should be used for testing module loading. Browser screenshot/recording capture and Lighthouse mobile audit still need to be run in an environment with browser automation and Lighthouse available; no deployment or venue contact was performed.

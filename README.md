# La Reine Wedding Garden

Responsive, dependency-free static preview for La Reine Wedding Garden in Maghdoucheh (مغدوشة), near Saïda / Sidon, South Lebanon.

## Local preview

From this folder, run:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/` for the main page and `http://localhost:8000/social.html` for the link-in-bio page. Stop the server with `Ctrl+C`.

## Included

- `index.html` — English and Arabic venue page, WhatsApp appointment/date enquiry drafts, gallery, location/contact actions, and conservative FAQ.
- `social.html` — quick links plus downloadable SVG QR codes for Instagram, Google Maps, and direct WhatsApp.
- `assets/` — five supplied JPEGs and the three QR SVGs.

The supplied photos are treated as provided venue imagery. Confirm publication rights, photographer credits, and final captions before launch. No website QR is included because the public website URL is not known.

## Reference links

- Instagram: https://www.instagram.com/lareineweddinggarden/
- Google Maps: https://www.google.com/maps/search/?api=1&query=La+Reine+Wedding+Garden+Maghdoucheh&query_place_id=ChIJkeonPNzxHhUR5XEdudyXQIk
- Public phone: `+961 3 250 795`
- WhatsApp preview: https://wa.me/96170618210
- WhatsApp reference: https://www.findglocal.com/LB/Sa%C3%AFda/182268595209310/La-Reine-Wedding-Garden
- Venue directory: https://www.qa3at.com/en/lb/p/la-reine-maghdouche

## Owner-confirmation checklist before launch

- [ ] Confirm the WhatsApp number `+961 70 618 210` and whether it is the official booking number.
- [ ] Confirm capacity by layout: seated, standing, ceremony, dance floor, and any seasonal limits.
- [ ] Confirm packages, inclusions, pricing, deposits, cancellation policy, and taxes/fees.
- [ ] Confirm parking, guest drop-off, valet, and accessibility details.
- [ ] Confirm catering policy, menu options, outside vendors, and dietary accommodation.
- [ ] Confirm the rain/weather plan and any covered or indoor backup space.
- [ ] Confirm operating hours, visit hours, and response hours.
- [ ] Approve the five supplied gallery photos, usage rights, credits, and captions.
- [ ] Provide and approve the official logo, brand usage, and final contact details.

## Verification notes

The pages use inline CSS only, no JavaScript, frameworks, backend, analytics, external fonts, or external runtime dependencies. Appointment links contain editable URL-encoded English and Arabic drafts; visitors must review and send them. Each QR SVG was generated locally from its intended URL with a standard encoder and checked for exact encoder-output/geometry match and a four-module quiet zone. A QR decoder was not available in this environment, so camera-style decode could not be independently completed. Static HTML, link, XML, and local HTTP checks passed; screenshot-based 360px/desktop browser inspection was not possible because the browser access host was unavailable.

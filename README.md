# Mor Mahal — Digital Wedding Invitation

Mor Mahal is a Mughal-inspired shaadi invitation with lotus and peacock motifs, built as a single static page with plain HTML, CSS and vanilla JavaScript. There is no build step.

This copy is the English version of the family's printed Urdu card for **Iqra Sharif & Osama**: Mehndi on Thursday 24 December 2026 at Gulshan-e-Rehmat, Sadar Din Colony, Bahawalnagar, and Barat on Friday 25 December 2026, 2:00 PM, at Al-Quraish Marriage Hall, Bahawalnagar.

## Sections

1. **Intro reveal**: carved palace doors that swing open. The guest's first tap also starts the music.
2. **Hero**: names, date, venue and *RSVP* / *View schedule* buttons laid over the invitation art work.
3. **Dawat-e-Shaadi**: Surah Ar-Rum 30:21, then tap the wax seal and the letter slides out of the envelope.
4. **The Venue**: a photo of the Barat hall, the address, a QR code and an *Open in Maps* link.
5. **Wedding Events**: Mehndi and Barat on a timeline whose line draws itself as you scroll.
6. **Countdown**: a live days / hours / minutes / seconds counter to the Barat.
7. **RSVP**: a form with inline validation and a thank-you state.
8. **Your Hosts** and footer.

## Responsive layout

- **Phones and tablets (under 1024px):** a single full-width column. Hero text is sized in container units, so it stays locked to the artwork at every width, down to 320px.
- **Laptops and desktops (1024px and up):** the invitation card sits centre-stage in a full-height hero, over a soft blur of its own artwork. The sections below run full width, and the venue switches to a photo-beside-details layout.
- Respects `prefers-reduced-motion`.

## Background music

The track lives at **`assets/audio/tum.mp3`** ("TUM" by Murtaza Qizilbash).

It plays through a single `<audio loop>` element with no visible controls. The page calls `play()` inside the guest's first tap on the intro, which satisfies browser autoplay-with-sound rules. It does not rely on page-load autoplay, which browsers silently block.

## Customising

| What | Where |
| --- | --- |
| Names, dates, venue, events, all copy | `index.html` |
| Countdown target | `data-countdown` on the countdown section (ISO date with timezone) |
| Map link and QR code | `data-qr` and the *Open in Maps* `href` in the venue section |
| Where RSVPs go | set `data-whatsapp="92XXXXXXXXXX"` on the form to receive each RSVP as a WhatsApp message; if it's left empty, guests only see the thank-you message |
| Colours, fonts, hero text placement | `css/theme.css` |
| Shared layout and components | `css/base.css` |
| Behaviour (intro, music, reveals, envelope, countdown, RSVP) | `js/main.js` |

## Run locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Image credits

The hero artwork is the supplied invitation template, and `assets/img/venue.webp` is the family's photo of the hall. The countdown backdrop was sourced from Pinterest as a stand-in:

- `assets/img/countdown.jpg` — https://i.pinimg.com/originals/b4/2f/c5/b42fc5b7d3f81bc296cedb0ff802f2ee.jpg

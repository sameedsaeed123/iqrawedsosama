# Mor Mahal — Digital Wedding Invitation

Mor Mahal is a Mughal-inspired shaadi invitation with lotus and peacock motifs, built as a single static page with plain HTML, CSS and vanilla JavaScript. There is no build step.

Sample couple: **Mahnoor & Zain**. Every name, date and venue is placeholder text you can edit.

## Sections

1. **Intro reveal**: carved palace doors that swing open. The guest's first tap also starts the music.
2. **Hero**: names, date, venue and *RSVP* / *View schedule* buttons laid over the invitation artwork.
3. **Our Moments**: a polaroid photo wall that flies in as you scroll.
4. **Our Story**: tap the wax seal and the letter slides out of the envelope.
5. **Our Venue**: a full-bleed photo, the address, a QR code and an *Open in Maps* link.
6. **Wedding Events**: a timeline whose line draws itself as you scroll.
7. **Countdown**: a live days / hours / minutes / seconds counter.
8. **RSVP**: a form with inline validation and a thank-you state.
9. **Gift registry** and footer.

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

The hero artwork is the supplied invitation template. The photos below were sourced from Pinterest as stand-ins. Replace them with the couple's own photos before sharing publicly.

- `assets/img/moment-1.jpg` — https://i.pinimg.com/originals/8e/d1/52/8ed152678859d57186d9dce4618e4135.jpg
- `assets/img/moment-2.jpg` — https://i.pinimg.com/originals/3d/95/44/3d95442b7a975808a8241407f8116422.jpg
- `assets/img/moment-3.jpg` — https://i.pinimg.com/originals/e2/d5/56/e2d5563c72c0acd0fb6abc6b06394fd3.jpg
- `assets/img/moment-4.jpg` — https://i.pinimg.com/originals/6c/86/61/6c8661f9d5d30f3db928a9112c8f70fb.jpg
- `assets/img/venue.jpg` — https://i.pinimg.com/originals/3c/ab/7d/3cab7d12646ff6b70ec92a4d03c536f8.jpg
- `assets/img/countdown.jpg` — https://i.pinimg.com/originals/b4/2f/c5/b42fc5b7d3f81bc296cedb0ff802f2ee.jpg

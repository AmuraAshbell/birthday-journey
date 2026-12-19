# A Birthday Story Written For You

A cinematic, mobile-first birthday website: intro film, a 3D memory book with 7 chapters, a letter, a surprise gift and a closing scene.
Plain HTML + CSS + JavaScript. No frameworks, no build step.

## Run it locally
- Quick look: double-click `index.html`.
- Better (music/video load reliably): in this folder run `python3 -m http.server 8000`, then open http://localhost:8000
- On your phone: open that address using your computer's local IP (same Wi-Fi), or upload the folder to Netlify Drop / GitHub Pages / any host and send her the link.

## Everything you edit lives in `js/script.js`, in the `CONFIG` object at the top
| What | Where in CONFIG |
|---|---|
| Her name, your name, her age | `herName`, `myName`, `age` |
| Intro sentences | `introLines` |
| Chapter I text | `chapter1` |
| Photos, dates, titles, descriptions (Chapter II) | `memories` (add or delete rows freely) |
| Timeline (Chapter III) | `timeline` |
| The 10 folded notes (Chapter IV) | `reasons` (`short` = on the paper, `long` = when unfolded) |
| The letter (Chapter V) | `letter` (the "Dear ..." and signature are added for you) |
| The surprise (Chapter VI) | `surprise` |
| Final message (Chapter VII) | `finalMessage` (5 paragraphs) |
| Last words above the closed book | `closing` |

## Photos
1. Put your pictures in `assets/images/` (square-ish, ~800 px wide, under 300 KB each keeps it fast).
2. Name them `memory-1.jpg`, `memory-2.jpg` ... or change the `photo` paths in `memories`.
3. The 6 pictures included are placeholders: overwrite them.

## Music
Put your song at `assets/audio/our-song.mp3` (or change `musicPath`). The song only starts after she taps "Begin With Music" (browsers block autoplay) and fades in slowly. iPhones ignore volume in web pages, so the slider is hidden there automatically.

## Surprise (video, image, date invitation, digital gift)
In `surprise`:
- Video: put it at `assets/video/surprise.mp4` (keep it under ~20 MB, H.264 MP4). No video? Set `video: ""`.
- Image: set `image: "assets/images/surprise.jpg"`.
- Date invitation: edit `invitation` (set `title: ""` to hide).
- Digital gift: set `gift.url` to any link (playlist, ticket, voucher). Leave `""` to hide.
Anything left as `""` simply doesn't appear.

## How to use the book
Tap the cover, then use the buttons, swipe left/right, or press the arrow keys. Inside pages, scroll up/down.

## Tips
- Test on a real phone before sending. Open the link, tap through every chapter once.
- Change colours in `css/style.css` (variables at the top: `--burg`, `--rose`, `--gold` ...).
- Fonts load from Google Fonts; offline, elegant system fonts take over automatically.

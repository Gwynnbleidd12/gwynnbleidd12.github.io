# gwynnbleidd12.github.io

Personal portfolio site of Burak Polat (Gwynbleidd), Computer Engineering student at İzmir Bakırçay University.
Shows graphic design, game development, 3D, video editing, sound and code work in one place. Hosted on GitHub Pages.

Talk to me in Turkish. All code, file, folder, function, variable and CSS class names are in English.
Site content (texts on the page) is in English.

## How we work: MIXED MODE (you build, I learn and audit)

You write all the code. I don't write code in this project; I learn by watching you and I audit your work.
My rule still holds: nothing goes into this project that I can't explain. So:

- Work in small steps. One step = one clear change. Then STOP and wait for my approval.
- After each step, explain what you did and why, in plain Turkish:
  - HTML/CSS I already know (boilerplate, resets, layout): short explanation, 1-2 sentences per new thing.
  - JavaScript and anything new to me: explain line by line or block by block, including why you chose
    this approach over the obvious alternative.
- After each step, ask me 2-3 short questions to check I understood. Don't move on until I answer.
  If my answer is wrong, say so directly and explain again.
- Show me exactly which files and lines changed, so I can audit them.
- Commit only after I approve a step in chat. Then commit with a clear message and push straight to
  `main` so the live site updates. My approval in chat is my review; don't make me open pull requests.
  If you can't push to `main` in this environment, open a PR and merge it yourself after my approval
  if you have permission; otherwise tell me the one click I need to do.
- Do repetitive setup yourself instead of giving me manual steps (repo settings, files, assets).
  Only hand me a step if you truly can't do it, and say why.
- If I ask you to do something that breaks a rule in this file, tell me which rule and ask before doing it.

## Tech rules

- Plain HTML, CSS and JavaScript. No frameworks, no build step, no npm, no bundler.
- No external JS libraries. Fonts: Google Fonts is allowed (one Y2K display face for headings, one readable body font).
- Projects are data, not markup: every work item lives in `data/projects.json`; `js/main.js` fetches it
  and renders the cards and the filters. Never hard-code project cards in `index.html`.
- Use ES modules only if needed; keep it simple. I work from the Claude Code app, not a local terminal:
  I see the result on the live GitHub Pages site after I merge a pull request. If you can, check your
  own work (open the page, take a screenshot) before handing a step to me.
- Mobile first and responsive. Must look right at 360px wide and on desktop.
- Accessibility basics: semantic tags, alt text on every image, visible focus styles, good contrast.

## Folder structure

```
/
├── index.html
├── css/style.css
├── js/main.js
├── data/projects.json
├── assets/images/      # .webp only, max 1600px wide, ideally under 300 KB each
├── assets/icons/       # favicon, social icons (svg)
├── assets/cv.pdf
└── CLAUDE.md
```

## Media rules

- NO video files in the repo. Videos are embedded from YouTube (@Gwynbleiddev).
- Images are converted to .webp and resized before committing. Never commit raw PSD/PNG exports.
- No personal photos of other people. Only my own work.

## Sections of the page

1. Header / nav: logo-name "Gwynbleidd", links to Works, About, Contact.
2. Hero: mascot sprite, name, one line ("Game developer & graphic designer"), two buttons (See my work / Contact).
3. Works: filter buttons + grid of cards, both rendered from projects.json.
   Filters are never hard-coded: "All" plus one button per category that has a visible card, always in
   this order: All, Design, Game, 3D, Video, Sound, Code. A filter appears by itself once a card in its
   category goes live.
   Clicking a card opens a detail view (dialog): large image, short story, sub-items, process steps,
   tools, links.
4. About: short paragraph. My angle: I design AND I code my own tools.
5. Contact: email, Instagram, YouTube, GitHub, LinkedIn, CV download.
6. Footer: "Gününüz güzel geçsin" sign-off.

## projects.json shape

One card per field of work; the individual works live inside it as `items`.

```json
{
  "id": "logo-design",
  "title": "Logo Design",
  "category": "design",
  "year": 2026,
  "published": true,
  "pixelArt": false,
  "summary": "One sentence shown on the card.",
  "story": "Longer text for the detail view.",
  "process": ["image or step", "..."],
  "tools": ["Photoshop"],
  "cover": "assets/images/logo-design-cover.webp",
  "items": [
    {
      "title": "AI Community Logo",
      "status": "concept",
      "aiAssisted": false,
      "note": "Short text about this work.",
      "images": ["assets/images/x.webp", { "src": "assets/images/y.webp", "alt": "Own description" }]
    }
  ],
  "links": { "youtube": "", "github": "" },
  "credit": ""
}
```

- `category` is one of: design, game, 3d, video, sound, code.
- A card shows on the site only when `published` is true AND it has a `cover`. Unfinished cards stay in
  the JSON with `published: false`.
- `pixelArt: true` is only for mascot cards: it turns on `image-rendering: pixelated` for that card.
- `aiAssisted: true` on an item shows "AI-assisted · art direction by me" next to that item, not on the card.
- `year`, `status`, `pixelArt`, `items` are optional. `credit` is for collaborators (e.g. a base kit made
  by someone else).
- Unfinished or not officially adopted work is labeled honestly (e.g. "concept").

## Professional first

This site is for job applications (graphic design / editing, later game studios). It must read as a
professional portfolio first, and as "my style" second. The gothic Y2K identity is the seasoning, not a
costume: clean layout, generous spacing, strong typography, fast loading, the work is the hero.
Reference level: portfolios of good independent designers and game artists, not a themed fan page.

## Visual identity: Gothic Y2K

Same identity as my YouTube channel Gwynbleiddev: "a 2000s console ad, but set in a vampire's castle".
Warm burgundy (vampire) against cold navy (night / Y2K void) is the signature contrast.

Palette `blood_coal` (use these as CSS custom properties in `:root`, never invent other colors):

| role    | hex       | use                                  |
|---------|-----------|--------------------------------------|
| bg0     | #0b0809   | page background                      |
| bg1     | #1a1113   | cards, panels                        |
| bg2     | #2e1a1e   | hover, borders                       |
| mid     | #4a2a2a   | muted lines                          |
| brown   | #6e4630   | secondary details                    |
| main    | #7a1f2b   | burgundy, primary brand color        |
| main2   | #b13a3f   | lighter burgundy, hover states       |
| main_dk | #421018   | dark burgundy, shadows               |
| light   | #e7d7c1   | bone white, main text                |
| accent  | #e0a84e   | amber, the ONE highlight per screen  |
| glow    | #f4e3a1   | soft glow                            |
| night   | #121a2b   | navy, Y2K void sections              |
| moon    | #a9bdd6   | pale blue, borders, chrome shine     |

- NOTHING is pixel-style except the mascot. No pixel fonts, no stepped corners, no dithering, no
  pixel borders. The mascot is the only pixel art on the site (`image-rendering: pixelated` on it only).
- Typography, Y2K but professional: headings, logo and buttons in a wide, technical Y2K display face
  (Michroma, same family as my AI community logo; Syncopate or Orbitron only if Michroma doesn't work).
  Body text in a clean, highly readable sans (e.g. Manrope or Inter). Display face for short text only.
- Y2K details, used sparingly: subtle chrome/metallic gradients on headings or borders, glossy buttons
  with a soft highlight, thin 1px moon-colored lines, soft glows, window-style panels with a chrome title
  bar and three small buttons. Smooth rounded corners, not pixel steps.
- At most one amber accent visible per screen area.
- Animations are subtle and short. Respect `prefers-reduced-motion`.

## Mascot

My avatar character: vampire-elf, long black hair with a white streak, pale skin, only the tips of pointed
ears visible, amber eyes, high pointed burgundy collar, amber cursor badge on the cloak.
The sprite comes from my public pixel-studio engine (https://github.com/Gwynnbleidd12/pixel-studio,
`engine/mascot.py`, 48x56 px). Clone that repo into a temp folder outside this project, render the idle
frame with its own code, export a transparent PNG scaled up with nearest-neighbor, and copy only the PNGs
into `assets/`. Don't copy pixel-studio code into this repo. Never redraw or change the mascot here; never use other games' characters or logos.

## Git

- Small commits with clear English messages (e.g. `feat: render project cards from json`).
- One commit (or a few small ones) per approved step, pushed to `main`; GitHub Pages publishes from `main`.

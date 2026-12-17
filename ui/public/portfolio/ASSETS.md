# Portfolio media

- `/headshot.png`: the profile portrait supplied by George, used in the home identity and page headers.
- `tv/black-ops-room.jpg`: Black Ops menu screenshot from [the Plutonium community reference](https://forum.plutonium.pw/topic/44829/t5-bo1-that.strange_), used as a still with bounded mouse/touch camera panning. Game artwork belongs to its respective creators.
- `tv/runescape-login.png`: classic RuneScape login screenshot from [Noobscape](https://noobscapecom.wordpress.com/), with locally rendered animated flames over the braziers. RuneScape artwork belongs to Jagex.
- `tv/cruise-balcony.mp4`: local muted 60-second clip (0:00–1:00) of [Cruise Fever's balcony relaxation video](https://www.youtube.com/watch?v=3Kxewe2-ucs), encoded as H.264 at 960×540, 30 fps. The matching `.jpg` is its loading poster.
- `tv/wow-classic.mp4`: local muted 30-second clip (0:03–0:33) of [Wowhead's WoW Classic login video](https://www.youtube.com/watch?v=1VW_VWat4lI), encoded as H.264 at 960×540, 30 fps. The matching `.jpg` is its loading poster.

Locally served assets gathered for the portfolio. Large project icons are reduced to 128px for their small display size:

- `marks/megaship.png`, `marks/megaship-labs.png`: app icons from the corresponding repositories.
- `marks/megaship-expo.png`: Expo app icon from its assets folder.
- `projects/megaship-expo.webp`: mobile tracking screenshot published by the Megaship website.
- `marks/burn-camp.png`, `marks/instadl.png`: app icons from their Flutter repositories.
- `marks/contravest.png`, `marks/homeport.png`: existing project brand/favicon assets.
- `marks/aero.png`: locally available Aero artwork. Aero's public GitHub repository was empty when inspected; no Flutter source or app screenshots were inferred from it.
- `marks/george-garzon.png`: the logo supplied in this conversation, used for George E. Garzon, LLC.
- `marks/ask-me-anything.png`: the supplied blue speech bubble, with a transparent background.
- `marks/ship-tracker.png`: the supplied radar artwork, with transparency outside the rounded app tile.
- `marks/alyra.png`: the wedding rings and olive branches artwork supplied for Alyra.
- `marks/wow.png`: official World of Warcraft favicon, retrieved from `https://assets-bwa.worldofwarcraft.blizzard.com/static/wow-icon-32x32.1a38d7c1c3d8df560d53f5c2ad5442c0401edf83.png`.
- Existing project screenshots and GIFs remain in use. Masked grey E2E dashboard screenshots were excluded because they do not show the interface.
- `experiments/`: captures of the isolated component demos, not production customer data.

The WoW badge links to the official game site. Internal services retain text-only previews when no usable product screenshot is available.

The Ask Me Anything and Ship Tracker backgrounds were removed using built-in imagegen, then their alpha silhouettes were smoothed with local SVG masks using Sharp. Prompt set: extract each icon onto actual transparency while preserving the artwork; remove exterior shadows; clean stray speckles and halos without changing the interior. The radar's pale app tile and white arrow remain opaque. Both PNG alpha channels were verified.

- `studies/contravest-courtyard.png`: copied from ContraVest’s `public/hero/addison_gateway_pool_courtyard.png` for its image-reveal study.
- `studies/envelope/`: Wedding Services’ original `public/images/envelope` cover, lining/flap mask, and shadow artwork.
- `studies/homeport/`: Homeport’s `public/cabin_styles/rccl` Oceanview and Balcony demonstration images.

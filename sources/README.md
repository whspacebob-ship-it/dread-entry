# Dread Entry source files

## Audio

Install the dependencies in `audio/requirements.txt`, then run `python3 sources/audio/render.py /path/to/new-output` from the repository root. The script downloads and verifies the pinned [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e) samples. Those samples are [CC0 1.0](https://github.com/sgossner/VSCO-2-CE/blob/440300901dfe9275fd84e0b7763af1f8443ae62e/LICENSE). The original compositions and render scripts are GPL-3.0-only. The eight short sound cues use synthesis and the four orchestral tracks use the listed samples.

## Bundled JavaScript

In `sources/motion`, run `npm ci` and `npm run build` to recreate `vendor/motion.js`. The lock file records the source packages and their integrity hashes. Anime.js 4.5.0 and simplex-noise 4.0.3 retain their MIT licenses, included in `vendor/`.

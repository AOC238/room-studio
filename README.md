# Room Studio

A 3D building designer for builders' websites, and the website that sells it.

- `site.json`: the name, address, demo email, starting prices, demo address and film. Change them here, then run `python3 tools/build.py`.
- `app/core.js`: buildings, options, placement rules, example prices and the link format. `app/engine.js`: the 3D. `app/ui.js`: the designer page. `app/home.js`: the sales page.
- `tools/`: page templates. The pages and `dist/` are made from them, so edit the templates, not the pages.
- `tests/`: `node tests/core.test.mjs`, then `python3 -m http.server 8202` with `python3 tests/designer.py` and `python3 tests/site.py`.
- `LICENSES.md`: where every picture, model, texture and font came from.

All prices, customers and buildings in the designer are examples.

Copyright Room Studio. All rights reserved, except for the third-party items listed in `LICENSES.md`.

# Room Studio

A 3D building designer for builders' websites, and the website that sells it.

- `site.json`: the name, address, demo email, demo address, fees and film. Change them here, then run `python3 tools/build.py`. `fees` is the one line shown in the packages section. Leave it empty to hide fees. `demoEndpoint` is the address that receives demo requests. While it is empty the form writes an email draft instead.
- `app/core.js`: buildings, options, placement rules, example prices and the link format. `app/engine.js`: the 3D. `app/ui.js`: the designer page. `app/home.js`: the sales page. `app/state.js`: keeps one design across the pages while the tab is open. `app/stills.js` and `assets/stills/`: finished pictures used before 3D loads or without it. `app/plan.js`: the floor plan drawn without 3D.
- `tools/`: page templates. The pages and `dist/` are made from them, so edit the templates, not the pages.
- `tests/`: `node tests/core.test.mjs`, then serve the folder above this one with `python3 -m http.server 8202` and run `python3 tests/designer.py` and `python3 tests/site.py`.
- `LICENSES.md`: where every picture, model, texture and font came from.

All prices, customers and buildings in the designer are examples.

Copyright Room Studio. All rights reserved, except for the third-party items listed in `LICENSES.md`.

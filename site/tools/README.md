# Capture tools

Helper scripts used to inspect the Spline scenes and render the still images. They drive Chrome directly (Windows path in `cdp.mjs`) and start no server.

- `inspect.mjs` lists the objects in a scene (needs `npm i -D @splinetool/runtime`).
- `still.mjs` renders the figure on a transparent background; `grade.py` adds the rim light and saves WebP.
- `stills.mjs` renders the hero scene stills from `dist/`; `dist.mjs` serves `dist/` to Chrome by request interception.

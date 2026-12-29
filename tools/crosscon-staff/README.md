# Staff Dash

A 3D running game for the CrossCon guide. Everything is drawn in code; there are no photos or models.

- `staff.js`: the four staff as cartoons, plus four friends met along the way.
- `worlds.js`: St. Louis, Youngstown, Bulawayo and Lebanon (scenery, obstacles, goals, verses).
- `sound.js`: each city's tune and street sounds, made in the browser.
- `dash.src.js`: the game itself. Players see the names Itai, Rose, Andrew and Jane; the code ids are the original ones.

Build `crosscon27/dash.js` from the repo root, with `three@0.170` and `esbuild` installed outside the repo:

    NODE_PATH=<deps>/node_modules esbuild tools/crosscon-staff/dash.src.js --bundle --minify --format=iife --global-name=CC27Dash --outfile=crosscon27/dash.js

Open it with `CC27Dash.open({ calm, back, onClose })`. Its styles are the "Staff Dash" part of `crosscon27/hud.css`.

`crosscon27/dash-entry.js` puts its row under "Games and fun" in the guide. After a rebuild, bump `dash.js?v=` there and in `sw.js`, and `GUIDE_VERSION`.

Street voices ("Ouch!", "Eish!") are in `sound.js` (`SPEECH`) and their words in `dash.src.js` (`CRIES`, `LOCALS`). Shoes are in `staff.js` (`kicks`). `opts.scores` connects the game to the Games Hub board.

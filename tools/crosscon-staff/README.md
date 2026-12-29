# Staff Dash

`staff.js` holds the four 3D staff characters. `dash.src.js` is the running game that uses them. The built file is `crosscon27/dash.js`, which includes three.js (MIT). Styles are at the end of `crosscon27/hud.css`.

To rebuild after a change:

```
npm i three@0.170 esbuild          # in a scratch folder, not in this repo
NODE_PATH=<scratch>/node_modules <scratch>/node_modules/.bin/esbuild tools/crosscon-staff/dash.src.js \
  --bundle --minify --format=iife --global-name=CC27Dash --outfile=crosscon27/dash.js
```

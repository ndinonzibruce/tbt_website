# The 3D drive

`drive3d.src.js` is the source (road game and look-around mode) of the "Take the drive" screen in the CrossCon27 guide. The built file is `crosscon27/drive3d.js`, which includes three.js (MIT). The page itself loads it only when someone taps the button; the service worker also saves a copy so the drive works without signal.

To rebuild after a change:

```
npm i three@0.170 esbuild          # in a scratch folder, not in this repo
NODE_PATH=<scratch>/node_modules <scratch>/node_modules/.bin/esbuild tools/crosscon-drive/drive3d.src.js \
  --bundle --minify --format=iife --global-name=CC27Drive3D --outfile=crosscon27/drive3d.js
```

Then raise the `drive3d.js?v=` number in `crosscon27/drive-entry.js` and `crosscon27/sw.js`, and raise `GUIDE_VERSION` there too.
The billboards, town names and facts are read from the unlocked guide, so no private text belongs in the source.

# Rayan Soufiani, portfolio

My portfolio as a small voxel island you can walk around. Every project is a sign or a 3D model on the island. Built with Three.js in one HTML file.

Live: https://filleddown.github.io/portfolio/

## Run it

It has to be served over http, because browsers block the 3D modules on `file://`. From this folder:

```
python -m http.server 8000
```

then open http://localhost:8000.

No Python? `npx serve .` works too.

## Controls

- Click the ground to walk there, or use WASD / arrow keys
- Click a sign to read it. While it is open only that sign takes clicks; click off it or press Esc to step back
- The arrows at the bottom jump between projects
- On a phone, tap to walk and swipe sideways on a sign to flip to the next one

Without WebGL it shows a plain text version of the same content.

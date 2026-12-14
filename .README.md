# aks7667.github.io

Portfolio site. Plain HTML and CSS, no build step.

| File | Purpose |
|---|---|
| `index.html` | Landing page and project cards |
| `capstone.html` | Senior capstone detail page |
| `style.css` | All styling, light and dark themes |
| `theme.js` | Dark mode toggle |
| `katex.js` | Renders the equations |
| `viewer.js` | Interactive 3D model on the capstone page |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Adding images

Create a folder named `images` and drop files in with exactly these names.
Any image that is missing is removed from the page automatically, so the
layout never breaks.

| Path | Appears on |
|---|---|
| `images/headshot.jpg` | Header, index |
| `images/arm-render.jpg` | Capstone card, index |
| `images/f1-results.png` | F1 card, index |
| `images/led-visualizer.jpg` | Audio visualizer card, index |
| `images/ekf-trajectory.png` | Kalman filter card, index |

## Adding the 3D model

Export the arm assembly from SolidWorks as **binary** STL and save it as
`models/arm.stl`. Keep it under about 10 MB so the page loads quickly:
in the STL export options, set the resolution to Coarse. Until the file
exists the viewer hides itself and shows a short note instead.

## LinkedIn

The LinkedIn link is commented out in `index.html`. Search for `LINKEDIN`,
paste the profile URL into the `href`, and remove the comment markers.

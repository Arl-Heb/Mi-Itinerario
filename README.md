# Mi Itinerario

A day-by-day planner for a 9 day figure-8 road trip around the North Island, starting in Marton.

Each day has where we're staying, the drive from the day before, a photo carousel, a list of things to do, and a Leaflet map of the leg. On a phone you can swipe between days.

## Running it

No build step. Open `index.html` in a browser, or serve the folder with any static server (for example `npx serve`).

## Files

- `index.html`: page layout
- `app.js`: trip data (`TRIP_DATA`) and everything interactive: day picker, carousel, swipe, map, falling leaves
- `styles.css`: styles
- `tailwind.css`: only the Tailwind 2 classes this page uses. If you add new Tailwind classes, rebuild it with `npx tailwindcss@2 -o tailwind.css --minify` and `purge` pointed at `index.html` and `app.js`
- `images/`: trip photos

To change the trip, edit `TRIP_DATA` at the top of `app.js`.

# Time Bank

A simple, single-page time tracker that runs in any browser. Open `index.html` — no install or build step.

## Features

- **Add / Subtract / Other timers** — start a stopwatch that adds to (red) or subtracts from (blue) your running total. **Other** (yellow) subtracts one fifth of the time it runs: 5 minutes takes off 1 minute. Timers keep counting while the page is closed.
- **Odometer-style total** in hours, minutes and seconds, with rolling, motion-blurred digits when a timer stops.
- **Daily maximum** (default 8h) with a progress bar and number color that runs green → yellow → red as you fill the day. You can go past it: the counter turns gray and the label shows how far over you are.
- **Warning fade** — the background fades toward red in the last 15 minutes before the maximum.
- **Negative totals** — the total can go below zero; the bar turns blue and shows how far below.
- **Daily reset** at midnight.
- **Settings** to change the daily maximum or set the counter directly.
- **Light / dark mode**, saved between visits.

All data is stored locally in the browser (`localStorage`); nothing is sent anywhere.

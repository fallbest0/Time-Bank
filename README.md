# Time Bank

A simple, single-page time tracker that runs in any browser. Open `index.html` — no install or build step.

## Features

- **Add / Subtract timers** — start a stopwatch that adds to (or subtracts from) your running total. It keeps counting while the page is closed.
- **Odometer-style total** with rolling digits when a timer stops.
- **Daily maximum** (default 8h) with a progress bar and number color that runs green → yellow → red as you fill the day.
- **Warning fade** — the background fades toward red in the last 15 minutes before the maximum.
- **Negative totals** — the total can go below zero; the bar turns blue and shows how far below.
- **Daily reset** at midnight.
- **Settings** to change the daily maximum or set the counter directly.
- **Light / dark mode**, saved between visits.

All data is stored locally in the browser (`localStorage`); nothing is sent anywhere.

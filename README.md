# Time Bank

A simple, single-page time tracker that runs in any browser. Open `index.html` — no install or build step.

## Features

- **Short form / Long form / Offline timers** — the counter is your balance for the day. **Short form** (red) spends time and lowers it, **Long form** (blue) earns time and raises it, and **Offline** (yellow, for going outside, a walk and so on) earns two fifths of the time it runs: 1 hour adds 24 minutes. Timers keep counting while the page is closed. Each button shows how much time it has been used today (for Offline, how much it earned); these reset at midnight. A bar under the buttons shows each one's share of today's time as a percentage (one decimal when it fits); the numbers always add up to 100%.
- **Enter time** — type an amount in hours, minutes and seconds and log it as Short form, Long form or Offline right away. It counts toward the time used today.
- **Start earlier** — start a timer as if you had pressed it earlier today, by typing how long ago or the clock time you started.
- **Odometer-style total** in hours, minutes and seconds, with rolling, motion-blurred digits when a timer stops.
- **Short form limit** (default 8h) with a progress bar and number color that runs green → yellow → red as Short form takes you toward it; time earned with Long form or Offline adds to how much is left. You can go past it: the counter turns gray and the label shows how far over you are.
- **Balance colors** — above zero the counter blends from green to fully blue at +59m 59s, and turns rainbow at +1h and above. Below zero it goes green, yellow, then red as Short form nears your daily limit, and gray past it.
- **Rolling counter** — when the total changes, the digits start slow and speed up until they hit the new value, then bounce and settle. While rolling, the color leans red when time is added and blue when it is taken off, then eases back to its real color. The share bar moves with the roll, and the percentage for what you just did grows as it speeds up, then settles.
- **Log** — tap Log for today's changes: a timeline of the day with each timer as a colored block, and a list (newest first) of every timer, Enter time, Set counter and reset with its time, the change and the new total. Filter by Short form, Long form or Offline. The log keeps only today.
- **Daily reset** at midnight. The first time you open it on a new day, yesterday's total rolls back to zero over about 10 seconds ("Resetting...") while the button times and share bar shrink away.
- **Impossible-total check** — timers can only move the counter by as much time as they have run, so a total that could not have been reached today (for example 7h, or -7h, at 6:00 AM) is shown for 3 seconds, then reset the same way as a new day. Time added with Enter time or Set counter is not counted against it.
- **Sounds** — soft tones for start and stop (lower, falling ones for Short form), a tick as the digits roll, a thunk and chime when they land, a coin sound for Enter time, a wooden tock from the share bar each time a whole percentage changes and a snap when it settles, a sparkle when crossing +1h, a chime for the new day, and a gentle nudge when you pass your Short form limit. All made in the browser; turn them off or change the volume in Settings. On iPhone, an optional setting lets them play even with the silent switch on (it may pause other audio).
- **Settings** to change the Short form limit or set the counter directly.
- **Light / dark mode**, saved between visits.

All data is stored locally in the browser (`localStorage`); nothing is sent anywhere.

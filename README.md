# lift-plan

A four-day dumbbell-and-bench hypertrophy routine plus a chest specialisation
block, as an installable offline web app.

- Fonts are embedded, so there are no external requests and no flash of fallback text.
- `sw.js` caches the app shell, so it opens with no signal.
- Tap a lift to log sets (weight, reps, reps left). Sleep, joint pain, bodyweight and tape are logged too.
- The Run tab logs distance, time and effort by hand, and works out pace and weekly mileage.
- The log is stored only in the phone's `localStorage` (`lift-log-v1`). **Progress > Share check-in** copies a
  summary plus a backup, and **Back up or restore** reads either one back.
- Each lift in the plan has a `data-ex` key, listed in `EX` in the script with the muscles it trains. Sets and rep
  ranges are read from the row itself. Keep the key when a lift moves, so its history follows it.

Served by GitHub Pages. On Android, open the site in Chrome and choose **Install app**.

Exercise demo links point out to MuscleWiki and Muscle & Strength, so those need data.

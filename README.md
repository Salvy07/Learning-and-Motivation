# Phone Down and Lights Out: How I Hacked My Study and Sleep Habits

A course project website by Connor, based on *Hack Your Habits* by Joanna Jast.
Plain HTML, CSS and JavaScript with Chart.js (bundled in `js/vendor/`, so no internet CDN is needed).

## Files

| File | What it is |
|---|---|
| `index.html` | All the page text and sections |
| `css/style.css` | Layout and design |
| `js/data.js` | **All study and sleep data, plus the goal targets — edit this to change the numbers** |
| `js/main.js` | Builds the tables, charts and stats from the data |
| `js/vendor/chart.umd.js` | Chart.js v4.4.1 (MIT license) |

Every stat (total minutes, distracted minutes, zero-distraction days, average sleep, nights meeting each target) is calculated from `js/data.js`.

## View it locally

Open `index.html` in a browser, or run a small local server:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Publish free on GitHub Pages

1. Push these files to the default branch of the repository (`index.html` must be at the root).
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick the branch and the `/ (root)` folder, and click **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

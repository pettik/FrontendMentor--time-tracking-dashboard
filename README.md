# Time tracking dashboard

A responsive solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw).

**Live demo:** [View the dashboard](https://pettik-time-tracker-dashboard.netlify.app/)

## Screenshots

Screenshots of the finished solution, showing the default weekly report:

### Desktop — 1440 px

![Desktop screenshot of the finished dashboard, with the profile beside six activity cards in a three-column grid](./screenshots/desktop.png)

### Mobile — 375 px

<img src="./screenshots/mobile.png" alt="Mobile screenshot of the finished dashboard, with the profile and six activity cards stacked vertically" width="375">

## Built with

- Semantic HTML5 and the native `<dialog>` element.
- CSS Grid for the dashboard, Flexbox for alignment, and media queries for responsive layouts.
- CSS custom properties, local Rubik fonts, and SVG activity icons.
- Vanilla JavaScript and the Fetch API to load and display local JSON data.
- Accessible controls with `aria-pressed`, live announcements, visible focus, and reduced-motion support.
- Netlify for the live deployment.

## Project features

- Responsive CSS Grid layout for mobile, tablet, and desktop.
- Profile and six activity cards based on the provided design assets.
- Daily, Weekly, and Monthly controls that update statistics from `data.json`.
- Previous-period labels and correct singular and plural hour values.
- Hover and visible focus states, keyboard controls, and period-change announcements for screen readers.
- Activity details for every period through a three-dot button, with closing via a button or the Escape key.
- Local Rubik font in three weights, with no external requests required to render the page.
- The default weekly overview remains readable without JavaScript or if data loading fails.

## Getting started

The project uses plain HTML, CSS, and JavaScript, with no build step or packages. From the project root, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000`. Use a local HTTP server because the period controls load JSON data; opening `index.html` directly through `file://` does not enable period switching.

## Files

- `index.html` — Semantic structure and the default weekly overview.
- `styles.css` — Colors, typography, Grid, and responsive styles.
- `script.js` — Data loading, period switching, and the detail dialog.
- `data.json` — Supplied activity statistics.
- `images/` — Supplied icons and photographs.
- `fonts/` — Rubik and its SIL Open Font License.
- `design/` — Supplied reference designs.
- `screenshots/` — Desktop and mobile captures of the finished solution.

## What I learned

The most useful layout challenge was making the profile span both activity rows on desktop, then moving it above the cards on smaller screens. CSS Grid keeps the reading order consistent while media queries change the number of columns. Testing the widths between the supplied designs was especially useful for checking that longer monthly values still fit.

Loading `data.json` helped connect asynchronous data fetching with UI state. The period labels, selected button, and all six statistics update together, while the initial weekly report remains readable if the request fails. Disabling the controls until loading finishes prevents users from requesting a report before its data is ready.

Accessibility checks also led to concrete improvements: clearer text contrast, keyboard focus indicators, announcements when the period changes, and focus returning to the trigger after a detail dialog closes. These checks became part of reviewing the implementation alongside its visual appearance.

## Continued development

- Save the selected period in `localStorage` so it can be restored on the next visit.
- Validate the JSON structure before rendering and add a retry control for failed requests.
- Add repeatable browser tests for period switching, dialog focus, and layout breakpoints to the repository.
- Test with screen readers and additional browser engines to check accessibility and layout behavior beyond the current Edge checks.

## Manual testing

Automated browser checks passed in Microsoft Edge on December 15, 2026:

- All six activities across all three periods match `data.json`, including previous-period labels and hour formatting.
- All activity dialogs open and close, Escape restores focus, and period controls work with Enter and Space.
- No horizontal or text overflow at viewport widths of 320, 375, 576, 768, 1024, 1120, 1121, 1280, 1440, and 1920 px.
- Hover, visible keyboard focus, reduced motion, disabled JavaScript, and failed data loading were checked.
- All three local font weights load with no failed requests or JavaScript errors.
- A second review covered all three periods at 18 viewport widths and doubled browser text size. The profile caption and unselected period controls were slightly lightened to provide text contrast above 4.5:1.

Desktop and mobile screenshots were also compared with the supplied reference designs. To repeat the manual checks:

1. Compare the layout with the designs at 1440 px and 375 px, and also verify 320 px and tablet widths.
2. Switch through every period and compare all six cards with `data.json`.
3. Use Tab, Shift+Tab, Enter, and the Spacebar. Open an activity detail and close it with Escape; focus should return to the original button.
4. Check card and button hover states and readability when the page is zoomed.
5. Block the `data.json` request: an error message should appear and the default weekly overview should remain visible.

Design and assets: Frontend Mentor. Font: Rubik, Google Fonts (SIL OFL 1.1).

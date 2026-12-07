# Filmverse

A responsive TV-show discovery website built for the Introduction to Web Design assignment. It uses HTML, CSS and client-side JavaScript to search the public TVmaze API.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser. If your browser restricts local file requests, run a simple local server (for example, VS Code Live Server or `python -m http.server`).
3. Search for a TV show such as `Dark`, `Friends` or `The Bear`.

## API
The website requests the TVmaze search endpoint:
`https://api.tvmaze.com/search/shows?q={search term}`

## Files
- `index.html` — page structure and semantic content.
- `styles.css` — visual design, accessibility states and responsive breakpoints.
- `script.js` — form handling, Fetch API request, JSON rendering, error handling and show details dialog.
- `wireframes/` — two planning wireframes for the report.

## Notes
- No server-side language is used for API requests.
- TVmaze data and images are loaded from TVmaze at runtime; an internet connection is required.
- Before submission, test the live deployment on phone and desktop, create your own GitHub repository, and make genuine progress commits over time. Do not claim a multi-week commit history unless it exists.

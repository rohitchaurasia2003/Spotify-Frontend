# Stream Forecast

A responsive frontend for a Spotify song stream prediction app. The page explains the prediction workflow, presents the six model inputs, and includes an animated waveform preview that responds to tempo and share-played controls.

**Live demo:** https://myproject-rohit-b338.vercel.app

**Prediction app:** https://spotify-main-1.onrender.com

## Features

- Responsive landing page for the stream prediction experience
- Animated waveform illustration
- Interactive tempo and share-played controls
- Overview of the prediction workflow and model inputs
- Explanations of the gradient boosting and random forest models
- Reduced-motion support

## Technology

- HTML5
- CSS3
- Vanilla JavaScript

This project has no package or build dependencies.

## Run locally

Because the app is composed of static files, you can open `index.html` directly in a browser or serve the directory with a lightweight local server.

Using Python:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Alternatively, use any static-file server such as:

```bash
npx serve .
```

## Project structure

- `index.html` - Page structure and content
- `styles.css` - Layout, theme, responsive styles, and animations
- `script.js` - Waveform generation and range-control behavior

## Prediction inputs

The full prediction service accepts:

- Album
- Album type
- Release year
- Track length
- Tempo
- Average share of the song played

The external app hosted on Render performs the prediction. The frontend in this repository provides the product landing page and interactive illustration.

## Deployment

Any static hosting provider can deploy this project. Upload the contents of this directory or connect the repository to a provider such as GitHub Pages, Netlify, Render Static Sites, or Cloudflare Pages.

## Author

Created by Rohit Chaurasiya.

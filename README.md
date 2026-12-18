# Cinemates

A letterbox-style film discovery website with Login, Sign-up, events, and a 404 page with heroes video support.

## Features

- **Letterbox-style layout** – Poster grid with 2:3 aspect ratio (Letterboxd-inspired)
- **Login & Sign-up pages** – Ready for auth integration
- **Scroll behavior** – Posters at top; events section appears when you scroll down
- **Auto-scrolling events sidebar** – Amazon-style vertical ticker on the side
- **Black + light blue theme** – Consistent styling across the app
- **404 page** – Video display with heroes (placeholder until you add your video)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Adding Your 404 Heroes Video

1. Place your video file(s) in the `public` folder:
   - `heroes-video.mp4` (primary)
   - `heroes-video.webm` (optional, for better browser support)
2. Optionally add `video-placeholder.jpg` as a poster image.
3. The 404 page will display the video automatically.
# A Day of Something Wonderful

A small static website that pairs one image and quote with each day. It can be hosted free with GitHub Pages.

## Run locally
Because the page fetches JSON files, run it through a local web server rather than opening `index.html` directly.

With Python installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Add photographs
Edit `data/images.json`. Each item has:
- `id`: unique identifier
- `url`: direct image URL
- `alt`: accessible image description
- `date`: intended/associated date (metadata; the current rotation is based on the start date and shuffled deck)
- `quote`: quote paired with this image
- `attribution`: optional author/source

The example uses public Unsplash image URLs. Replace them with your own image URLs before sharing.

## Rotation behavior
`app.js` shuffles the image list deterministically using `rotationSeed`, then advances one image per day from `startDate`. All images are used once before the deck repeats. Keep the image list and `rotationSeed` unchanged after launch if you want the sequence to remain stable.

This first version calculates history on the device and does not synchronize user-specific notes or state. Because the sequence is deterministic, the same image appears on the same date across devices as long as the data and configuration are identical.

## Add songs
Edit `data/songs.json`. `day` is `MM-DD`; `releaseDate` is the actual release date. `youtubeUrl` should be a verified official video or audio link. The example is a placeholder search link, not a selected official recording.

## Publish with GitHub Pages
1. Create a free GitHub account (if needed) and a new public repository named `daily-gift`.
2. Upload the contents of this folder to the repository's root (so `index.html` is at the root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. GitHub will provide a public `https://YOUR-USERNAME.github.io/daily-gift/` address after deployment.

A public repository is simplest for GitHub Pages. Do not put private photographs in a public repository; use a private image host or a suitable sharing configuration instead.

# thecanonblast.com

Static website for the Canon Blast YouTube channel (countdowns, breakdowns and lore).
Plain HTML, CSS and a little JavaScript; no build step.

## Structure

- `index.html` - the single page (hero, latest videos, formats, about, contact)
- `styles.css` - brand styles (Night palette, Anton + Space Grotesk)
- `main.js` - loads the latest videos from `videos.json`
- `videos.json` - YouTube video IDs, newest first (empty = "coming soon" cards)
- `assets/` - banner, logo, icons
- `deploy/Caddyfile` - web server config (Caddy, automatic HTTPS)
- `deploy/setup-vps.sh` - one-time VPS setup

## How it's hosted

The VPS keeps a clone of this repo in `/opt/canonblast-site` and runs `git pull` every 5 minutes.
A Caddy container (`canonblast-web`) serves the files. Push to `main` and the site updates within 5 minutes.

## Adding a video

Add an entry at the top of `videos.json` and push to `main`:

```json
{ "videos": [ { "id": "YOUTUBE_ID", "title": "Top 10 movie plot twists", "format": "Countdown" } ] }
```

That's the canon. Stay blasted.

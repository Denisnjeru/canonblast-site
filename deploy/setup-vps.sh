#!/usr/bin/env bash
# One-time setup on the VPS (run as root). Safe to re-run.
set -euo pipefail

REPO=https://github.com/Denisnjeru/canonblast-site.git
DIR=/opt/canonblast-site

# 1. Get the site
if [ -d "$DIR/.git" ]; then git -C "$DIR" pull --ff-only; else git clone "$REPO" "$DIR"; fi

# 2. Serve it with Caddy (automatic HTTPS) on ports 80 and 443
docker rm -f canonblast-web 2>/dev/null || true
docker run -d --name canonblast-web --restart unless-stopped \
  -p 80:80 -p 443:443 -p 443:443/udp \
  -v "$DIR":/srv/site:ro \
  -v "$DIR/deploy/Caddyfile":/etc/caddy/Caddyfile:ro \
  -v canonblast_caddy_data:/data -v canonblast_caddy_config:/config \
  caddy:2-alpine

# 3. Pull updates from GitHub every 5 minutes; reload Caddy if its config changed
cat > /etc/cron.d/canonblast-site <<CRON
*/5 * * * * root cd $DIR && OLD=\$(git rev-parse HEAD:deploy/Caddyfile) && git pull -q --ff-only && [ "\$OLD" != "\$(git rev-parse HEAD:deploy/Caddyfile)" ] && docker exec canonblast-web caddy reload --config /etc/caddy/Caddyfile
CRON
chmod 644 /etc/cron.d/canonblast-site

echo "Done. Site files: $DIR  Container: canonblast-web"

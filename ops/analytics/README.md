# Site analytics

Umami 3.5.1 runs on the pisuhand VPS, with PostgreSQL 17 in its own Docker network and persistent volume. Only its tracking script and collection endpoint are public. The dashboard and administrative APIs are available through Tailscale only.

| Site | Production dashboard | Prelive dashboard |
| --- | --- | --- |
| Company | https://pisuhand.tail92e670.ts.net:10001/share/augustroosi | https://pisuhand.tail92e670.ts.net:10001/share/augustroosi-prelive |
| Portfolio | https://pisuhand.tail92e670.ts.net:10001/share/portfoolio | https://pisuhand.tail92e670.ts.net:10001/share/portfoolio-prelive |

These read-only dashboards require Tailscale but no additional password. Full administration is at https://pisuhand.tail92e670.ts.net:10001. Its generated login is stored in `/srv/augustroosi-analytics/admin-login.json` on pisuhand, mode 0600. Database and application secrets stay in that directory's `.env`, also mode 0600. Never commit or copy these files into a release.

## What is collected

Pageviews, anonymous visitors, referrers, browser/device and approximate location. Company events are `open-project`, `visit-project-site`, `open-portfolio` and `contact-email`. Portfolio events are `open-card`, `visit-project-site` and `contact-email`. Dragging a portfolio card does not count as opening it.

No analytics cookies, login identifiers, form values, session recording, heatmaps or error recording are enabled. The anonymous session salt rotates daily. URL queries and fragments are excluded, and the tracker respects a browser's Do Not Track signal. Umami's own telemetry and external dashboard lookups are disabled.

Separate website IDs keep production and prelive traffic apart. Vite injects the tracker only into builds, and a hostname allowlist prevents localhost from recording visits. Production tracking starts only after the reviewed revision is explicitly published. Existing visitors are not backfilled.

## Server setup and updates

Configuration is in `compose.yml`. The running copy is `/srv/augustroosi-analytics/compose.yml`. It joins the existing `coolify` Docker network for Traefik routing and uses an internal network for PostgreSQL. The application port is bound only to `127.0.0.1:3100`.

The server `.env` requires independent random `DB_PASSWORD`, `APP_SECRET` and `TWO_FACTOR_ENCRYPTION_KEY` values. Keep the existing values during upgrades; they protect authentication and two-factor secrets.

```sh
scp ops/analytics/compose.yml ops/analytics/bootstrap.py pisuhand:/srv/augustroosi-analytics/
ssh pisuhand 'cd /srv/augustroosi-analytics && docker compose up -d && python3 bootstrap.py'
ssh pisuhand 'tailscale serve --bg --yes --https=10001 http://127.0.0.1:3100'
```

`bootstrap.py` replaces the default password and idempotently creates the four website profiles and read-only shares. Public, non-secret profile IDs and dashboard links are recorded in `/srv/augustroosi-analytics/websites.json`; the IDs are used in each repository's `vite.config.ts`.

The public reverse proxy accepts only these exact paths:

- `https://pisuhand.ee/site-metrics/script.js`
- `https://pisuhand.ee/site-metrics/api/send`

All other paths continue through the existing portal login. No new public DNS record or port is needed. Tailscale Serve on port 10001 must remain private; do not enable Funnel.

Before upgrading, make a database backup on the server:

```sh
ssh pisuhand 'cd /srv/augustroosi-analytics && mkdir -p backups && chmod 700 backups && umask 077 && docker compose exec -T db pg_dump -U umami -d umami -Fc > backups/umami-$(date -u +%Y%m%dT%H%M%SZ).dump'
```

The database volume survives container replacement. Do not use `docker compose down -v`, which would delete the analytics history. Keep database dumps out of git and site releases.

## Verification

From a Tailscale device, run `python3 ops/analytics/check.py` to check the public collector and private administrative boundary. With Playwright installed and available on `NODE_PATH`, run `node ops/analytics/browser-check.cjs` to verify both previews' pageviews/events, separate IDs, sanitized URLs, no cookies and Do Not Track. Browser checks intentionally create a few events in prelive profiles only.

Tracker blocking or network failure must not prevent the websites from working. Recheck the production and prelive IDs whenever modifying Vite build configuration.

## Portfolio HTTPS

The portfolio's CNAME is `portfoolio.augustroosi.ee` pointing to `august-roosi.github.io`. GitHub Pages holds its certificate and has HTTPS enforcement enabled. If DNS changes stall a future certificate renewal, first check `gh api repos/August-Roosi/Portfoolio/pages/health`. Once the DNS result is valid and HTTPS-eligible, refresh the Pages custom domain and enable HTTPS only after the certificate is approved. Verify both a successful HTTPS request and the HTTP-to-HTTPS redirect.

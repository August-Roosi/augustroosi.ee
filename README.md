# augustroosi.ee

Company homepage of AugustRoosi OÜ (registrikood 17648432). Vite + React + TypeScript + Tailwind 4, static, deployed to GitHub Pages.

- `npm run dev`: local dev server
- `npm run build`: production build into `dist/`
- All copy (ET/EN) and company facts: `src/content.ts`

The founder's portfolio lives in a separate repo (August-Roosi/Portfoolio) at https://portfoolio.augustroosi.ee.

Prelive is private to Tailscale and hosted on the always-on pisuhand VPS:

- Company: https://pisuhand.tail92e670.ts.net:8443
- Portfolio: https://pisuhand.tail92e670.ts.net:10000

Commit changes on `prelive`, then run `npm run deploy:prelive` from each site's repository. This builds a clean archive of the commit with locked dependencies, uploads a separate release over the existing `pisuhand` SSH alias, and atomically switches the preview. It requires bash, rsync and SSH access to pisuhand. Tailscale Serve supplies HTTPS and persists across VPS restarts. No public listener or Funnel is used.

Run `python3 ops/check-prelive.py` from a Tailscale device to verify both previews, their cross-site links and public-port isolation. `/deployment.json` on each preview records its full Git revision. Previous releases remain in `/srv/augustroosi-prelive/<company|portfolio>/releases` for rollback.

Pushes run build checks only. After reviewing prelive, explicitly publish that full revision:

```sh
gh workflow run deploy.yml --repo August-Roosi/augustroosi.ee --ref main -f revision=FULL_REVIEWED_SHA
```

This publishes a production build of the reviewed source through the existing GitHub Pages setup. Production uses public cross-site links; prelive links stay within Tailscale.

Analytics setup, private dashboards, tracked events and verification are documented in [ops/analytics/README.md](ops/analytics/README.md). Production and prelive have separate profiles; analytics changes follow the same prelive-first publishing flow.

# Deployment

- Default to `prelive` for changes. Preview first, then publish only when the user explicitly requests production deployment after review.
- `npm run deploy:prelive` builds a clean commit archive and uploads that revision to the private Tailscale preview on pisuhand. It requires the existing SSH alias and rsync. Commit tracked changes first.
- Company prelive: https://pisuhand.tail92e670.ts.net:8443
- Portfolio prelive: https://pisuhand.tail92e670.ts.net:10000
- `python3 ops/check-prelive.py` checks both private sites and confirms their ports are inaccessible through the public IP.
- Pushes to `prelive` and `main` run build checks. They do not publish public sites.
- Production is an explicit GitHub Actions dispatch using the full revision from prelive's `/deployment.json`: `gh workflow run deploy.yml --repo August-Roosi/augustroosi.ee --ref main -f revision=FULL_REVIEWED_SHA`.
- Production publishes a normal build of that reviewed revision. Prelive builds use private cross-site links; production builds use the public domains.
- Tailscale Serve must remain tailnet-only. Do not enable Funnel for these previews or expose their ports on a public interface.
- Analytics: see `ops/analytics/README.md`. Preserve the private dashboard boundary, separate production/prelive IDs, Do Not Track and query/fragment exclusions. Test events belong only in prelive profiles. No session recording or personal user identifiers are configured.

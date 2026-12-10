"""Check collector availability and ensure public routes cannot expose the dashboard."""
import urllib.error
import urllib.request
from urllib.parse import urlsplit

base = 'https://pisuhand.ee/site-metrics'
with urllib.request.urlopen(base + '/script.js', timeout=20) as response:
    assert response.status == 200
    assert 'javascript' in response.headers['Content-Type']
    assert 'umami' in response.read().decode().lower()
print('Public tracker script is available.')
for path in ['/', '/api/websites', '/api/auth/login', '/api/users', '/script.js/api/websites']:
    try:
        with urllib.request.urlopen(base + path, timeout=20) as response:
            # The existing portal may redirect to its own login, but never to Umami.
            assert urlsplit(response.url).hostname == 'auth.pisuhand.ee' or response.status in (401, 403, 404)
    except urllib.error.HTTPError as error:
        assert error.code in (401, 403, 404, 405)
print('Public dashboard and administrative API routes are blocked.')
with urllib.request.urlopen('https://pisuhand.tail92e670.ts.net:10001/api/heartbeat', timeout=20) as response:
    assert response.status == 200
print('Private dashboard backend responds over Tailscale HTTPS.')

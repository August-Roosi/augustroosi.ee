"""Run from a Tailscale device: python3 ops/check-prelive.py."""
import json
import re
import socket
import urllib.error
import urllib.request

host = 'pisuhand.tail92e670.ts.net'
for port, title, other_port in [
    (8443, 'AugustRoosi OÜ: Digilahendused', 10000),
    (10000, 'August Roosi: Portfoolio', 8443),
]:
    origin = f'https://{host}:{port}'
    with urllib.request.urlopen(origin + '/', timeout=15) as response:
        assert response.status == 200
        html = response.read().decode()
    assert f'<title>{title}</title>' in html, origin
    script = re.search(r'<script[^>]+src="([^"]+)"', html).group(1)
    with urllib.request.urlopen(origin + script, timeout=15) as response:
        javascript = response.read().decode()
    assert f'https://{host}:{other_port}' in javascript, 'Cross-site link must stay on prelive'
    with urllib.request.urlopen(origin + '/deployment.json', timeout=15) as response:
        deployment = json.load(response)
    assert deployment['environment'] == 'prelive'
    assert re.fullmatch(r'[0-9a-f]{40}', deployment['revision'])
    try:
        urllib.request.urlopen(origin + '/prelive-untracked-input-check.txt', timeout=15)
    except urllib.error.HTTPError as error:
        assert error.code == 404
    else:
        raise AssertionError('An untracked build input leaked into prelive')
    try:
        connection = socket.create_connection(('77.42.47.103', port), timeout=3)
    except (TimeoutError, OSError):
        pass
    else:
        connection.close()
        raise AssertionError(f'Prelive port {port} is reachable through the public IP')
    print(f'{origin}: HTTPS, build revision, private cross-link and public-port isolation pass')

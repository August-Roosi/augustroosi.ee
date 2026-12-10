"""Run on pisuhand after compose startup. Secrets stay in the root-only server directory."""
import json
from pathlib import Path
import secrets
import time
import urllib.error
import urllib.request

root = Path('/srv/augustroosi-analytics')
login_file = root / 'admin-login.json'
credentials = json.loads(login_file.read_text()) if login_file.exists() else {
    'username': 'admin', 'password': secrets.token_urlsafe(32),
}
login_file.write_text(json.dumps(credentials, indent=2))
login_file.chmod(0o600)

def request(path, body=None, token=None):
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = 'Bearer ' + token
    req = urllib.request.Request('http://127.0.0.1:3100' + path,
        data=json.dumps(body).encode() if body is not None else None, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)

for attempt in range(60):
    try:
        request('/api/heartbeat')
        break
    except (OSError, ValueError):
        time.sleep(2)
else:
    raise SystemExit('Umami did not become ready within two minutes.')

try:
    auth = request('/api/auth/login', credentials)
except urllib.error.HTTPError as error:
    if error.code != 401:
        raise
    auth = request('/api/auth/login', {'username': 'admin', 'password': 'umami'})
    request('/api/me/password', {'currentPassword': 'umami', 'newPassword': credentials['password']}, auth['token'])
    auth = request('/api/auth/login', credentials)

token = auth['token']
existing = request('/api/websites', token=token)['data']
sites = {}
for key, name, domain, share in [
    ('companyProduction', 'AugustRoosi', 'augustroosi.ee', 'augustroosi'),
    ('portfolioProduction', 'August Roosi portfolio', 'portfoolio.augustroosi.ee', 'portfoolio'),
    ('companyPrelive', 'AugustRoosi prelive', 'pisuhand.tail92e670.ts.net', 'augustroosi-prelive'),
    ('portfolioPrelive', 'August Roosi portfolio prelive', 'pisuhand.tail92e670.ts.net', 'portfoolio-prelive'),
]:
    site = next((item for item in existing if item['name'] == name), None)
    if not site:
        site = request('/api/websites', {'name': name, 'domain': domain, 'shareId': share}, token)
    sites[key] = {'id': site['id'], 'dashboard': 'https://pisuhand.tail92e670.ts.net:10001/share/' + share}
(root / 'websites.json').write_text(json.dumps(sites, indent=2) + '\n')
print(json.dumps(sites, indent=2))  # Website IDs and private dashboard URLs are public configuration, never passwords.

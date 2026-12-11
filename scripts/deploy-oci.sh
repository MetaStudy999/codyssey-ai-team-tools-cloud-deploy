#!/usr/bin/env bash
# Build on the development host, not on the 1GB OCI VM.
set -euo pipefail
if [[ $# -ne 2 ]]; then
  echo "Usage: bash scripts/deploy-oci.sh OCI_PUBLIC_IP SSH_PRIVATE_KEY_PATH" >&2
  exit 2
fi
host=$1
key=$2
[[ $host =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ]] || { echo "Invalid host" >&2; exit 2; }
[[ -r $key ]] || { echo "SSH key is not readable" >&2; exit 2; }
target="ubuntu@$host"
ssh_opts=(-i "$key" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10)
cd "$(dirname "$0")/.."
[[ -z $(git status --porcelain) ]] || { echo "Commit or preserve local changes first." >&2; exit 2; }
revision=$(git rev-parse HEAD)
[[ $revision =~ ^[a-f0-9]{40}$ ]] || exit 2
[[ $(node -p 'process.versions.node.split(".")[0]') == 24 ]] || { echo "Node.js 24 required" >&2; exit 2; }
[[ $(npm -v | cut -d. -f1) == 11 ]] || { echo "npm 11 required" >&2; exit 2; }
# Check remote identity and available tools before any build or deployment.
ssh "${ssh_opts[@]}" "$target" 'sudo -n true && command -v nginx >/dev/null && command -v curl >/dev/null && test "$(hostname)" = codyssey-b3-1-vnic'
npm ci
npm run check
test -s dist/index.html
local_tmp=$(mktemp -d)
remote_tmp=
cleanup() {
  rm -rf -- "$local_tmp"
  if [[ $remote_tmp =~ ^/tmp/b31-oci\.[a-zA-Z0-9]+$ ]]; then
    ssh "${ssh_opts[@]}" "$target" "rm -rf -- '$remote_tmp'" || true
  fi
}
trap cleanup EXIT
tar -czf "$local_tmp/site.tgz" dist nginx/oci.conf
remote_tmp=$(ssh "${ssh_opts[@]}" "$target" 'mktemp -d /tmp/b31-oci.XXXXXXXX')
[[ $remote_tmp =~ ^/tmp/b31-oci\.[a-zA-Z0-9]+$ ]] || exit 2
scp "${ssh_opts[@]}" "$local_tmp/site.tgz" "$target:$remote_tmp/site.tgz"
ssh "${ssh_opts[@]}" "$target" "bash -s -- '$remote_tmp' '$revision'" <<'REMOTE'
set -euo pipefail
tmp=$1
rev=$2
base=/var/www/ai-cloud-lab
available=/etc/nginx/sites-available/b3-1-oci
enabled=/etc/nginx/sites-enabled/b3-1-oci
default=/etc/nginx/sites-enabled/default
current=$base/current
# Refuse to replace unrelated enabled sites or a customized default site.
for entry in /etc/nginx/sites-enabled/*; do
  [[ -e $entry || -L $entry ]] || continue
  [[ $entry == "$default" || $entry == "$enabled" ]] || { echo "Unrelated site: $entry" >&2; exit 2; }
done
if [[ -e $default || -L $default ]]; then
  [[ -L $default && $(readlink -f "$default") == /etc/nginx/sites-available/default ]] || exit 2
  grep -Eq '^[[:space:]]*root[[:space:]]+/var/www/html;' /etc/nginx/sites-available/default || exit 2
fi
if [[ -e $enabled || -L $enabled ]]; then
  [[ -L $enabled && $(readlink -f "$enabled") == "$available" ]] || exit 2
fi
if [[ -e $available || -L $available ]]; then
  [[ -f $available && ! -L $available ]] || exit 2
fi
if [[ -e $current || -L $current ]]; then
  [[ -L $current && $(readlink "$current") == "$base/releases/"* ]] || exit 2
fi
for entry in /etc/nginx/conf.d/*.conf; do
  [[ -e $entry || -L $entry ]] || continue
  echo "Existing conf.d configuration: $entry; review manually." >&2
  exit 2
done
sudo nginx -t
tar -xzf "$tmp/site.tgz" -C "$tmp" --no-same-owner --no-same-permissions
test -s "$tmp/dist/index.html"
test -s "$tmp/nginx/oci.conf"
# Keep immutable releases and original configuration for rollback.
sudo install -d -m 755 "$base/releases" "$base/backups"
stamp="$(date -u +%Y%m%dT%H%M%SZ)-$$"
release="$base/releases/$rev-$stamp"
backup="$base/backups/$stamp"
sudo install -d -m 755 "$release"
sudo install -d -m 700 "$backup"
sudo cp -a "$tmp/dist/." "$release/"
sudo chown -R root:root "$release"
sudo chmod -R a+rX "$release"
had_default=0; had_enabled=0; had_config=0; had_current=0
if [[ -L $default ]]; then sudo cp -a "$default" "$backup/default"; had_default=1; fi
if [[ -L $enabled ]]; then sudo cp -a "$enabled" "$backup/enabled"; had_enabled=1; fi
if [[ -f $available ]]; then sudo cp -a "$available" "$backup/config"; had_config=1; fi
if [[ -L $current ]]; then sudo cp -a "$current" "$backup/current"; had_current=1; fi
rollback() {
  code=$?
  trap - ERR
  set +e
  echo "Deployment failed; restoring previous Nginx configuration." >&2
  sudo rm -f -- "$default" "$enabled" "$available" "$current"
  if ((had_default)); then sudo cp -a "$backup/default" "$default"; fi
  if ((had_enabled)); then sudo cp -a "$backup/enabled" "$enabled"; fi
  if ((had_config)); then sudo cp -a "$backup/config" "$available"; fi
  if ((had_current)); then sudo cp -a "$backup/current" "$current"; fi
  sudo nginx -t && sudo systemctl reload nginx
  exit "$code"
}
trap rollback ERR
sudo install -m 644 "$tmp/nginx/oci.conf" "$available"
sudo ln -sfn "$release" "$current"
sudo ln -sfn "$available" "$enabled"
if ((had_default)); then sudo unlink "$default"; fi
sudo nginx -t
sudo systemctl reload nginx
curl -fsS --max-time 10 http://127.0.0.1/ -o "$tmp/served.html"
cmp "$tmp/dist/index.html" "$tmp/served.html"
[[ $(curl -fsS --max-time 10 http://127.0.0.1/health) == OK ]]
trap - ERR
echo "OCI local deployment verified. Commit: $rev; backup: $backup"
REMOTE
curl -fsS --max-time 15 "http://$host/" -o "$local_tmp/served.html"
cmp dist/index.html "$local_tmp/served.html"
[[ $(curl -fsS --max-time 15 "http://$host/health") == OK ]]
printf 'External product and health checks PASS: http://%s/ (%s)\n' "$host" "$revision"

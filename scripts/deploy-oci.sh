#!/usr/bin/env bash
# Build on the development host, then deploy to the existing B3-1 VM.
set -euo pipefail
if [[ $# -ne 2 ]]; then
  echo "Usage: bash scripts/deploy-oci.sh OCI_PUBLIC_IP SSH_PRIVATE_KEY_PATH" >&2
  exit 2
fi
host=$1
key=$2
[[ $host =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ]] || { echo "Invalid host" >&2; exit 2; }
[[ -r $key ]] || { echo "SSH key is not readable" >&2; exit 2; }
key=$(realpath -- "$key")
target="ubuntu@$host"
ssh_opts=(-i "$key" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes
  -o ConnectTimeout=10 -o ServerAliveInterval=10 -o ServerAliveCountMax=2)
if [[ -n ${OCI_SSH_KNOWN_HOSTS:-} ]]; then
  ssh_opts+=(-o "UserKnownHostsFile=$(realpath -- "$OCI_SSH_KNOWN_HOSTS")")
fi

cd "$(dirname "$0")/.."
[[ -z $(git status --porcelain) ]] || { echo "Commit or preserve local changes first." >&2; exit 2; }
revision=$(git rev-parse HEAD)
[[ $revision =~ ^[a-f0-9]{40}$ ]] || exit 2
node_major=$(node -p 'process.versions.node.split(".")[0]')
npm_version=$(npm -v)
[[ $node_major == 24 ]] || { echo "Node.js 24 required" >&2; exit 2; }
[[ ${npm_version%%.*} == 11 ]] || { echo "npm 11 required" >&2; exit 2; }
ssh "${ssh_opts[@]}" "$target" 'sudo -n true && command -v nginx >/dev/null && command -v curl >/dev/null && test "$(hostname)" = codyssey-b3-1-vnic'
npm ci
npm run check
test -s dist/index.html

local_tmp=$(mktemp -d)
remote_tmp=
connection_pid=
decision_guard=
reply=
cleanup() {
  if [[ -n $reply ]]; then exec {reply}>&-; fi
  if [[ -n $decision_guard ]]; then exec {decision_guard}>&-; fi
  if [[ -n $connection_pid ]]; then
    wait "$connection_pid" || true
  fi
  if [[ $remote_tmp =~ ^/tmp/b31-oci\.[a-zA-Z0-9]+$ ]]; then
    # The validated path is generated on the server and expanded here.
    # shellcheck disable=SC2029
    timeout 20s ssh "${ssh_opts[@]}" "$target" "rm -rf -- '$remote_tmp'" || true
  fi
  rm -rf -- "$local_tmp"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
printf 'OK' > "$local_tmp/expected-health"

cat > "$local_tmp/activate.sh" <<'REMOTE'
set -euo pipefail
tmp=$1
rev=$2
base=/var/www/ai-cloud-lab
available=/etc/nginx/sites-available/b3-1-oci
enabled=/etc/nginx/sites-enabled/b3-1-oci
default=/etc/nginx/sites-enabled/default
current=$base/current

test "$(hostname)" = codyssey-b3-1-vnic
exec 9>/run/lock/b3-1-oci-deploy.lock
flock -n 9 || { echo "Another B3-1 deployment is active." >&2; exit 2; }
for entry in /etc/nginx/sites-enabled/*; do
  [[ -e $entry || -L $entry ]] || continue
  [[ $entry == "$default" || $entry == "$enabled" ]] || { echo "Unrelated site: $entry" >&2; exit 2; }
done
for entry in /etc/nginx/conf.d/*.conf; do
  [[ -e $entry || -L $entry ]] || continue
  echo "Existing conf.d configuration: $entry; review manually." >&2
  exit 2
done
if [[ -e $default || -L $default ]]; then
  default_config=/etc/nginx/sites-available/default
  [[ -L $default && -f $default_config && ! -L $default_config && $(readlink -f "$default") == "$default_config" ]] || exit 2
  expected=$(dpkg-query -W -f='${Conffiles}\n' nginx-common | awk -v path="$default_config" '$1 == path {print $2}')
  actual=$(md5sum "$default_config" | cut -d' ' -f1)
  [[ -n $expected && $expected == "$actual" ]] || { echo "Customized default site; review manually." >&2; exit 2; }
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
nginx -t
test -s "$tmp/dist/index.html"
test -s "$tmp/nginx/oci.conf"

install -d -m 755 "$base/releases" "$base/backups"
stamp="$(date -u +%Y%m%dT%H%M%SZ)-$$"
release="$base/releases/$rev-$stamp"
backup="$base/backups/$stamp"
install -d -m 755 "$release"
install -d -m 700 "$backup"
cp -a "$tmp/dist/." "$release/"
chown -R root:root "$release"
chmod -R a+rX "$release"
state_paths=("$default" "$enabled" "$available" "$current")
backup_names=(default enabled config current)
for index in "${!state_paths[@]}"; do
  path=${state_paths[index]}
  if [[ -e $path || -L $path ]]; then
    cp -a -- "$path" "$backup/${backup_names[index]}"
  fi
done

rollback() {
  code=$?
  trap - EXIT
  set +e
  failed=0
  echo "Deployment verification failed; restoring previous Nginx state." >&2
  for index in "${!state_paths[@]}"; do
    path=${state_paths[index]}
    saved="$backup/${backup_names[index]}"
    rm -f -- "$path" || failed=1
    if [[ -e $saved || -L $saved ]]; then cp -a -- "$saved" "$path" || failed=1; fi
  done
  if ! { nginx -t && systemctl reload nginx; } || ((failed)); then
    echo "Rollback needs operator attention. Backup: $backup" >&2
  fi
  exit "$code"
}
trap rollback EXIT
trap 'exit 129' HUP
trap 'exit 130' INT
trap 'exit 143' TERM
install -m 644 "$tmp/nginx/oci.conf" "$available"
ln -sfn "$release" "$current"
ln -sfn "$available" "$enabled"
if [[ -L $default ]]; then unlink "$default"; fi
nginx -t
systemctl reload nginx

printf 'OK' > "$tmp/expected-health"
verified=0
for attempt in {1..10}; do
  if [[ $(curl -fsS --max-time 2 -o "$tmp/served.html" -w '%{http_code}' http://127.0.0.1/) == 200 ]] &&
     cmp -s "$release/index.html" "$tmp/served.html" &&
     [[ $(curl -fsS --max-time 2 -o "$tmp/health" -w '%{http_code}' http://127.0.0.1/health) == 200 ]] &&
     cmp -s "$tmp/expected-health" "$tmp/health"; then
    verified=1
    break
  fi
  sleep 1
done
((verified))
printf 'READY\n'
# The client must verify the public endpoint before committing this release.
if ! IFS= read -r -t 45 decision || [[ $decision != COMMIT ]]; then exit 1; fi
trap - EXIT
printf 'OCI deployment verified. Commit: %s; backup: %s; time: %s\n' "$rev" "$backup" "$(date -u +%FT%TZ)"
REMOTE

tar -czf "$local_tmp/site.tgz" dist nginx/oci.conf
remote_tmp=$(ssh "${ssh_opts[@]}" "$target" 'mktemp -d /tmp/b31-oci.XXXXXXXX')
[[ $remote_tmp =~ ^/tmp/b31-oci\.[a-zA-Z0-9]+$ ]] || exit 2
scp "${ssh_opts[@]}" "$local_tmp/site.tgz" "$local_tmp/activate.sh" "$target:$remote_tmp/"
# Closing the decision FIFO without sending COMMIT lets the server roll back.
mkfifo "$local_tmp/decision"
exec {decision_guard}<>"$local_tmp/decision"
timeout --kill-after=5s 160s ssh -T "${ssh_opts[@]}" "$target" \
  "tar -xzf '$remote_tmp/site.tgz' -C '$remote_tmp' --no-same-owner --no-same-permissions && sudo -n bash '$remote_tmp/activate.sh' '$remote_tmp' '$revision'" \
  < "$local_tmp/decision" {decision_guard}>&- > "$local_tmp/receipt" &
connection_pid=$!
exec {reply}>"$local_tmp/decision"
exec {decision_guard}>&-
decision_guard=
for ((attempt = 0; attempt < 100; attempt++)); do
  if grep -Fxq READY "$local_tmp/receipt" || ! kill -0 "$connection_pid" 2>/dev/null; then break; fi
  sleep 1
done
if ! grep -Fxq READY "$local_tmp/receipt"; then
  echo "OCI release did not become ready." >&2
  exit 1
fi
[[ $(curl -fsS --max-time 15 -o "$local_tmp/served.html" -w '%{http_code}' "http://$host/") == 200 ]]
cmp dist/index.html "$local_tmp/served.html"
[[ $(curl -fsS --max-time 15 -o "$local_tmp/health" -w '%{http_code}' "http://$host/health") == 200 ]]
cmp "$local_tmp/expected-health" "$local_tmp/health"

printf 'COMMIT\n' >&"$reply"
exec {reply}>&-
reply=
wait "$connection_pid"
connection_pid=
grep -F "OCI deployment verified. Commit: $revision;" "$local_tmp/receipt"
printf 'External product and health checks PASS (HTTP 200, exact body): http://%s/ (%s)\n' "$host" "$revision"

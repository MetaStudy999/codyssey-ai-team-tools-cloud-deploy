#!/bin/sh
set -eu

case "${PORT:-}" in
    ''|*[!0-9]*)
        echo "PORT must be an integer from 1 through 65535" >&2
        exit 1
        ;;
esac

if [ "${#PORT}" -gt 5 ] || [ "$PORT" -lt 1 ] || [ "$PORT" -gt 65535 ]; then
    echo "PORT must be an integer from 1 through 65535" >&2
    exit 1
fi

if ! grep -Eq "^[[:space:]]*listen 0[.]0[.]0[.]0:$PORT;$" /etc/nginx/conf.d/default.conf; then
    echo "Nginx configuration did not resolve PORT" >&2
    exit 1
fi
nginx -t

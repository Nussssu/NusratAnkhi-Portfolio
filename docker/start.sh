#!/bin/sh
set -e
cd /app

# No secrets live in this app (no DB, no logins), so generate a key if none is provided.
if [ -z "$APP_KEY" ]; then
  export APP_KEY="$(php artisan key:generate --show --no-ansi)"
fi

php artisan config:cache
php artisan route:cache
php artisan view:cache

export SERVER_NAME=":${PORT:-10000}"
exec frankenphp run --config /etc/frankenphp/Caddyfile --adapter caddyfile

#!/bin/sh
set -eu

if [ -n "${WAIT_FOR_DB:-}" ]; then
  ./docker/wait-for-db.sh "${DB_HOST:-db}" "${DB_PORT:-5432}"
fi

exec "$@"

#!/bin/sh
set -eu

./docker/wait-for-db.sh "${DB_HOST:-db}" "${DB_PORT:-5432}"
exec npx prisma migrate deploy

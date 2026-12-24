#!/bin/sh
set -eu

mkdir -p "${UPLOAD_DIR:-/app/data/uploads}"
chown -R nextjs:nodejs /app/data

exec runuser -u nextjs -- "$@"

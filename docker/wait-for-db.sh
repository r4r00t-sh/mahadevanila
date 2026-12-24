#!/bin/sh
set -eu

host="${1:-db}"
port="${2:-5432}"
attempt=1

until node -e "const n=require('net'); const s=n.connect({host:process.argv[1],port:Number(process.argv[2])},()=>{s.end();process.exit(0)}); s.on('error',()=>process.exit(1))" "$host" "$port"; do
  if [ "$attempt" -ge 30 ]; then
    echo "database ${host}:${port} did not become ready" >&2
    exit 1
  fi
  attempt=$((attempt + 1))
  sleep 2
done

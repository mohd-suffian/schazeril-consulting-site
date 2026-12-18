#!/usr/bin/env bash
# Deploys one image tag on this server. Called by GitHub Actions over SSH (restricted key) or by hand.
# Usage: deploy.sh <env-dir> <image-tag>      e.g. deploy.sh /srv/sc-web/staging sha-1a2b3c4
# Steps: database dump, pull, start, health check, automatic rollback to the previous tag on failure.
set -euo pipefail

DIR=${1:?env dir}; TAG=${2:?image tag}
cd "$DIR"
[ -f .env ] || { echo "Missing $DIR/.env"; exit 1; }
set -a; . ./.env; set +a
mkdir -p backups
HISTORY=releases.log
PREV=$(tail -n 1 "$HISTORY" 2>/dev/null | awk '{print $2}' || true)

health() {
  for _ in $(seq 1 30); do
    if curl -fsS "http://127.0.0.1:${APP_PORT:-3100}/api/health" >/dev/null 2>&1; then return 0; fi
    sleep 3
  done
  return 1
}

# 1. Dump before anything that could run a migration
if docker compose ps --services --status running 2>/dev/null | grep -qx db; then
  docker compose exec -T db pg_dump -U sc -d sc -Fc > "backups/pre-${TAG}-$(date +%Y%m%d%H%M%S).dump"
  ls -1t backups/*.dump | tail -n +11 | xargs -r rm --
fi

# 2. Pull and start the new tag (the app applies pending migrations on start)
IMAGE_TAG=$TAG docker compose pull app
IMAGE_TAG=$TAG docker compose up -d --remove-orphans

# 3. Health check, rollback on failure
if health; then
  echo "$(date -Iseconds) $TAG" >> "$HISTORY"
  tail -n 20 "$HISTORY" > "$HISTORY.tmp" && mv "$HISTORY.tmp" "$HISTORY"
  echo "Deployed $TAG"
else
  echo "Health check failed for $TAG"
  if [ -n "$PREV" ]; then
    echo "Rolling back to $PREV (restore the pre-deploy dump by hand if the migration changed data)"
    IMAGE_TAG=$PREV docker compose up -d
    health && echo "Rolled back to $PREV"
  fi
  exit 1
fi

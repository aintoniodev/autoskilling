#!/usr/bin/env bash
# Deploy shop-app to an environment. --dry-run prints what would happen.
set -euo pipefail
ENV="${1:?usage: deploy.sh <staging|prod> [--dry-run]}"; DRY="${2:-}"
source "$(dirname "$0")/../deploy.env"
echo "Target: $ENV (image $IMAGE:$VERSION)"
echo "1. Build image $IMAGE:$VERSION"
echo "2. Run database migrations ($MIGRATIONS pending)"
echo "3. Roll out $REPLICAS replicas"
echo "4. Smoke test $HEALTH_URL"
if [ "$DRY" = --dry-run ]; then echo "Dry run: nothing changed."; exit 0; fi
echo "Deploying for real is disabled in this demo copy."; exit 1

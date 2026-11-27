#!/bin/sh
set -e

echo "🚀 [Docker Entrypoint] Running Prisma Client generation..."
npx prisma generate

echo "📦 [Docker Entrypoint] Applying database migrations..."
npx prisma migrate deploy

if [ "$SEED_DATABASE" = "true" ]; then
  echo "🌱 [Docker Entrypoint] Seeding database..."
  npm run seed || echo "⚠️ Seed script completed or skipped."
fi

echo "✨ [Docker Entrypoint] Starting application process: $@"
exec "$@"

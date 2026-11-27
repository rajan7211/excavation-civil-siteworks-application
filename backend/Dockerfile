# Multi-stage Dockerfile for NestJS Backend
FROM node:22-slim AS base

# Install OpenSSL for Prisma and curl for healthchecks
RUN apt-get update -y && \
    apt-get install -y --no-install-recommends openssl ca-certificates curl && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package manifests & prisma schema for layer caching
COPY package*.json ./
COPY prisma ./prisma/

# ==============================================================================
# Development Stage
# ==============================================================================
FROM base AS development
ENV NODE_ENV=development

RUN npm install
COPY . .
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 3000
ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["npm", "run", "start:dev"]

# ==============================================================================
# Build Stage
# ==============================================================================
FROM base AS builder

# Install all dependencies including @nestjs/cli for building
RUN npm install
COPY . .
RUN npx prisma generate
RUN npm run build

# ==============================================================================
# Production Stage
# ==============================================================================
FROM node:22-slim AS production
RUN apt-get update -y && \
    apt-get install -y --no-install-recommends openssl ca-certificates curl && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
COPY prisma ./prisma/
RUN npm install --omit=dev && npx prisma generate

COPY --from=builder /app/dist ./dist
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 3000
ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["node", "dist/main"]

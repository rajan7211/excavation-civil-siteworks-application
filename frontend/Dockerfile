# Multi-stage Dockerfile for React/Vite Frontend
FROM node:22-alpine AS base

WORKDIR /app

# Copy package manifests for caching
COPY package*.json ./

# ==============================================================================
# Development Stage
# ==============================================================================
FROM base AS development
ENV NODE_ENV=development

RUN npm install
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# ==============================================================================
# Build Stage
# ==============================================================================
FROM base AS builder

# Install all dependencies including typescript & vite for building
RUN npm install
COPY . .
RUN npm run build

# ==============================================================================
# Production Stage (Nginx Reverse Proxy & Static Host)
# ==============================================================================
FROM nginx:alpine AS production

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]

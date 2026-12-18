# Schazeril Consulting site: Next.js standalone + Payload. Built in GitHub Actions, pushed to GHCR, never built on servers.
FROM node:22.23.5-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml .npmrc ./
RUN corepack enable pnpm && pnpm install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Build needs no database: pages render at request time.
RUN corepack enable pnpm && pnpm run build

FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    MEDIA_DIR=/app/media
ARG APP_VERSION=dev
ARG GIT_SHA=dev
LABEL org.opencontainers.image.source="https://github.com/mohd-suffian/schazeril-consulting-site" \
      org.opencontainers.image.version=$APP_VERSION \
      org.opencontainers.image.revision=$GIT_SHA
ENV APP_VERSION=$APP_VERSION GIT_SHA=$GIT_SHA

# Runtime needs node only: patch the OS and drop npm, yarn and corepack (and their dependency CVEs).
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
      /usr/local/bin/yarn /usr/local/bin/yarnpkg /opt/yarn-* \
 && addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs \
 && mkdir -p .next /app/media && chown nextjs:nodejs .next /app/media
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health >/dev/null || exit 1
CMD ["node", "server.js"]

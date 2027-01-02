# --- deps ---
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# --- builder ---
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Google Analytics 4. The ID is public: every visitor can see it in the page.
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID=G-0L5M9ENF5Q
RUN npm run build

# --- runner ---
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# The SEO tracker saves its JSON file here. docker-compose.yml mounts a volume on it.
RUN mkdir -p data && chown nextjs:nodejs data

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]

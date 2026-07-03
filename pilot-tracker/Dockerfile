FROM node:22-slim AS base
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app

FROM base AS build
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci
COPY . .
RUN npm run build

FROM base AS runner
ENV NODE_ENV=production
ENV DATABASE_URL=file:/data/pilot.db
COPY --from=build /app ./
RUN mkdir -p /data
EXPOSE 3000
# Migrate + seed (idempotent) on every boot, then serve.
CMD ["sh", "-c", "npx prisma migrate deploy && npx prisma db seed && npm start"]

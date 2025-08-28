FROM node:20-alpine AS base
WORKDIR /app

FROM base AS deps
RUN corepack enable && npm i -g pnpm@9.6.0
COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY services/api/package.json services/api/package.json
RUN pnpm install --frozen-lockfile || true

FROM deps AS build
COPY . .
RUN pnpm --filter @services/api build

FROM base AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app .
EXPOSE 4000
CMD ["node", "services/api/dist/index.js"]


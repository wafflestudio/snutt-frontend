# 빌드 컨텍스트는 저장소 루트다 (워크스페이스 패키지 @sf/snutt-api 를 함께 넣어야 한다)
# docker build -f apps/theme-market/Dockerfile .

# Builder
FROM node:20-alpine AS builder
ARG APP_ENV
ARG BUILD_NUMBER
# ENV NODE_ENV production
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json yarn.lock ./
COPY packages/snutt-api ./packages/snutt-api
COPY apps/theme-market ./apps/theme-market

ENV NEXT_PUBLIC_BUILD_NUMBER=$BUILD_NUMBER
RUN yarn
WORKDIR /app/apps/theme-market
RUN yarn build

# Runner
FROM node:20-alpine AS runner

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

ENV NODE_ENV production
WORKDIR /app

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/theme-market ./apps/theme-market

RUN chown -R nextjs:nodejs /app/apps/theme-market/.next
RUN echo "YARN VERSION IN RUNNER: " && yarn --version

USER nextjs
WORKDIR /app/apps/theme-market

EXPOSE 3000

ENV NEXT_TELEMETRY_DISABLED 1

CMD ["yarn", "start"]

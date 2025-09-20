FROM node:20-slim
WORKDIR /app
COPY package.json pnpm-lock.yaml* .npmrc* ./ || true
COPY packages ./packages
COPY apps/backend ./apps/backend
RUN corepack enable && pnpm -C apps/backend i --prefer-offline && pnpm -C packages/filedb i --prefer-offline && pnpm -C packages/filedb build && pnpm -C apps/backend build
EXPOSE 4000
CMD ["node","apps/backend/dist/main.js"]
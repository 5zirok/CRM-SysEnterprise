FROM node:20-slim
WORKDIR /app
COPY apps/frontend ./apps/frontend
WORKDIR /app/apps/frontend
RUN corepack enable && pnpm i && pnpm build
EXPOSE 3000
CMD ["pnpm","start","-p","3000"]
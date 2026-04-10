FROM node:20-slim

WORKDIR /app

COPY pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/admin/package.json ./client/admin/package.json

RUN npm install -g pnpm@10.32.0 && pnpm install --filter @do4ai/client-admin-template...

COPY . .

WORKDIR /app/client/admin

EXPOSE 4000

CMD ["pnpm", "dev", "--host", "0.0.0.0", "--port", "4000"]

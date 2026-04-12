FROM node:20-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

RUN npm run build

EXPOSE 4321

CMD ["node", "./dist/server/entry.mjs"]

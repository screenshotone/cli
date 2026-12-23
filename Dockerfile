FROM oven/bun:latest

WORKDIR /app

COPY package.json bun.lock ./

RUN bun install --production

COPY index.ts tsconfig.json ./
COPY src ./src

ENTRYPOINT ["bun", "run", "index.ts"]


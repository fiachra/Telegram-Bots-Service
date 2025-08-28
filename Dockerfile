FROM node:alpine

WORKDIR /app    

RUN npm i -g pnpm

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

CMD ["node", "build/src/server.js"]

ARG BUILD_FROM=ghcr.io/home-assistant/base:latest
FROM ${BUILD_FROM}

RUN apk add --no-cache nodejs

WORKDIR /app
COPY server.js index.html ./

CMD ["node", "/app/server.js"]
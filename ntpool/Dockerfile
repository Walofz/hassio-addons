ARG BUILD_FROM=ghcr.io/home-assistant/base:latest
FROM golang:1.22-alpine AS builder

RUN apk add --no-cache git
WORKDIR /src
RUN git clone --depth 1 https://github.com/Walofz/ntpool.git .
RUN CGO_ENABLED=0 go build -ldflags="-w -s" -o ntpool main.go

FROM alpine:latest
RUN apk add --no-cache ca-certificates jq
WORKDIR /app
COPY --from=builder /src/ntpool ./ntpool
COPY --from=builder /src/public ./public
RUN mkdir -p /data

COPY run.sh /run.sh
RUN chmod a+x /run.sh

EXPOSE 3333 8080
CMD ["/run.sh"]

# Stage 1: Build application
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

RUN npm run build

# Stage 2: Serve application
FROM nginxinc/nginx-unprivileged:alpine
LABEL org.opencontainers.image.source="https://github.com/EmanuelHennig/devjobs"
LABEL org.opencontainers.image.description="DevJobs - Portal de vagas de tecnologia"
LABEL org.opencontainers.image.licenses="UNLICENSED"

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8080

USER 101

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
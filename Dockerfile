FROM node:24-bookworm-slim@sha256:f3690d9da7fcdea20facb2f14f08cbd0f6e442164d8b4bae44f11e850597b48f AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN node --version && npm --version && npm ci --no-audit --no-fund
COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
COPY public ./public
RUN npm run build

FROM nginx:1.30-alpine@sha256:8eb04fe3b385090e9aa02961f77398ad09b6bf33ab07f6669a5bb7acce22c0d3
# Fixed packages identified by the Alpine 3.24 security database.
RUN apk add --no-cache --upgrade \
    busybox=1.37.0-r32 busybox-binsh=1.37.0-r32 ssl_client=1.37.0-r32 \
    libcrypto3=3.5.10-r0 libssl3=3.5.10-r0 \
    libexpat=2.11.0-r0 libxml2=2.13.9-r5 zlib=1.4-r0
ENV PORT=8080 NGINX_ENVSUBST_FILTER="^PORT$"
COPY --from=build /app/dist/ /srv/ai-cloud-lab/
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --chmod=755 nginx/40-check-config.sh /docker-entrypoint.d/40-check-config.sh

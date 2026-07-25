# Stage 1: Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY resqlink-app/package*.json ./
RUN npm ci

# Copy source code and build production bundle
COPY resqlink-app/ ./
RUN npm run build

# Stage 2: Production Nginx Server Stage
FROM nginx:alpine

# Copy Nginx custom configuration for SPA fallback and performance caching
RUN rm -rf /etc/nginx/conf.d/default.conf
COPY infrastructure/nginx.conf /etc/nginx/conf.d/default.conf

# Copy build artifacts from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

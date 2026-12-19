FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
ARG API_SERVER=http://localhost:8500
ARG WS_SERVER=ws://localhost:8500
ENV REACT_APP_API_SERVER=$API_SERVER \
    WS_SERVER=$WS_SERVER \
    REACT_APP_NETWORK=mainnet
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/build ./build
COPY --from=builder /app/server.js ./server.js
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 8080
CMD ["node", "server.js"]

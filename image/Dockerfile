# A Next.js application on the stock Node.js image: nothing here is built for WebAssembly.
FROM docker.io/library/node:24-alpine AS build
WORKDIR /app
COPY image/site/ ./
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm install --no-audit --no-fund && npx next build

FROM docker.io/library/node:24-alpine
WORKDIR /app
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static .next/static
ENV PORT=8000 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1 NODE_ENV=production
EXPOSE 8000
CMD ["node", "server.js"]

# Production Dockerfile for AlgoPath C++17 Online Judge (Step 3 — Option A)
FROM node:22-bookworm-slim

# Install GNU C++ compiler (g++) without extra bloat
RUN apt-get update \
  && apt-get install -y --no-install-recommends g++ \
  && rm -rf /var/lib/apt/lists/*

# Create unprivileged user for sandboxed code execution
RUN groupadd --system judge && useradd --system --gid judge --create-home judge

WORKDIR /app
COPY package.json index.mjs ./
RUN chown -R judge:judge /app

USER judge

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "index.mjs"]

# Stage 0: Base image
FROM node:lts-alpine AS base
# Install pnpm for all stages
RUN corepack enable pnpm

# Stage 1: Install dependencies
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
# Use pnpm install
RUN pnpm install --frozen-lockfile

# Stage 2: Build the application
FROM base AS builder
WORKDIR /app
COPY . .
# Copy node_modules from the dependencies stage
COPY --from=deps /app/node_modules ./node_modules
# Run the build
RUN pnpm run build

# Stage 3: Production server (Runner)
# Use a minimal base image for the final production layer
FROM node:lts-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

# 1. Copy the standalone output (includes all necessary files for a lean image)
# The standalone folder contains *server.js* and all required node_modules.
COPY --from=builder /app/.next/standalone ./

# 2. Copy the public directory (for static assets like favicon, images, etc.)
COPY --from=builder /app/public ./public

# 3. Copy the static assets built by Next.js
# This is required for client-side assets and should be copied into the final .next/static folder.
# NOTE: The standalone copy (line 1) may already include the .next/static folder if it was in the source,
# but it's often safer to explicitly copy it, especially for App Router builds. 
# We'll copy it to the correct location for the standalone server to find.
COPY --from=builder /app/.next/static ./.next/static

# Cloud Run automatically injects the PORT environment variable.
# It is a best practice to expose it but the server must listen on it.
EXPOSE 8080

# Next.js standalone server defaults to listening on 0.0.0.0 and port 3000.
# Cloud Run requires the server to listen on the port specified by the $PORT environment variable (default 8080).
# The 'node server.js' command from the standalone output is correct.
# Cloud Run will automatically set the required environment variables.
CMD ["node", "server.js"]
# syntax=docker.io/docker/dockerfile:1

# Base image with Node.js
FROM node:18-alpine AS base

# Install necessary dependencies (e.g., libc6-compat for compatibility)
RUN apk add --no-cache libc6-compat

# Step 1: Install dependencies
FROM base AS deps
WORKDIR /app

# Copy package.json and lock files
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* .npmrc* ./

# Install dependencies using npm ci (for clean installation)
RUN npm ci

# Step 2: Build the app (standalone mode)
FROM base AS builder
WORKDIR /app

# Copy node_modules from the deps step
COPY --from=deps /app/node_modules ./node_modules

# Copy the rest of the source code
COPY . .

# Build the Next.js app in standalone mode
RUN npm run build

# Step 3: Run the app using standalone output
FROM base AS runner
WORKDIR /app

# Set environment variables
ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"
ENV API_URL=http://backend:5001

# Create a user to run the app (for security reasons)
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy the standalone output (including server.js and static files)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone /app
COPY --from=builder --chown=nextjs:nodejs /app/.next/static /app/.next/static

# Set the user to nextjs
USER nextjs

# Expose port 3000
EXPOSE 3000

# CMD to run the app using node server.js (standalone output)
CMD ["node", "server.js"]

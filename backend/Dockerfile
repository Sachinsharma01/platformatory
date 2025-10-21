# ---- Base ----
FROM node:20-alpine AS base
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install ALL dependencies (including dev dependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Generate Prisma Client first (needed for TypeScript compilation)
RUN npx prisma generate

# Build the application
RUN npm run build

# Remove dev dependencies to reduce image size
RUN npm prune --production

# Note: Don't run migrations in Dockerfile - do it at runtime or separately
# RUN npx prisma migrate deploy
    
EXPOSE 3000
CMD ["npm", "run", "start"]
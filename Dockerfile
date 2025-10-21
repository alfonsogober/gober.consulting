# Use Node.js 18 as the base image
FROM node:18-slim

# Install required dependencies
RUN apt-get update && apt-get install -y \
    curl \
    apt-transport-https \
    ca-certificates \
    gnupg \
    lsb-release \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Install Google Cloud SDK
ENV PYTHONDONTWRITEBYTECODE=1
RUN echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | tee -a /etc/apt/sources.list.d/google-cloud-sdk.list && \
    curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | apt-key --keyring /usr/share/keyrings/cloud.google.gpg add - && \
    apt-get update && apt-get install -y google-cloud-cli && \
    gcloud config set disable_usage_reporting true && \
    # Enable Transcoder API
    gcloud services enable transcoder.googleapis.com && \
    # Clean up
    rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the TypeScript code
RUN npm run build

# Set environment variables
ENV NODE_ENV=production
ENV PORT=8080

# Start the server
CMD ["node", "dist/index.js"]

# Expose the port
EXPOSE 8080 
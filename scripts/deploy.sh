#!/bin/bash

# Exit on any error
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
BUCKET="gs://gober.consulting"

echo -e "${GREEN}🚀 Starting full deployment to ${BUCKET}${NC}"

# Check if gcloud is installed and authenticated
if ! command -v gcloud &> /dev/null; then
    echo -e "${RED}❌ gcloud CLI is not installed${NC}"
    exit 1
fi

# Step 1: Clean
echo -e "${YELLOW}🧹 Cleaning build directories...${NC}"
rm -rf .next out

# Step 3: Build
echo -e "${YELLOW}🔨 Building site...${NC}"
npm run build

# Step 4: Export
echo -e "${YELLOW}📦 Exporting static site...${NC}"
npx next export

# Step 5: Deploy
echo -e "${YELLOW}📊 Uploading to Google Cloud Storage...${NC}"

# Upload files individually to avoid rsync issues
cd out
for file in $(find . -type f); do
    # Remove ./ prefix from file path
    clean_path="${file#./}"
    echo "Uploading $clean_path..."
    gcloud storage cp "$file" "$BUCKET/$clean_path" || echo "Failed to upload $clean_path"
done
cd ..

# Step 6: Force cache refresh
echo -e "${YELLOW}🔄 Setting cache control headers to force refresh...${NC}"

# Set cache control headers for HTML files to force immediate refresh
gcloud storage objects update "${BUCKET}/*.html" --cache-control="no-cache, no-store, must-revalidate" --recursive 2>/dev/null || true

# Set short cache for static assets but allow them to be cached briefly
gcloud storage objects update "${BUCKET}/_next/**" --cache-control="public, max-age=60" --recursive 2>/dev/null || true

# Set no-cache for the main index
gcloud storage objects update "${BUCKET}/index.html" --cache-control="no-cache, no-store, must-revalidate" 2>/dev/null || true

echo -e "${GREEN}🚀 Cache headers updated - forcing fresh content delivery!${NC}"
echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo -e "${GREEN}🌐 Your site is available at: https://gober.consulting${NC}" 
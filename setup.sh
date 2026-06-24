#!/bin/bash
# TechLearn Hub - Project Setup Script
# Creates full folder structure for the application

BASE_DIR="."

# Create all necessary directories
mkdir -p lib
mkdir -p models
mkdir -p hooks
mkdir -p utils
mkdir -p types
mkdir -p constants
mkdir -p "app/(auth)/login"
mkdir -p "app/(auth)/signup"
mkdir -p "app/(auth)/forgot-password"
mkdir -p "app/(auth)/reset-password"
mkdir -p "app/(main)/courses"
mkdir -p "app/(main)/learn"
mkdir -p "app/(main)/search"
mkdir -p "app/(main)/dashboard"
mkdir -p "app/(main)/admin"
mkdir -p "app/api/auth"
mkdir -p "app/api/courses"
mkdir -p "app/api/lessons"
mkdir -p "app/api/videos"
mkdir -p "app/api/search"
mkdir -p "app/api/user"
mkdir -p "components/navbar"
mkdir -p "components/hero"
mkdir -p "components/course"
mkdir -p "components/lesson"
mkdir -p "components/video"
mkdir -p "components/auth"
mkdir -p "components/dashboard"
mkdir -p "components/common"
mkdir -p "components/ui"

echo "✅ All directories created successfully!"
echo "Now installing dependencies..."
npm install
echo "✅ Setup complete! Now you can run: npm run dev"

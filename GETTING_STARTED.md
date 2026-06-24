# 🚀 TechLearn Hub - Getting Started Checklist

## Complete Setup Workflow

Use this checklist to setup and get TechLearn Hub running in your environment.

---

## ✅ Phase 1: Pre-Setup (5 minutes)

### Prerequisites Check

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Git installed (`git --version`)
- [ ] MongoDB Atlas account created (https://www.mongodb.com/cloud/atlas)
- [ ] MongoDB cluster created
- [ ] Database user created in MongoDB Atlas

### Documents to Read

- [ ] Read `README_MAIN.md` (project overview)
- [ ] Read `SETUP_GUIDE.md` (detailed setup)
- [ ] Review `FINAL_SUMMARY.md` (what's included)

---

## ✅ Phase 2: MongoDB Setup (5 minutes)

### Create MongoDB Atlas Cluster

- [ ] Sign up at https://www.mongodb.com/cloud/atlas
- [ ] Create new project
- [ ] Create new cluster (free tier M0)
- [ ] Wait for cluster to be deployed
- [ ] Create database user:
  - [ ] Username: `techlearn_user`
  - [ ] Password: (save securely)
  - [ ] Role: Read and write to any database

### Get Connection String

- [ ] Click "Connect" button on cluster
- [ ] Select "Drivers" option
- [ ] Copy connection string:
  ```
  mongodb+srv://techlearn_user:password@cluster.mongodb.net/techlearn-hub?retryWrites=true&w=majority
  ```
- [ ] Save it for .env.local configuration
- [ ] Add IP address to IP Access List:
  - [ ] Click "Network Access"
  - [ ] Add "0.0.0.0" for development (restrict in production)
  - [ ] Click "Confirm"

---

## ✅ Phase 3: Project Setup (10 minutes)

### Navigate to Project

```bash
cd c:\Users\ASUS\Tech-learn\techlearn-hub
```

### Install Dependencies

```bash
npm install
```

**This will install:**

- Next.js 16.1.0
- React 19.2.3
- Mongoose (MongoDB)
- JWT & bcryptjs (auth)
- Tailwind CSS
- Framer Motion (animations)
- And 10+ more packages

Wait for installation to complete (2-5 minutes)

### Verify Installation

```bash
npm list | head -20
```

Look for:

- [ ] next@16.1.0
- [ ] react@19.2.3
- [ ] mongoose@^8.4.0
- [ ] jsonwebtoken@^9.1.2

---

## ✅ Phase 4: Environment Configuration (5 minutes)

### Create .env.local File

```bash
# Option 1: Copy from template
copy .env.local.example .env.local

# Option 2: Create manually
# Create file: .env.local
```

### Edit .env.local

Open `.env.local` and update with your values:

```env
# MongoDB Connection (from MongoDB Atlas)
MONGODB_URI=mongodb+srv://techlearn_user:YOUR_PASSWORD@cluster.mongodb.net/techlearn-hub?retryWrites=true&w=majority

# JWT Secret (create your own)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# API URL
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Email Configuration (optional for now)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Admin Email
ADMIN_EMAIL=admin@techlearnhub.com
```

### Save File

- [ ] Save changes
- [ ] Verify file is created: `ls -la .env.local`

---

## ✅ Phase 5: Database Connection Test (5 minutes)

### Start Development Server

```bash
npm run dev
```

Expected output:

```
  ▲ Next.js 16.1.0
  - Local:        http://localhost:3000
  - Environments: .env.local
```

### Open in Browser

- [ ] Open http://localhost:3000
- [ ] Page should load without errors
- [ ] Check browser console for errors (F12 → Console)

### Test MongoDB Connection

The server should be running without MongoDB connection errors.

If you see connection errors:

- [ ] Check MongoDB URI in .env.local
- [ ] Verify password doesn't have special characters (URL encode if needed)
- [ ] Check IP whitelist in MongoDB Atlas
- [ ] Verify database user credentials

### Keep Server Running

- [ ] Leave terminal open (server runs in background)
- [ ] Open new terminal for next steps

---

## ✅ Phase 6: Project Structure Verification (3 minutes)

### Check Generated Folders

```bash
# In new terminal
dir app
```

Should see:

- [ ] `services` folder (with models)
- [ ] `components` folder
- [ ] `layout.tsx`
- [ ] `globals.css`
- [ ] `page.tsx`
- [ ] `jwt.ts`
- [ ] `validation.ts`
- [ ] `types.ts`

### Check Root Files

```bash
dir | find "package.json"
```

Should see:

- [ ] `package.json` ✅
- [ ] `package-lock.json` ✅
- [ ] `.env.local` ✅
- [ ] `mongodb.ts` ✅
- [ ] `tsconfig.json` ✅
- [ ] `next.config.ts` ✅

---

## ✅ Phase 7: Component Testing (5 minutes)

### Test UI Components

Create a simple test file to verify components work.

### Check Types

```bash
npm run build
```

This will:

- [ ] Compile TypeScript
- [ ] Check all types
- [ ] Show any errors
- [ ] Take 30-60 seconds

Expected: `✓ Compiled successfully`

If errors appear:

- [ ] Check `app/components/UI.tsx` syntax
- [ ] Verify imports are correct
- [ ] Check TypeScript configuration

---

## ✅ Phase 8: Documentation Review (10 minutes)

### Read Key Documentation

- [ ] **README_MAIN.md** - Project overview (5 min)
- [ ] **SETUP_GUIDE.md** - Detailed setup (10 min)
- [ ] **API_ROUTES_GUIDE.md** - API endpoints (10 min)
- [ ] **IMPLEMENTATION_GUIDE.md** - What to build (10 min)

### Understand Architecture

- [ ] Review database schema in SETUP_GUIDE
- [ ] Review file structure
- [ ] Understand folder organization
- [ ] Note important files

---

## ✅ Phase 9: Ready for Development (Setup Complete!)

### Verify Everything Works

```bash
# Terminal 1: Dev server running
npm run dev

# Terminal 2: Test API endpoint (use curl or Postman)
curl http://localhost:3000/api/courses
```

Expected response:

- Connection successful (API ready for implementation)

### You're Now Ready To:

- [ ] Implement API routes
- [ ] Build authentication pages
- [ ] Create course listing page
- [ ] Implement search functionality
- [ ] Build student dashboard
- [ ] Create admin panel

---

## 🎯 Next Steps: Implementation Order

### Week 1: API Routes

1. Implement `/api/auth/signup`
2. Implement `/api/auth/login`
3. Test with Postman
4. Implement `/api/courses`
5. Seed sample data

### Week 2: Frontend Auth

1. Create login page (`app/(auth)/login/page.tsx`)
2. Create signup page (`app/(auth)/signup/page.tsx`)
3. Setup authentication context
4. Test sign up and login flows

### Week 3: Frontend Pages

1. Create home page with hero
2. Create courses listing
3. Create lesson detail page (use `LessonPageExample.tsx`)
4. Implement search

### Week 4: Features & Polish

1. Add bookmarks
2. Add progress tracking
3. Create dashboard
4. Optimize performance
5. Deploy to Vercel

---

## 🐛 Troubleshooting

### Issue: MongoDB Connection Error

**Symptom:** Error connecting to MongoDB

**Solution:**

```bash
# 1. Check MONGODB_URI in .env.local
# 2. Verify password (URL encode special characters)
# 3. Check IP whitelist in MongoDB Atlas
# 4. Test connection string in MongoDB Compass
```

### Issue: Port 3000 Already in Use

**Symptom:** "Port 3000 is already in use"

**Solution:**

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Issue: npm install Fails

**Symptom:** Errors during npm install

**Solution:**

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: TypeScript Errors

**Symptom:** Compilation errors

**Solution:**

```bash
# Check types
npx tsc --noEmit

# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

---

## 📊 Success Criteria

Your setup is complete when:

✅ `npm run dev` starts without errors
✅ Browser opens to http://localhost:3000
✅ No MongoDB connection errors in console
✅ `npm run build` compiles successfully
✅ All documentation files are readable
✅ Project structure matches expectations

---

## 📁 Important Files to Know

### Configuration Files

- `.env.local` - Environment variables (SECRET)
- `package.json` - Project dependencies
- `tsconfig.json` - TypeScript configuration
- `next.config.ts` - Next.js configuration
- `tailwind.config.ts` - Tailwind CSS config

### Core Application Files

- `app/layout.tsx` - Root layout
- `app/page.tsx` - Home page
- `app/globals.css` - Global styles
- `mongodb.ts` - Database connection
- `app/jwt.ts` - JWT utilities
- `app/validation.ts` - Validation helpers

### Models (Database)

- `app/services/User.ts` - User model
- `app/services/Course.ts` - Course model
- `app/services/Lesson.ts` - Lesson model
- `app/services/Video.ts` - Video model

### Components & Types

- `app/components/UI.tsx` - Reusable components
- `app/types.ts` - TypeScript types
- `app/CoursesPageExample.tsx` - Example course page
- `app/LessonPageExample.tsx` - Example lesson page

---

## 🔐 Security Reminders

⚠️ **Before Production:**

- [ ] Change `JWT_SECRET` to a strong random value
- [ ] Setup HTTPS
- [ ] Restrict MongoDB IP whitelist (don't use 0.0.0.0)
- [ ] Enable MongoDB authentication
- [ ] Setup environment variables in deployment platform
- [ ] Enable CORS properly for your domain
- [ ] Setup rate limiting on API
- [ ] Add security headers
- [ ] Enable database backups

---

## 📞 Quick Reference

### Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Install dependencies
npm install

# Update a package
npm update package-name
```

### Important URLs

```
Development:    http://localhost:3000
API Base:       http://localhost:3000/api
MongoDB Atlas:  https://www.mongodb.com/cloud/atlas
Next.js Docs:   https://nextjs.org/docs
Mongoose Docs:  https://mongoosejs.com
Tailwind Docs:  https://tailwindcss.com
```

---

## ✨ You're All Set!

You now have:

- ✅ Next.js project initialized
- ✅ MongoDB connected
- ✅ All dependencies installed
- ✅ TypeScript configured
- ✅ Tailwind CSS ready
- ✅ UI components library
- ✅ Database models
- ✅ Authentication utilities
- ✅ Complete documentation
- ✅ Example implementations

**Start building TechLearn Hub! 🚀**

---

## 📚 Documentation Quick Links

1. [README_MAIN.md](./README_MAIN.md) - Project overview
2. [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup
3. [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) - What to build
4. [API_ROUTES_GUIDE.md](./API_ROUTES_GUIDE.md) - API documentation
5. [FINAL_SUMMARY.md](./FINAL_SUMMARY.md) - Project summary

---

**Happy Coding! 💻✨**

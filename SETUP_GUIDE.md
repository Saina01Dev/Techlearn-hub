# TechLearn Hub - Complete Setup & Installation Guide

## Quick Start

### 1. Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- MongoDB Atlas account (free tier available at mongodb.com)
- Git installed

### 2. Environment Setup

Create a `.env.local` file in the project root:

```
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/techlearn-hub?retryWrites=true&w=majority

# JWT Secret Key
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_FROM=noreply@techlearnhub.com

# Next.js Public API URL
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 3. Install Dependencies

```bash
npm install
```

This will install all required packages:

- **Next.js & React**: Frontend framework
- **Mongoose**: MongoDB object modeling
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **JWT & Bcryptjs**: Authentication
- **Axios**: HTTP client
- **Toast Notifications**: User feedback
- **And many more...**

### 4. MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier)
3. Create database user and get connection string
4. Update MONGODB_URI in .env.local
5. Whitelist your IP or use 0.0.0.0 for development

### 5. Project Structure

The project is organized as follows:

```
techlearn-hub/
├── app/                          # Next.js App Router
│   ├── (auth)/                  # Auth pages group
│   │   ├── login/               # Login page
│   │   ├── signup/              # Signup page
│   │   ├── forgot-password/     # Password reset
│   │   └── reset-password/      # Reset token verification
│   │
│   ├── (main)/                  # Main pages group
│   │   ├── page.tsx             # Home page
│   │   ├── courses/             # All courses
│   │   ├── learn/[course]/[lesson]  # Lesson detail
│   │   ├── search/              # Search results
│   │   ├── dashboard/           # Student dashboard
│   │   └── admin/               # Admin dashboard
│   │
│   ├── api/                     # Next.js API Routes
│   │   ├── auth/               # Auth endpoints
│   │   │   ├── signup/route.ts
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   ├── courses/            # Course endpoints
│   │   ├── lessons/            # Lesson endpoints
│   │   ├── search/             # Search endpoint
│   │   └── user/               # User endpoints
│   │
│   ├── services/               # MongoDB Models
│   │   ├── User.ts
│   │   ├── Course.ts
│   │   ├── Lesson.ts
│   │   ├── Video.ts
│   │   ├── Progress.ts
│   │   ├── Bookmark.ts
│   │   ├── Note.ts
│   │   └── Comment.ts
│   │
│   ├── components/             # React Components
│   │   ├── navbar/             # Navigation bar
│   │   ├── hero/               # Hero section
│   │   ├── course/             # Course components
│   │   ├── lesson/             # Lesson components
│   │   ├── video/              # Video player
│   │   ├── auth/               # Auth forms
│   │   ├── dashboard/          # Dashboard components
│   │   ├── common/             # Shared components
│   │   └── ui/                 # UI components (buttons, cards, etc.)
│   │
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Global styles
│   ├── page.tsx                # Home page
│   ├── jwt.ts                  # JWT utilities
│   └── validation.ts           # Validation utilities
│
├── mongodb.ts                  # MongoDB connection
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript config
├── next.config.ts              # Next.js config
├── package.json                # Dependencies
└── .env.local                  # Environment variables
```

### 6. Database Schema

#### Users Collection

```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  avatar: String,
  role: String ("student" | "admin"),
  verified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### Courses Collection

```javascript
{
  _id: ObjectId,
  title: String (unique),
  slug: String (unique),
  description: String,
  thumbnail: String,
  difficulty: String ("beginner" | "intermediate" | "advanced"),
  lessons: [ObjectId],
  videoCount: Number,
  duration: String,
  category: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Lessons Collection

```javascript
{
  _id: ObjectId,
  courseId: ObjectId,
  title: String,
  slug: String,
  content: String (HTML content with examples),
  codeExamples: [String],
  order: Number,
  difficulty: String,
  duration: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Videos Collection

```javascript
{
  _id: ObjectId,
  courseId: ObjectId,
  lessonId: ObjectId (optional),
  title: String,
  youtubeId: String (unique),
  description: String,
  duration: String,
  order: Number,
  thumbnail: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Progress Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  lessonId: ObjectId,
  completed: Boolean,
  watchedVideos: [ObjectId],
  completedDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### Bookmarks Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  lessonId: ObjectId,
  createdAt: Date
}
```

#### Notes Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  lessonId: ObjectId,
  content: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Comments Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  lessonId: ObjectId,
  content: String,
  likes: Number,
  replies: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### 7. API Endpoints

#### Authentication

- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

#### Courses

- `GET /api/courses` - Get all courses
- `GET /api/courses/:slug` - Get course details
- `POST /api/courses` - Create course (Admin only)
- `PUT /api/courses/:id` - Update course (Admin only)
- `DELETE /api/courses/:id` - Delete course (Admin only)

#### Lessons

- `GET /api/lessons?courseId=:courseId` - Get lessons by course
- `GET /api/lessons/:slug` - Get lesson details
- `POST /api/lessons` - Create lesson (Admin only)
- `PUT /api/lessons/:id` - Update lesson (Admin only)

#### Search

- `GET /api/search?q=:query` - Search lessons and courses

#### User

- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/progress` - Get learning progress
- `GET /api/user/bookmarks` - Get bookmarked lessons

### 8. Running the Application

Development mode:

```bash
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

The application will be available at `http://localhost:3000`

### 9. Sample Data Seeding

Create sample courses and lessons using MongoDB Compass or the MongoDB Atlas UI:

```javascript
// Sample Course
{
  title: "JavaScript Basics",
  slug: "javascript-basics",
  description: "Learn JavaScript from scratch",
  difficulty: "beginner",
  category: "JavaScript",
  videoCount: 15,
  duration: "8h"
}

// Sample Lesson
{
  courseId: ObjectId("..."),
  title: "Variables and Data Types",
  slug: "variables-and-data-types",
  content: "<h2>Variables</h2><p>In JavaScript...</p>",
  order: 1,
  difficulty: "beginner"
}
```

### 10. Authentication Flow

1. **Signup**: User provides email, password, name → Creates new user → Returns JWT token
2. **Login**: User provides email, password → Validates credentials → Returns JWT token
3. **Protected Routes**: All requests include `Authorization: Bearer {token}`
4. **Token Verification**: JWT middleware validates token on each request
5. **Auto-logout**: Token expiration after 7 days (configurable)

### 11. Key Features by Phase

#### Phase 1-2: Core Setup ✓

- Database connection
- User models
- Authentication system
- JWT tokens

#### Phase 3-4: Frontend Foundation

- Navbar with theme toggle
- Landing page hero section
- Responsive layout
- Footer

#### Phase 5-6: Search & Discovery

- Course listing page
- Advanced search with filters
- Autocomplete suggestions

#### Phase 7-8: Learning Content

- Theory pages (W3Schools style)
- YouTube video embedding
- Code examples with syntax highlighting
- Bookmark and note-taking

#### Phase 9-10: Dashboards

- Student progress dashboard
- Learning analytics
- Admin content management

### 12. Performance Optimization

- Lazy load images with Next.js Image component
- Code splitting with dynamic imports
- Database indexing on frequently queried fields
- Caching strategies for public content
- API response pagination

### 13. Security Considerations

- Passwords hashed with bcrypt
- JWT token-based authentication
- CORS configuration for API
- Input validation and sanitization
- SQL injection prevention (using Mongoose)
- XSS protection with React/Next.js
- HTTPS in production
- Environment variables for secrets

### 14. Deployment

#### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

#### Environment Variables in Vercel

- Go to Project Settings
- Add all variables from .env.local

#### Docker (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### 15. Troubleshooting

**MongoDB Connection Error**

- Verify connection string
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

**JWT Token Issues**

- Verify JWT_SECRET is set correctly
- Check token expiration time
- Ensure Authorization header format is correct

**Module Not Found**

- Run `npm install` again
- Clear `.next` folder: `rm -rf .next`
- Restart dev server

### 16. Next Steps

1. Create `.env.local` with your MongoDB URI
2. Run `npm install`
3. Run `npm run dev`
4. Visit `http://localhost:3000`
5. Start building components following the structure
6. Seed sample data for testing

---

## Component Building Guide

### Creating a New Component

```typescript
// components/common/Button.tsx
import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-2 rounded-lg font-semibold transition-all ${
        variant === 'primary'
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </motion.button>
  );
}
```

---

## Future Enhancements

- AI Coding Assistant
- Real-time Code Playground
- Daily Coding Challenges
- User Streaks & Gamification
- Certificate Generation
- Video Transcripts & Subtitles
- Discussion Forums
- Peer Review System
- Mobile App (React Native)

---

**Happy Coding! 🚀**

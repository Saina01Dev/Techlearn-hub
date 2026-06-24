# TechLearn Hub - Complete Implementation Guide

## Overview

This guide provides step-by-step instructions for completing all MVP features of TechLearn Hub.

## Current Status

✅ **Completed:**

- Project initialization with Next.js
- TypeScript setup
- Tailwind CSS configuration
- Database models (User, Course, Lesson, Video, Progress, Bookmark, Note, Comment)
- Authentication utilities (JWT, password hashing, validation)
- Environment configuration
- UI Component Library (reusable components with Framer Motion)
- Setup documentation

## Phase-by-Phase Implementation

### Phase 1: Complete Backend API Routes

#### 1.1 Authentication API Routes

Create the following files in the `app/api` directory:

**File: app/api/auth/register/route.ts**

```typescript
// Handle user registration
// Validate email and password
// Hash password with bcrypt
// Create user in database
// Return JWT token
```

**File: app/api/auth/login/route.ts**

```typescript
// Validate email and password
// Compare with stored hash
// Generate JWT token
// Return user info and token
```

**File: app/api/auth/logout/route.ts**

```typescript
// Clear JWT token on client
// Return success message
```

#### 1.2 Course API Routes

**File: app/api/courses/route.ts**

```typescript
// GET: Fetch all courses with pagination
// POST: Create new course (admin only)
```

**File: app/api/courses/[slug]/route.ts**

```typescript
// GET: Fetch course by slug
// PUT: Update course (admin only)
// DELETE: Delete course (admin only)
```

#### 1.3 Search API Route

**File: app/api/search/route.ts**

```typescript
// GET: Search courses and lessons
// Query parameters: q (search query), type (course/lesson/all)
// Return matching results with pagination
```

### Phase 2: Frontend Authentication Pages

#### 2.1 Login Page

Create `app/(auth)/login/page.tsx`:

- Email and password input fields
- Form validation
- Error handling
- Link to signup page
- Link to forgot password
- Loading state during submission

#### 2.2 Signup Page

Create `app/(auth)/signup/page.tsx`:

- Name, email, password input fields
- Password confirmation
- Terms & conditions checkbox
- Form validation
- Link to login page
- Loading state

#### 2.3 Protected Routes Middleware

Create middleware for protecting routes:

- Check for JWT token in cookies/localStorage
- Validate token
- Redirect to login if invalid
- Attach user info to request

### Phase 3: Homepage & Navigation

#### 3.1 Navbar Component

Create `app/components/navbar/Navbar.tsx`:

- Logo linking to home
- Search bar with autocomplete
- Categories dropdown
- Login/Register buttons (unauthenticated)
- Profile dropdown (authenticated)
- Theme toggle
- Mobile hamburger menu

#### 3.2 Footer Component

Create `app/components/Footer.tsx`:

- About section
- Quick links
- Social media links
- Newsletter signup
- Copyright

#### 3.3 Hero Section

Create `app/components/hero/HeroSection.tsx`:

- Eye-catching headline
- Animated background
- Call-to-action buttons
- Featured statistics

### Phase 4: Course Listing & Discovery

#### 4.1 Courses Page

Create `app/(main)/courses/page.tsx`:

- Display all courses in grid layout
- Course cards with:
  - Thumbnail image
  - Title and description
  - Difficulty badge
  - Duration
  - Enrolled count
- Filter by difficulty
- Sort by popularity/newest
- Search functionality

#### 4.2 Search Results Page

Create `app/(main)/search/page.tsx`:

- Display search results
- Filter results by type (course/lesson)
- Filter by difficulty level
- Sort options
- Pagination

### Phase 5: Lesson Learning Pages

#### 5.1 Lesson Detail Page

Create `app/(main)/learn/[course]/[lesson]/page.tsx`:

- Left sidebar: Lesson navigation with progress
- Main content: Theory content from database
- Right sidebar: Related videos & resources
- Code examples with syntax highlighting
- Bookmark lesson button
- Notes section
- Comments section
- Next/Previous lesson buttons
- Mark as completed button

#### 5.2 Syntax Highlighting Setup

Install and setup Prism.js for code highlighting:

```javascript
// In code blocks: <pre><code className="language-javascript">...</code></pre>
// Initialize Prism on component mount
```

### Phase 6: Dashboard & Progress Tracking

#### 6.1 Student Dashboard

Create `app/(main)/dashboard/page.tsx`:

- Learning statistics (courses taken, lessons completed, total hours)
- Recently viewed content
- Bookmarked lessons widget
- Saved videos
- Streak information (future feature)
- Progress charts

#### 6.2 Profile Settings

Create `app/(main)/dashboard/profile/page.tsx`:

- Display user information
- Edit profile
- Change password
- Notification preferences
- Account deletion option

### Phase 7: Admin Dashboard

#### 7.1 Content Management

Create `app/(main)/admin/page.tsx`:

- Overview with statistics
- User management
- Course management (CRUD)
- Lesson management
- Content moderation

#### 7.2 Add/Edit Course

Create `app/(main)/admin/courses/new/page.tsx`:

- Form to create new course
- Title, description, category
- Difficulty level
- Thumbnail upload
- Publish course

## Sample Data Seeding

Add sample courses and lessons to MongoDB:

```javascript
// Sample Courses
[
  {
    title: "HTML Basics",
    slug: "html-basics",
    description: "Learn HTML from scratch",
    difficulty: "beginner",
    category: "HTML",
    duration: "6h",
    videoCount: 12,
  },
  {
    title: "CSS Mastery",
    slug: "css-mastery",
    description: "Master modern CSS techniques",
    difficulty: "intermediate",
    category: "CSS",
    duration: "8h",
    videoCount: 15,
  },
  {
    title: "JavaScript Fundamentals",
    slug: "javascript-fundamentals",
    description: "Complete JavaScript guide",
    difficulty: "beginner",
    category: "JavaScript",
    duration: "10h",
    videoCount: 20,
  },
][
  // Sample Lessons
  {
    courseId: "...", // HTML course ID
    title: "Introduction to HTML",
    slug: "introduction-to-html",
    content: "<h2>What is HTML?</h2><p>HTML stands for...</p>",
    order: 1,
    difficulty: "beginner",
  }
];
```

## Key Features to Implement

### Authentication Features

- ✅ JWT token generation and verification
- ✅ Password hashing with bcrypt
- ✅ User signup and login
- ⏳ Email verification (Optional)
- ⏳ Forgot password (Optional)
- ⏳ Google OAuth (Optional)

### Learning Features

- ✅ Course and lesson models
- ⏳ Video integration with YouTube
- ⏳ Theory content pages
- ⏳ Code examples with syntax highlighting
- ⏳ Practice questions
- ⏳ Comments and discussions

### User Features

- ✅ User profile
- ⏳ Progress tracking
- ⏳ Bookmarks
- ⏳ Notes
- ⏳ Search history

### Admin Features

- ⏳ Content management dashboard
- ⏳ Course CRUD operations
- ⏳ User analytics
- ⏳ Moderation tools

## Styling Guidelines

### Color Scheme

- Primary: Blue gradient (#2563EB to #7C3AED)
- Secondary: Purple (#A855F7)
- Accent: Cyan (#06B6D4)
- Background: White (#FFFFFF)
- Dark Mode: Gray (#1F2937)

### Tailwind Classes to Use

- `bg-gradient-to-r` for gradient backgrounds
- `shadow-lg` for depth
- `rounded-lg` for rounded corners
- `transition-all` for smooth animations
- `dark:` prefix for dark mode

### Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1536px
- Large: > 1536px

## Animation Examples

```typescript
// Fade in animation
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Slide in animation
<motion.div
  initial={{ x: -100, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Scale animation on hover
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Content
</motion.div>
```

## API Response Format

All API responses should follow this format:

```typescript
// Success Response
{
  success: true,
  message: "Operation successful",
  data: { /* actual data */ }
}

// Error Response
{
  success: false,
  error: "Error message",
  code: "ERROR_CODE"
}
```

## Testing the Application

### Manual Testing

1. Test signup with new email
2. Test login with correct/incorrect credentials
3. Test course listing and filtering
4. Test search functionality
5. Test lesson viewing
6. Test progress tracking
7. Test bookmark functionality

### API Testing (using curl or Postman)

```bash
# Signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","name":"John Doe"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get Courses
curl -X GET http://localhost:3000/api/courses

# Search
curl -X GET "http://localhost:3000/api/search?q=javascript"
```

## Common Issues & Solutions

### MongoDB Connection Error

**Issue**: "Cannot connect to MongoDB"
**Solution**:

- Verify MONGODB_URI in .env.local
- Check MongoDB Atlas IP whitelist
- Ensure database user credentials are correct

### JWT Token Invalid

**Issue**: "Invalid token" error
**Solution**:

- Verify JWT_SECRET is set correctly
- Check token format in Authorization header
- Ensure token hasn't expired

### Build Errors

**Issue**: TypeScript compilation errors
**Solution**:

- Run `npm install` to ensure all dependencies are installed
- Check for missing type definitions
- Clear `.next` folder and rebuild

## Performance Optimization Tips

1. **Database Queries**
   - Use indexes on frequently queried fields
   - Use projection to fetch only needed fields
   - Implement pagination for large datasets

2. **Frontend Optimization**
   - Use Next.js Image component for images
   - Implement lazy loading for lessons and videos
   - Code split large components

3. **Caching**
   - Cache course data on the client
   - Use React Query for data fetching
   - Implement browser caching headers

## Deployment Checklist

- [ ] Set production environment variables
- [ ] Setup MongoDB Atlas cluster
- [ ] Configure CORS for production domain
- [ ] Enable HTTPS
- [ ] Setup email service for notifications
- [ ] Configure Google OAuth (optional)
- [ ] Setup monitoring and logging
- [ ] Perform security audit
- [ ] Test all features in production
- [ ] Setup backups

## File Structure Summary

```
app/
├── (auth)/
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── forgot-password/page.tsx
│   └── reset-password/page.tsx
├── (main)/
│   ├── page.tsx (home)
│   ├── courses/page.tsx
│   ├── learn/[course]/[lesson]/page.tsx
│   ├── search/page.tsx
│   ├── dashboard/page.tsx
│   └── admin/page.tsx
├── api/
│   ├── auth/
│   │   ├── signup/route.ts
│   │   ├── login/route.ts
│   │   └── logout/route.ts
│   ├── courses/route.ts
│   ├── courses/[slug]/route.ts
│   ├── lessons/route.ts
│   ├── search/route.ts
│   └── user/route.ts
├── components/
│   ├── navbar/
│   ├── hero/
│   ├── course/
│   ├── lesson/
│   ├── dashboard/
│   ├── admin/
│   ├── UI.tsx (reusable components)
│   └── Footer.tsx
├── services/
│   ├── User.ts
│   ├── Course.ts
│   ├── Lesson.ts
│   ├── Video.ts
│   ├── Progress.ts
│   ├── Bookmark.ts
│   ├── Note.ts
│   └── Comment.ts
├── jwt.ts
├── validation.ts
├── layout.tsx
└── globals.css
```

---

This guide provides the roadmap for complete implementation. Follow each phase sequentially for best results.

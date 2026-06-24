# 🚀 API Routes Implementation Guide

## How to Implement the API Routes

This guide shows you exactly how to create the API route files in your Next.js app.

---

## 📋 File Structure to Create

Create these directories and files in your `app/api/` folder:

```
app/
└── api/
    ├── auth/
    │   ├── signup/
    │   │   └── route.ts
    │   ├── login/
    │   │   └── route.ts
    │   └── logout/
    │       └── route.ts
    │
    ├── courses/
    │   ├── route.ts              (GET all, POST create)
    │   └── [slug]/
    │       └── route.ts          (GET, PUT, DELETE)
    │
    ├── lessons/
    │   ├── route.ts              (GET by course, POST)
    │   └── [slug]/
    │       └── route.ts          (GET lesson details)
    │
    ├── videos/
    │   └── route.ts              (GET, POST)
    │
    ├── search/
    │   └── route.ts              (GET search results)
    │
    ├── progress/
    │   └── route.ts              (POST mark complete)
    │
    ├── comments/
    │   └── [lessonId]/
    │       └── route.ts          (GET, POST)
    │
    └── user/
        ├── profile/
        │   └── route.ts          (GET, PUT)
        ├── progress/
        │   └── route.ts          (GET)
        └── bookmarks/
            ├── route.ts          (GET, POST)
            └── [lessonId]/
                └── route.ts      (DELETE)
```

---

## 🔑 Implementation Steps

### Step 1: Authentication Routes

#### File: `app/api/auth/signup/route.ts`

Copy from `ALL_API_ROUTES_TEMPLATES.ts` → `signupRoute`

```typescript
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/mongodb";
import User from "@/app/services/User";
import {
  hashPassword,
  isValidEmail,
  isValidPassword,
  isValidName,
} from "@/app/validation";
import { generateToken } from "@/app/jwt";

export async function POST(request: NextRequest) {
  // See full implementation in ALL_API_ROUTES_TEMPLATES.ts
}
```

#### File: `app/api/auth/login/route.ts`

See `API_LOGIN_ROUTE.ts` in project root, or copy from `ALL_API_ROUTES_TEMPLATES.ts`

#### File: `app/api/auth/logout/route.ts`

Simple endpoint that returns success:

```typescript
export async function POST(request: NextRequest) {
  return NextResponse.json({
    success: true,
    message: "Logout successful",
  });
}
```

---

### Step 2: Course Routes

#### File: `app/api/courses/route.ts`

Handles:

- `GET /api/courses` - Get all courses with pagination
- `POST /api/courses` - Create new course (admin)

Features:

- Pagination (page, limit)
- Filtering by difficulty
- Sorting (newest/alphabetical)

#### File: `app/api/courses/[slug]/route.ts`

Handles:

- `GET /api/courses/[slug]` - Get single course
- `PUT /api/courses/[slug]` - Update course (admin)
- `DELETE /api/courses/[slug]` - Delete course (admin)

---

### Step 3: Lesson Routes

#### File: `app/api/lessons/route.ts`

Handles:

- `GET /api/lessons?courseId=xxx` - Get lessons by course
- `POST /api/lessons` - Create lesson (admin)

#### File: `app/api/lessons/[slug]/route.ts`

Handles:

- `GET /api/lessons/[slug]` - Get lesson details with videos

---

### Step 4: Search Route

#### File: `app/api/search/route.ts`

Handles:

- `GET /api/search?q=query` - Search courses and lessons

Query parameters:

- `q` - Search query
- `type` - 'all', 'course', or 'lesson'
- `page` - Page number
- `limit` - Results per page

---

### Step 5: User Routes

#### File: `app/api/user/profile/route.ts`

Handles:

- `GET /api/user/profile` - Get user profile (auth required)
- `PUT /api/user/profile` - Update profile (auth required)

Requires `Authorization: Bearer {token}` header

#### File: `app/api/user/progress/route.ts`

Handles:

- `GET /api/user/progress` - Get learning progress

Returns:

- Total lessons
- Completed lessons
- Progress percentage
- Per-course progress

#### File: `app/api/user/bookmarks/route.ts`

Handles:

- `GET /api/user/bookmarks` - Get bookmarked lessons
- `POST /api/user/bookmarks` - Add bookmark

#### File: `app/api/user/bookmarks/[lessonId]/route.ts`

Handles:

- `DELETE /api/user/bookmarks/[lessonId]` - Remove bookmark

---

### Step 6: Progress Route

#### File: `app/api/progress/route.ts`

Handles:

- `POST /api/progress` - Mark lesson as completed

Body:

```json
{ "lessonId": "..." }
```

---

### Step 7: Comments Route

#### File: `app/api/comments/[lessonId]/route.ts`

Handles:

- `GET /api/comments/[lessonId]` - Get lesson comments
- `POST /api/comments/[lessonId]` - Post comment (auth required)

---

### Step 8: Videos Route

#### File: `app/api/videos/route.ts`

Handles:

- `GET /api/videos?courseId=xxx` - Get videos
- `POST /api/videos` - Create video (admin)

---

## 🔐 Authentication Middleware Pattern

All protected routes use this pattern:

```typescript
import { verifyToken, extractToken } from "@/app/jwt";

export async function GET(request: NextRequest) {
  // Extract token from Authorization header
  const token = extractToken(request.headers.get("authorization"));

  if (!token) {
    return NextResponse.json(
      { success: false, error: "Unauthorized", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  // Verify token
  const payload = verifyToken(token);

  if (!payload) {
    return NextResponse.json(
      { success: false, error: "Invalid token", code: "UNAUTHORIZED" },
      { status: 401 },
    );
  }

  // payload.userId is now available
  // Continue with request...
}
```

---

## 📝 Standard Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    /* actual data */
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

### Error Codes

- `UNAUTHORIZED` - Missing/invalid token
- `FORBIDDEN` - No permission
- `NOT_FOUND` - Resource not found
- `VALIDATION_ERROR` - Invalid input
- `DUPLICATE_ENTRY` - Email/slug exists
- `SERVER_ERROR` - Server error

---

## 🧪 Testing the APIs

### Using curl

```bash
# Signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "John Doe"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get all courses
curl http://localhost:3000/api/courses

# Get single course
curl http://localhost:3000/api/courses/javascript-basics

# Search
curl "http://localhost:3000/api/search?q=react"

# Protected route (with token)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/user/profile
```

### Using Postman

1. Create a new collection
2. Add requests for each endpoint
3. In "Pre-request Script" tab of protected endpoints:
   ```javascript
   // Save token after login
   pm.environment.set("token", pm.response.json().token);
   ```
4. In "Headers" tab, add:
   ```
   Authorization: Bearer {{token}}
   ```

---

## ⚙️ Creating All Routes At Once

### Option 1: Manual Creation (Recommended for learning)

Create each file individually using the templates

### Option 2: Batch Creation Script

Create a script `create-routes.js`:

```javascript
const fs = require("fs");
const path = require("path");

const routes = [
  "app/api/auth/signup",
  "app/api/auth/login",
  "app/api/auth/logout",
  // ... add all directories
];

routes.forEach((route) => {
  const dir = path.join(__dirname, route);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Create route.ts file
  const content = `import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({ success: true });
}

export async function POST(request: NextRequest) {
  return NextResponse.json({ success: true });
}
`;

  fs.writeFileSync(path.join(dir, "route.ts"), content);
});
```

Run: `node create-routes.js`

---

## 🔄 Middleware Pattern (Optional)

Create `app/middleware.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { verifyToken, extractToken } from "@/app/jwt";

export function middleware(request: NextRequest) {
  // Only for protected routes
  if (
    request.nextUrl.pathname.startsWith("/api/user") ||
    request.nextUrl.pathname.startsWith("/api/progress") ||
    request.nextUrl.pathname.startsWith("/api/bookmarks")
  ) {
    const token = extractToken(request.headers.get("authorization"));

    if (!token || !verifyToken(token)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized", code: "UNAUTHORIZED" },
        { status: 401 },
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
```

---

## 📊 API Endpoints Summary

| Method | Endpoint                | Auth | Purpose                |
| ------ | ----------------------- | ---- | ---------------------- |
| POST   | /api/auth/signup        | ❌   | User registration      |
| POST   | /api/auth/login         | ❌   | User login             |
| POST   | /api/auth/logout        | ✅   | User logout            |
| GET    | /api/courses            | ❌   | Get all courses        |
| POST   | /api/courses            | ✅   | Create course (admin)  |
| GET    | /api/courses/:slug      | ❌   | Get course details     |
| PUT    | /api/courses/:slug      | ✅   | Update course (admin)  |
| DELETE | /api/courses/:slug      | ✅   | Delete course (admin)  |
| GET    | /api/lessons            | ❌   | Get lessons by course  |
| POST   | /api/lessons            | ✅   | Create lesson (admin)  |
| GET    | /api/lessons/:slug      | ❌   | Get lesson details     |
| GET    | /api/videos             | ❌   | Get videos             |
| POST   | /api/videos             | ✅   | Create video (admin)   |
| GET    | /api/search             | ❌   | Search courses/lessons |
| GET    | /api/user/profile       | ✅   | Get user profile       |
| PUT    | /api/user/profile       | ✅   | Update profile         |
| GET    | /api/user/progress      | ✅   | Get progress           |
| GET    | /api/user/bookmarks     | ✅   | Get bookmarks          |
| POST   | /api/user/bookmarks     | ✅   | Add bookmark           |
| DELETE | /api/user/bookmarks/:id | ✅   | Remove bookmark        |
| POST   | /api/progress           | ✅   | Mark complete          |
| GET    | /api/comments/:lessonId | ❌   | Get comments           |
| POST   | /api/comments/:lessonId | ✅   | Post comment           |

---

## 🚀 Implementation Timeline

- **Day 1:** Auth routes (signup, login, logout)
- **Day 2:** Course routes (GET all, GET one, create)
- **Day 3:** Lesson & Video routes
- **Day 4:** Search route
- **Day 5:** User routes (profile, progress)
- **Day 6:** Bookmarks & Progress routes
- **Day 7:** Comments route
- **Day 8+:** Testing & debugging

---

## ✅ Verification Checklist

After implementing each route, verify:

- [ ] Route file created with correct path
- [ ] Imports are correct
- [ ] Database connection working
- [ ] Authentication working (for protected routes)
- [ ] Validation working
- [ ] Response format correct
- [ ] Error handling working
- [ ] Testing with curl/Postman

---

## 📚 Reference Files

- **ALL_API_ROUTES_TEMPLATES.ts** - Complete route implementations
- **API_ROUTES_GUIDE.md** - API documentation
- **app/jwt.ts** - JWT utilities
- **app/validation.ts** - Validation helpers
- **app/types.ts** - TypeScript types

---

**Start implementing! You've got this! 🚀**

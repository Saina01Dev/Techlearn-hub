# Complete API Routes Template Guide

## Authentication API Routes

### POST /api/auth/signup

Register a new user account

```typescript
// Request
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}

// Response (Success)
{
  "success": true,
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "60f7b3b3b3b3b3b3b3b3b3b",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "student"
  }
}

// Response (Error)
{
  "success": false,
  "error": "User already exists with this email"
}
```

### POST /api/auth/login

Authenticate user and get JWT token

```typescript
// Request
{
  "email": "user@example.com",
  "password": "password123"
}

// Response (Success)
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "60f7b3b3b3b3b3b3b3b3b3b",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "student"
  }
}
```

### POST /api/auth/logout

Logout user (optional - mainly client-side token removal)

```typescript
// Response
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Course API Routes

### GET /api/courses

Get all courses with pagination

```typescript
// Query Parameters
?page=1&limit=10&difficulty=beginner&sort=newest

// Response
{
  "success": true,
  "data": {
    "courses": [
      {
        "_id": "60f7b3b3b3b3b3b3b3b3b3b",
        "title": "HTML Basics",
        "slug": "html-basics",
        "description": "Learn HTML from scratch",
        "difficulty": "beginner",
        "duration": "6h",
        "videoCount": 12,
        "lessons": ["60f7b3b3...", "60f7b3b4..."],
        "createdAt": "2023-01-15T10:00:00Z"
      }
    ],
    "total": 25,
    "page": 1,
    "pages": 3
  }
}
```

### GET /api/courses/:slug

Get single course by slug

```typescript
// Response
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b",
    "title": "HTML Basics",
    "slug": "html-basics",
    "description": "Learn HTML from scratch",
    "difficulty": "beginner",
    "lessons": [
      {
        "_id": "60f7b3b4...",
        "title": "Introduction",
        "slug": "introduction",
        "order": 1
      }
    ],
    "videoCount": 12,
    "duration": "6h"
  }
}
```

### POST /api/courses

Create new course (Admin only)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "title": "Advanced JavaScript",
  "slug": "advanced-javascript",
  "description": "Master advanced JS concepts",
  "difficulty": "advanced",
  "category": "JavaScript",
  "duration": "12h"
}

// Response
{
  "success": true,
  "message": "Course created successfully",
  "data": { /* course object */ }
}
```

### PUT /api/courses/:id

Update course (Admin only)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "title": "Advanced JavaScript 2024",
  "duration": "15h"
}

// Response
{
  "success": true,
  "message": "Course updated successfully"
}
```

### DELETE /api/courses/:id

Delete course (Admin only)

```typescript
// Headers
Authorization: Bearer {token}

// Response
{
  "success": true,
  "message": "Course deleted successfully"
}
```

---

## Lesson API Routes

### GET /api/lessons

Get lessons by course

```typescript
// Query
?courseId=60f7b3b3b3b3b3b3b3b3b3b&page=1&limit=10

// Response
{
  "success": true,
  "data": {
    "lessons": [
      {
        "_id": "60f7b3b4...",
        "title": "Variables and Data Types",
        "slug": "variables-and-data-types",
        "difficulty": "beginner",
        "order": 1,
        "duration": "15 min"
      }
    ],
    "total": 20
  }
}
```

### GET /api/lessons/:slug

Get lesson details

```typescript
// Response
{
  "success": true,
  "data": {
    "_id": "60f7b3b4...",
    "title": "Variables and Data Types",
    "slug": "variables-and-data-types",
    "content": "<h2>What are variables?</h2>...",
    "codeExamples": ["let x = 5;", "const name = 'John';"],
    "difficulty": "beginner",
    "duration": "15 min",
    "order": 1,
    "courseId": "60f7b3b3..."
  }
}
```

### POST /api/lessons

Create new lesson (Admin only)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "courseId": "60f7b3b3...",
  "title": "Functions",
  "slug": "functions",
  "content": "<h2>What are functions?</h2>...",
  "order": 3,
  "difficulty": "intermediate"
}

// Response
{
  "success": true,
  "message": "Lesson created successfully"
}
```

---

## Video API Routes

### GET /api/videos

Get videos

```typescript
// Query
?courseId=60f7b3b3...&lessonId=60f7b3b4...

// Response
{
  "success": true,
  "data": [
    {
      "_id": "60f7b3b5...",
      "title": "Introduction to React",
      "youtubeId": "dQw4w9WgXcQ",
      "duration": "12:45",
      "order": 1,
      "thumbnail": "https://..."
    }
  ]
}
```

### POST /api/videos

Create new video (Admin only)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "courseId": "60f7b3b3...",
  "title": "React Hooks Tutorial",
  "youtubeId": "dQw4w9WgXcQ",
  "description": "Learn React hooks...",
  "order": 1
}
```

---

## Search API Routes

### GET /api/search

Search courses and lessons

```typescript
// Query
?q=javascript&type=all&difficulty=beginner&page=1

// Response
{
  "success": true,
  "data": {
    "courses": [
      {
        "_id": "60f7b3b3...",
        "title": "JavaScript Fundamentals",
        "slug": "javascript-fundamentals",
        "type": "course"
      }
    ],
    "lessons": [
      {
        "_id": "60f7b3b4...",
        "title": "JavaScript Basics",
        "slug": "javascript-basics",
        "type": "lesson"
      }
    ],
    "total": 15
  }
}
```

---

## User API Routes

### GET /api/user/profile

Get user profile (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Response
{
  "success": true,
  "data": {
    "_id": "60f7b3b3...",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "student",
    "avatar": "https://...",
    "createdAt": "2023-01-15T10:00:00Z"
  }
}
```

### PUT /api/user/profile

Update user profile (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "name": "Jane Doe",
  "avatar": "base64-image-data"
}

// Response
{
  "success": true,
  "message": "Profile updated successfully",
  "data": { /* updated user */ }
}
```

### GET /api/user/progress

Get learning progress (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Response
{
  "success": true,
  "data": {
    "totalLessons": 150,
    "completedLessons": 45,
    "progressPercentage": 30,
    "courses": [
      {
        "courseId": "60f7b3b3...",
        "title": "JavaScript Fundamentals",
        "completedLessons": 20,
        "totalLessons": 30,
        "progress": 67
      }
    ]
  }
}
```

### GET /api/user/bookmarks

Get bookmarked lessons (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Response
{
  "success": true,
  "data": [
    {
      "_id": "60f7b3b4...",
      "title": "Variables and Data Types",
      "slug": "variables-and-data-types",
      "courseName": "JavaScript Fundamentals",
      "createdAt": "2023-01-20T14:30:00Z"
    }
  ]
}
```

### POST /api/user/bookmarks

Add lesson to bookmarks (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "lessonId": "60f7b3b4..."
}

// Response
{
  "success": true,
  "message": "Lesson bookmarked successfully"
}
```

### DELETE /api/user/bookmarks/:lessonId

Remove lesson from bookmarks (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Response
{
  "success": true,
  "message": "Bookmark removed successfully"
}
```

---

## Progress Tracking API Routes

### POST /api/progress

Mark lesson as completed (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "lessonId": "60f7b3b4..."
}

// Response
{
  "success": true,
  "message": "Lesson marked as completed",
  "data": {
    "_id": "60f7b3b5...",
    "completed": true,
    "completedDate": "2023-01-25T10:00:00Z"
  }
}
```

---

## Comment API Routes

### GET /api/comments/:lessonId

Get lesson comments

```typescript
// Response
{
  "success": true,
  "data": [
    {
      "_id": "60f7b3b6...",
      "userId": "60f7b3b3...",
      "userName": "John Doe",
      "content": "Great explanation!",
      "likes": 5,
      "createdAt": "2023-01-25T10:00:00Z"
    }
  ]
}
```

### POST /api/comments/:lessonId

Add comment (Authenticated)

```typescript
// Headers
Authorization: Bearer {token}

// Request
{
  "content": "Great explanation!"
}

// Response
{
  "success": true,
  "message": "Comment posted successfully",
  "data": { /* comment object */ }
}
```

---

## Error Handling

All errors follow this format:

```typescript
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

Common Error Codes:

- `UNAUTHORIZED`: Missing or invalid authentication token
- `FORBIDDEN`: User doesn't have permission
- `NOT_FOUND`: Resource not found
- `VALIDATION_ERROR`: Invalid request data
- `DUPLICATE_ENTRY`: Email/slug already exists
- `SERVER_ERROR`: Internal server error

---

## Authentication Headers

Include JWT token in all protected routes:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Rate Limiting (Recommended)

Implement rate limiting in production:

- 100 requests per minute for unauthenticated endpoints
- 300 requests per minute for authenticated endpoints
- 50 requests per minute for upload endpoints

---

This template covers all major API endpoints. Implement them sequentially for best results.

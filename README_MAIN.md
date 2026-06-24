# TechLearn Hub - Modern Programming Learning Platform

![TechLearn Hub](https://img.shields.io/badge/Status-In%20Development-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Node](https://img.shields.io/badge/Node.js-18+-green)
![Next.js](https://img.shields.io/badge/Next.js-14+-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)

## 🎯 Project Overview

**TechLearn Hub** is a full-stack, modern programming learning platform inspired by W3Schools, YouTube learning experience, and contemporary e-learning platforms. It provides a comprehensive learning environment for students to discover, learn, and master programming concepts from HTML to Machine Learning.

### Key Features

✨ **Complete Learning Experience**

- Theory content similar to W3Schools
- Integrated YouTube video tutorials
- Interactive code examples
- Syntax-highlighted code blocks
- Practice questions and challenges

🔐 **Robust Authentication**

- User registration and login
- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control (Student/Admin)
- Profile management

📚 **Rich Content Management**

- Multiple programming languages and frameworks
- Organized lesson structure
- Video integration with YouTube
- Code examples and snippets
- Bookmarks and notes functionality

📊 **Student Dashboard**

- Learning progress tracking
- Course completion status
- Time spent learning
- Bookmarked lessons
- Quiz performance

⚙️ **Admin Panel**

- Content creation and management
- Course and lesson CRUD operations
- User management
- Analytics and statistics
- Content moderation

🎨 **Premium UI/UX**

- Dark/Light mode toggle
- Responsive design (mobile to desktop)
- Smooth animations with Framer Motion
- Modern glassmorphism effects
- Professional color scheme (Blue-Purple gradient)

---

## 🏗️ Architecture

### Technology Stack

**Frontend**

```
Next.js 14+ with App Router
React 19+
TypeScript
Tailwind CSS 4+
Framer Motion (animations)
Shadcn UI + Lucide Icons
Axios (HTTP client)
React Hot Toast (notifications)
```

**Backend**

```
Node.js (runtime)
Next.js API Routes
Express.js-like routing
TypeScript
MongoDB (Mongoose ODM)
```

**Database**

```
MongoDB Atlas (Cloud)
9 Collections (Users, Courses, Lessons, Videos, etc.)
Indexed queries for performance
```

**Authentication**

```
JWT (JSON Web Tokens)
bcryptjs (password hashing)
Role-based access control
```

---

## 📁 Project Structure

```
techlearn-hub/
├── app/
│   ├── (auth)/                          # Auth routes
│   │   ├── login/
│   │   ├── signup/
│   │   ├── forgot-password/
│   │   └── reset-password/
│   │
│   ├── (main)/                          # Main routes
│   │   ├── page.tsx                    # Home page
│   │   ├── courses/                    # All courses
│   │   ├── learn/[course]/[lesson]/   # Lesson detail
│   │   ├── search/                     # Search results
│   │   ├── dashboard/                  # Student dashboard
│   │   └── admin/                      # Admin panel
│   │
│   ├── api/                            # API routes
│   │   ├── auth/
│   │   │   ├── signup/route.ts
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   ├── courses/route.ts
│   │   ├── lessons/route.ts
│   │   ├── videos/route.ts
│   │   ├── search/route.ts
│   │   ├── progress/route.ts
│   │   ├── bookmarks/route.ts
│   │   └── user/route.ts
│   │
│   ├── services/                       # Database models
│   │   ├── User.ts
│   │   ├── Course.ts
│   │   ├── Lesson.ts
│   │   ├── Video.ts
│   │   ├── Progress.ts
│   │   ├── Bookmark.ts
│   │   ├── Note.ts
│   │   └── Comment.ts
│   │
│   ├── components/                     # React components
│   │   ├── navbar/
│   │   ├── hero/
│   │   ├── course/
│   │   ├── lesson/
│   │   ├── video/
│   │   ├── dashboard/
│   │   ├── admin/
│   │   ├── common/
│   │   ├── UI.tsx (reusable components)
│   │   └── Footer.tsx
│   │
│   ├── layout.tsx                      # Root layout
│   ├── page.tsx                        # Home page
│   ├── globals.css                     # Global styles
│   ├── jwt.ts                          # JWT utilities
│   └── validation.ts                   # Validation helpers
│
├── mongodb.ts                          # MongoDB connection
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── .env.local.example
├── SETUP_GUIDE.md                      # Setup instructions
├── IMPLEMENTATION_GUIDE.md             # Implementation roadmap
└── API_ROUTES_GUIDE.md                 # API documentation
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB Atlas account (free tier)
- Git

### Installation

1. **Clone and navigate**

```bash
cd techlearn-hub
```

2. **Install dependencies**

```bash
npm install
```

3. **Setup environment variables**
   Create `.env.local` file:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/techlearn-hub
JWT_SECRET=your-super-secret-key-change-in-production
NEXT_PUBLIC_API_URL=http://localhost:3000/api
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

4. **Run development server**

```bash
npm run dev
```

5. **Open in browser**
   Visit `http://localhost:3000`

---

## 📚 Database Schema

### Collections Overview

**Users**

```javascript
{
  (_id,
    email,
    password(hashed),
    name,
    avatar,
    role("student" | "admin"),
    verified,
    createdAt,
    updatedAt);
}
```

**Courses**

```javascript
{
  (_id,
    title,
    slug(unique),
    description,
    thumbnail,
    difficulty,
    lessons,
    videoCount,
    duration,
    category,
    createdAt,
    updatedAt);
}
```

**Lessons**

```javascript
{
  (_id,
    courseId,
    title,
    slug,
    content(HTML),
    codeExamples,
    order,
    difficulty,
    duration,
    createdAt,
    updatedAt);
}
```

**Videos**

```javascript
{
  (_id,
    courseId,
    lessonId,
    title,
    youtubeId(unique),
    description,
    duration,
    order,
    thumbnail,
    createdAt,
    updatedAt);
}
```

**Progress**

```javascript
{
  (_id,
    userId,
    lessonId,
    completed,
    watchedVideos,
    completedDate,
    createdAt,
    updatedAt);
}
```

**Bookmarks, Notes, Comments**
(See SETUP_GUIDE.md for complete schemas)

---

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/signup              # Register new user
POST   /api/auth/login               # User login
POST   /api/auth/logout              # User logout
```

### Courses & Lessons

```
GET    /api/courses                  # Get all courses
GET    /api/courses/:slug            # Get course details
POST   /api/courses                  # Create course (admin)
PUT    /api/courses/:id              # Update course (admin)
DELETE /api/courses/:id              # Delete course (admin)

GET    /api/lessons                  # Get lessons by course
GET    /api/lessons/:slug            # Get lesson details
POST   /api/lessons                  # Create lesson (admin)
```

### Search & Discovery

```
GET    /api/search                   # Search courses/lessons
GET    /api/videos                   # Get videos
```

### User Features

```
GET    /api/user/profile             # Get user profile
PUT    /api/user/profile             # Update profile
GET    /api/user/progress            # Get learning progress
GET    /api/user/bookmarks           # Get bookmarked lessons
POST   /api/bookmarks                # Add bookmark
DELETE /api/bookmarks/:lessonId      # Remove bookmark
```

See `API_ROUTES_GUIDE.md` for complete API documentation.

---

## 🎨 UI Components

Reusable component library in `app/components/UI.tsx`:

```typescript
// Buttons
<Button variant="primary" disabled={false}>Click me</Button>

// Cards
<Card>Content here</Card>

// Input fields
<Input type="email" placeholder="Enter email" />

// Badges
<Badge variant="success">Beginner</Badge>

// Alerts
<Alert type="error" message="Error occurred" />

// Loading
<LoadingSpinner />

// Modals
<Modal isOpen={true} onClose={close} title="Title">
  Content
</Modal>

// Tabs
<Tabs tabs={[...]} defaultTab={0} />
```

---

## 🔐 Authentication Flow

```
User → Registration/Login
  ↓
Backend validates credentials
  ↓
JWT token generated (expires in 7 days)
  ↓
Token stored in localStorage
  ↓
Authenticated requests include:
  Authorization: Bearer {token}
  ↓
JWT middleware verifies token
  ↓
User info attached to request
  ↓
Response with user data
```

---

## 🌙 Theme & Styling

### Color Palette

- **Primary**: Blue `#2563EB` → Purple `#7C3AED` (gradient)
- **Secondary**: Purple `#A855F7`
- **Accent**: Cyan `#06B6D4`
- **Light BG**: White `#FFFFFF`
- **Dark BG**: Gray `#1F2937`

### Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: 1024px - 1536px
- Large: > 1536px

### Animation Library

Framer Motion for:

- Page transitions
- Component hover effects
- Loading states
- Scroll animations

---

## 📖 Sample Data

Sample courses and lessons available in MongoDB:

**Courses**

- HTML Basics
- CSS Mastery
- JavaScript Fundamentals
- React.js Advanced
- Python for Data Science
- SQL Database Design

**Lessons** (per course)

- 12-30 lessons per course
- Theory content with examples
- Video recommendations
- Practice questions

---

## 🧪 Testing APIs

Using curl or Postman:

```bash
# Signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123","name":"John"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"pass123"}'

# Get courses
curl http://localhost:3000/api/courses

# Protected route (with token)
curl -H "Authorization: Bearer {token}" \
  http://localhost:3000/api/user/profile
```

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add environment variables in dashboard
```

### Docker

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

```bash
docker build -t techlearn-hub .
docker run -p 3000:3000 -e MONGODB_URI=... techlearn-hub
```

---

## 📊 Performance

- **LCP**: < 2.5s (Largest Contentful Paint)
- **FID**: < 100ms (First Input Delay)
- **CLS**: < 0.1 (Cumulative Layout Shift)

Optimizations:

- Image optimization with Next.js Image
- Code splitting and lazy loading
- Database indexing
- API response caching
- CDN for static assets

---

## 🔒 Security

✅ **Implemented**

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS configuration
- Environment variable protection
- XSS prevention (React/Next.js)
- SQL injection prevention (Mongoose)

📋 **Checklist**

- [ ] HTTPS enabled
- [ ] Rate limiting implemented
- [ ] CSRF protection added
- [ ] Security headers configured
- [ ] Regular dependency updates
- [ ] Security audit completed

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 Documentation

- **SETUP_GUIDE.md**: Complete setup instructions
- **IMPLEMENTATION_GUIDE.md**: Step-by-step implementation roadmap
- **API_ROUTES_GUIDE.md**: Complete API documentation
- **Code Examples**: See `*Example.tsx` files for component templates

---

## 🗺️ Roadmap

### Phase 1 ✅

- [x] Project initialization
- [x] Database schemas
- [x] Authentication system
- [x] UI component library

### Phase 2 (In Progress)

- [ ] Frontend pages
- [ ] API routes implementation
- [ ] Search functionality
- [ ] Progress tracking

### Phase 3 (Planned)

- [ ] Admin dashboard
- [ ] Advanced features
- [ ] Performance optimization
- [ ] Deployment

### Phase 4+ (Future)

- [ ] AI coding assistant
- [ ] Code playground
- [ ] Daily challenges
- [ ] Mobile app
- [ ] Community features

---

## 🐛 Known Issues

None currently reported. Please open an issue if you find one!

---

## 📞 Support

For questions or support:

- 📧 Email: support@techlearnhub.com
- 💬 Discord: [Join our server]
- 🐙 GitHub: [Create an issue]

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🙏 Acknowledgments

- W3Schools for inspiring the content structure
- YouTube for video integration concept
- Modern e-learning platforms for UX inspiration
- Open source community

---

## 📌 Quick Links

- [Setup Guide](./SETUP_GUIDE.md)
- [Implementation Roadmap](./IMPLEMENTATION_GUIDE.md)
- [API Documentation](./API_ROUTES_GUIDE.md)
- [View Examples](#-project-structure)

---

**Happy Learning! 🚀**

Last Updated: January 2024 | Status: Active Development

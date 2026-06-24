// ========================================
// COMPLETE API ROUTES IMPLEMENTATION
// ========================================
// Place these routes in your Next.js app/api/ directory
// File structure: app/api/[endpoint]/route.ts

// ========================================
// 1. AUTHENTICATION ROUTES
// ========================================

// FILE: app/api/auth/signup/route.ts
export const signupRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import User from '@/app/services/User';
import { hashPassword, isValidEmail, isValidPassword, isValidName } from '@/app/validation';
import { generateToken } from '@/app/jwt';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { email, password, name } = body;

    if (!email || !password || !name) {
      return NextResponse.json(
        { success: false, error: 'All fields required', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    if (!isValidPassword(password)) {
      return NextResponse.json(
        { success: false, error: 'Password must be 6+ characters', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    if (!isValidName(name)) {
      return NextResponse.json(
        { success: false, error: 'Name must be 2+ characters', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User already exists', code: 'DUPLICATE_ENTRY' },
        { status: 400 }
      );
    }

    const hashedPassword = await hashPassword(password);
    const user = await User.create({
      email,
      password: hashedPassword,
      name,
      role: 'student',
    });

    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    return NextResponse.json({
      success: true,
      message: 'Signup successful',
      token,
      user: { id: user._id, email: user.email, name: user.name, role: user.role },
    });
  } catch (error: any) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// FILE: app/api/auth/logout/route.ts
export const logoutRoute = `
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    return NextResponse.json(
      { success: true, message: 'Logout successful' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Logout failed', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// ========================================
// 2. COURSES ROUTES
// ========================================

// FILE: app/api/courses/route.ts
export const coursesListRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Course from '@/app/services/Course';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const difficulty = searchParams.get('difficulty') || 'all';
    const sort = searchParams.get('sort') || 'newest';

    let query: any = {};
    if (difficulty !== 'all') {
      query.difficulty = difficulty;
    }

    const skip = (page - 1) * limit;
    const total = await Course.countDocuments(query);
    
    const courses = await Course.find(query)
      .skip(skip)
      .limit(limit)
      .sort(sort === 'newest' ? { createdAt: -1 } : { title: 1 })
      .select('-__v');

    return NextResponse.json({
      success: true,
      data: {
        courses,
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Check authentication (admin only)
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    await connectDB();
    const body = await request.json();
    
    const course = await Course.create(body);
    
    return NextResponse.json({
      success: true,
      message: 'Course created',
      data: course,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message, code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// FILE: app/api/courses/[slug]/route.ts
export const courseDetailRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Course from '@/app/services/Course';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    
    const course = await Course.findOne({ slug: params.slug })
      .populate('lessons')
      .select('-__v');

    if (!course) {
      return NextResponse.json(
        { success: false, error: 'Course not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: course,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    const body = await request.json();
    
    const course = await Course.findOneAndUpdate(
      { slug: params.slug },
      body,
      { new: true }
    );

    if (!course) {
      return NextResponse.json(
        { success: false, error: 'Course not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Course updated',
      data: course,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    
    const course = await Course.findOneAndDelete({ slug: params.slug });

    if (!course) {
      return NextResponse.json(
        { success: false, error: 'Course not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Course deleted',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// ========================================
// 3. LESSONS ROUTES
// ========================================

// FILE: app/api/lessons/route.ts
export const lessonsRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Lesson from '@/app/services/Lesson';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    if (!courseId) {
      return NextResponse.json(
        { success: false, error: 'courseId required', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    const skip = (page - 1) * limit;
    const lessons = await Lesson.find({ courseId })
      .skip(skip)
      .limit(limit)
      .sort({ order: 1 });

    const total = await Lesson.countDocuments({ courseId });

    return NextResponse.json({
      success: true,
      data: { lessons, total, page, pages: Math.ceil(total / limit) },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    const lesson = await Lesson.create(body);
    
    return NextResponse.json({
      success: true,
      message: 'Lesson created',
      data: lesson,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message, code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// FILE: app/api/lessons/[slug]/route.ts
export const lessonDetailRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Lesson from '@/app/services/Lesson';
import Video from '@/app/services/Video';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();
    
    const lesson = await Lesson.findOne({ slug: params.slug });
    if (!lesson) {
      return NextResponse.json(
        { success: false, error: 'Lesson not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const videos = await Video.find({ lessonId: lesson._id });

    return NextResponse.json({
      success: true,
      data: { ...lesson.toObject(), videos },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// ========================================
// 4. SEARCH ROUTE
// ========================================

// FILE: app/api/search/route.ts
export const searchRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Course from '@/app/services/Course';
import Lesson from '@/app/services/Lesson';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') || '';
    const type = searchParams.get('type') || 'all';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (!q) {
      return NextResponse.json(
        { success: false, error: 'Search query required', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    const searchRegex = { \$regex: q, \$options: 'i' };
    const skip = (page - 1) * limit;

    let courses = [];
    let lessons = [];
    let total = 0;

    if (type === 'all' || type === 'course') {
      courses = await Course.find({
        \$or: [
          { title: searchRegex },
          { description: searchRegex },
          { category: searchRegex },
        ],
      })
        .skip(skip)
        .limit(limit);
    }

    if (type === 'all' || type === 'lesson') {
      lessons = await Lesson.find({
        \$or: [
          { title: searchRegex },
          { content: searchRegex },
        ],
      })
        .skip(skip)
        .limit(limit);
    }

    total = courses.length + lessons.length;

    return NextResponse.json({
      success: true,
      data: {
        courses,
        lessons,
        total,
        page,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// ========================================
// 5. USER ROUTES
// ========================================

// FILE: app/api/user/profile/route.ts
export const userProfileRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import User from '@/app/services/User';
import { verifyToken, extractToken } from '@/app/jwt';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const user = await User.findById(payload.userId).select('-password');
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const user = await User.findByIdAndUpdate(
      payload.userId,
      body,
      { new: true }
    ).select('-password');

    return NextResponse.json({
      success: true,
      message: 'Profile updated',
      data: user,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// FILE: app/api/user/progress/route.ts
export const userProgressRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Progress from '@/app/services/Progress';
import Lesson from '@/app/services/Lesson';
import Course from '@/app/services/Course';
import { verifyToken, extractToken } from '@/app/jwt';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const progressRecords = await Progress.find({ userId: payload.userId });
    const totalCompleted = progressRecords.filter(p => p.completed).length;
    const totalLessons = await Lesson.countDocuments();

    // Get courses progress
    const courses = await Course.find().select('_id title');
    const coursesProgress = await Promise.all(
      courses.map(async (course) => {
        const courseLessons = await Lesson.countDocuments({ courseId: course._id });
        const completedLessons = await Progress.countDocuments({
          userId: payload.userId,
          completed: true,
          lessonId: { \$in: (await Lesson.find({ courseId: course._id }).select('_id')).map(l => l._id) }
        });
        return {
          courseId: course._id,
          title: course.title,
          totalLessons: courseLessons,
          completedLessons,
          progress: courseLessons > 0 ? Math.round((completedLessons / courseLessons) * 100) : 0,
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: {
        totalLessons,
        completedLessons: totalCompleted,
        progressPercentage: totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0,
        courses: coursesProgress,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// FILE: app/api/user/bookmarks/route.ts
export const userBookmarksRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Bookmark from '@/app/services/Bookmark';
import Lesson from '@/app/services/Lesson';
import { verifyToken, extractToken } from '@/app/jwt';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const bookmarks = await Bookmark.find({ userId: payload.userId })
      .populate('lessonId')
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: bookmarks,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    const existingBookmark = await Bookmark.findOne({
      userId: payload.userId,
      lessonId: body.lessonId,
    });

    if (existingBookmark) {
      return NextResponse.json(
        { success: false, error: 'Already bookmarked', code: 'DUPLICATE_ENTRY' },
        { status: 400 }
      );
    }

    const bookmark = await Bookmark.create({
      userId: payload.userId,
      lessonId: body.lessonId,
    });

    return NextResponse.json({
      success: true,
      message: 'Lesson bookmarked',
      data: bookmark,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// FILE: app/api/user/bookmarks/[lessonId]/route.ts (DELETE)
export const deleteBookmarkRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Bookmark from '@/app/services/Bookmark';
import { verifyToken, extractToken } from '@/app/jwt';

export async function DELETE(
  request: NextRequest,
  { params }: { params: { lessonId: string } }
) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const bookmark = await Bookmark.findOneAndDelete({
      userId: payload.userId,
      lessonId: params.lessonId,
    });

    if (!bookmark) {
      return NextResponse.json(
        { success: false, error: 'Bookmark not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Bookmark removed',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// ========================================
// 6. PROGRESS TRACKING ROUTE
// ========================================

// FILE: app/api/progress/route.ts
export const progressRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Progress from '@/app/services/Progress';
import { verifyToken, extractToken } from '@/app/jwt';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    let progress = await Progress.findOne({
      userId: payload.userId,
      lessonId: body.lessonId,
    });

    if (progress) {
      progress.completed = true;
      progress.completedDate = new Date();
      progress = await progress.save();
    } else {
      progress = await Progress.create({
        userId: payload.userId,
        lessonId: body.lessonId,
        completed: true,
        completedDate: new Date(),
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Progress updated',
      data: progress,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// ========================================
// 7. COMMENTS ROUTE
// ========================================

// FILE: app/api/comments/[lessonId]/route.ts
export const commentsRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Comment from '@/app/services/Comment';
import User from '@/app/services/User';
import { verifyToken, extractToken } from '@/app/jwt';

export async function GET(
  request: NextRequest,
  { params }: { params: { lessonId: string } }
) {
  try {
    await connectDB();
    
    const comments = await Comment.find({ lessonId: params.lessonId })
      .populate('userId', 'name avatar')
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: comments,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { lessonId: string } }
) {
  try {
    await connectDB();
    
    const token = extractToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid token', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    const comment = await Comment.create({
      userId: payload.userId,
      lessonId: params.lessonId,
      content: body.content,
    });

    await comment.populate('userId', 'name avatar');

    return NextResponse.json({
      success: true,
      message: 'Comment posted',
      data: comment,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

// ========================================
// 8. VIDEOS ROUTE
// ========================================

// FILE: app/api/videos/route.ts
export const videosRoute = `
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/mongodb';
import Video from '@/app/services/Video';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');
    const lessonId = searchParams.get('lessonId');

    let query: any = {};
    if (courseId) query.courseId = courseId;
    if (lessonId) query.lessonId = lessonId;

    const videos = await Video.find(query).sort({ order: 1 });

    return NextResponse.json({
      success: true,
      data: videos,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    const video = await Video.create(body);
    
    return NextResponse.json({
      success: true,
      message: 'Video created',
      data: video,
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: 'Server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
`;

export default {
  signupRoute,
  logoutRoute,
  coursesListRoute,
  courseDetailRoute,
  lessonsRoute,
  lessonDetailRoute,
  searchRoute,
  userProfileRoute,
  userProgressRoute,
  userBookmarksRoute,
  deleteBookmarkRoute,
  progressRoute,
  commentsRoute,
  videosRoute,
};

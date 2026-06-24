import Course from '@/app/services/Course';
import { generateSlug } from '@/app/validation';
import connectDB from '@/mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    // Parse query params for filtering and pagination (optional)
    const { searchParams } = new URL(request.url);
    const difficulty = searchParams.get('difficulty');
    const category = searchParams.get('category');
    
    const filter: any = {};
    if (difficulty) filter.difficulty = difficulty;
    if (category) filter.category = category;

    const courses = await Course.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: courses,
    });
  } catch (error: any) {
    console.error('Fetch courses error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    // In a real app, you would verify the admin JWT token here.
    const body = await request.json();
    const { title, description, difficulty, category, videoCount, duration, thumbnail } = body;

    if (!title || !description || !category) {
      return NextResponse.json(
        { success: false, error: 'Please provide title, description and category' },
        { status: 400 }
      );
    }

    // Generate slug from title
    const slug = generateSlug(title);

    // Check if course exists
    const existingCourse = await Course.findOne({ slug });
    if (existingCourse) {
      return NextResponse.json(
        { success: false, error: 'A course with this title already exists' },
        { status: 400 }
      );
    }

    const course = await Course.create({
      title,
      slug,
      description,
      difficulty: difficulty || 'beginner',
      category,
      videoCount: videoCount || 0,
      duration: duration || '0h',
      thumbnail,
    });

    return NextResponse.json({
      success: true,
      message: 'Course created successfully',
      data: course,
    });
  } catch (error: any) {
    console.error('Create course error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

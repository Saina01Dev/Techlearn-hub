import Lesson from '@/app/services/Lesson';
import connectDB from '@/mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');

    if (courseId) {
      const lessons = await Lesson.find({ courseId }).sort({ order: 1 });
      return NextResponse.json({ success: true, data: lessons });
    }

    const lessons = await Lesson.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: lessons });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    // In production, add authentication to ensure only Admins can create lessons
    const body = await request.json();
    const { courseId, title, slug, content, videoUrl, order, duration } = body;

    const lesson = await Lesson.create({
      courseId,
      title,
      slug,
      content,
      videoUrl,
      order,
      duration,
    });

    return NextResponse.json({ success: true, data: lesson }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

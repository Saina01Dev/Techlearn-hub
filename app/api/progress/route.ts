import Progress from '@/app/services/Progress';
import connectDB from '@/mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const courseId = searchParams.get('courseId');

    const query: any = {};
    if (userId) query.userId = userId;
    if (courseId) query.courseId = courseId;

    const progressRecords = await Progress.find(query).populate('lessonId');
    return NextResponse.json({ success: true, data: progressRecords });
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
    
    // In production, add authentication to ensure only logged in users can track progress
    const body = await request.json();
    const { userId, courseId, lessonId, completed, score } = body;

    // Use findOneAndUpdate with upsert to create or update the progress record
    const progress = await Progress.findOneAndUpdate(
      { userId, lessonId },
      { courseId, completed, score },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({ success: true, data: progress }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

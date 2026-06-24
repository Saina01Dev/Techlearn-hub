import Comment from '@/app/services/Comment';
import connectDB from '@/mongodb';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const lessonId = searchParams.get('lessonId');

    if (!lessonId) {
      return NextResponse.json(
        { success: false, error: 'Lesson ID is required' },
        { status: 400 }
      );
    }

    // Populate user to get name and avatar, and populate replies
    const comments = await Comment.find({ lessonId })
      .populate('userId', 'name email role')
      .populate({
        path: 'replies',
        populate: { path: 'userId', select: 'name email role' }
      })
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: comments });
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
    
    // In production, add authentication to ensure only logged in users can comment
    const body = await request.json();
    const { userId, lessonId, content } = body;

    const comment = await Comment.create({
      userId,
      lessonId,
      content,
    });

    return NextResponse.json({ success: true, data: comment }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

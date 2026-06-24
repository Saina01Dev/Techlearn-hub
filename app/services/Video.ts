import mongoose, { Document, Schema } from 'mongoose';

export interface IVideo extends Document {
  _id: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  lessonId?: mongoose.Types.ObjectId;
  title: string;
  youtubeId: string;
  description: string;
  duration: string;
  order: number;
  thumbnail?: string;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema = new Schema<IVideo>({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
  },
  title: {
    type: String,
    required: [true, 'Please provide a video title'],
  },
  youtubeId: {
    type: String,
    required: [true, 'Please provide a YouTube video ID'],
    unique: true,
  },
  description: String,
  duration: {
    type: String,
    default: '0:00',
  },
  order: {
    type: Number,
    required: true,
  },
  thumbnail: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Video || mongoose.model<IVideo>('Video', VideoSchema);

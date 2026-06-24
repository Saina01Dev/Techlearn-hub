import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ILesson extends Document {
  courseId: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  content: string; // Markdown or HTML theory content
  videoUrl?: string; // Optional YouTube or hosted video link
  order: number; // Order in the course curriculum
  duration: number; // Duration in minutes
  createdAt: Date;
  updatedAt: Date;
}

const LessonSchema: Schema<ILesson> = new Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    videoUrl: {
      type: String,
      trim: true,
    },
    order: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number,
      required: true,
      default: 0,
    }
  },
  { timestamps: true }
);

const Lesson: Model<ILesson> = mongoose.models.Lesson || mongoose.model<ILesson>('Lesson', LessonSchema);

export default Lesson;

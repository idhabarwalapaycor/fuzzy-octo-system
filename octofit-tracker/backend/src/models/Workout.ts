import { Schema, model } from 'mongoose';

export interface Workout {
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  durationMinutes: number;
  exercises: string[];
  targetMuscleGroups: string[];
}

const workoutSchema = new Schema<Workout>(
  {
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    durationMinutes: { type: Number, required: true },
    exercises: [{ type: String, required: true }],
    targetMuscleGroups: [{ type: String, required: true }],
  },
  { timestamps: true }
);

export default model<Workout>('Workout', workoutSchema);
import { Schema, model } from 'mongoose';

export interface Activity {
  username: string;
  type: string;
  durationMinutes: number;
  distanceMiles?: number;
  caloriesBurned: number;
  activityDate: Date;
}

const activitySchema = new Schema<Activity>(
  {
    username: { type: String, required: true },
    type: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    distanceMiles: { type: Number },
    caloriesBurned: { type: Number, required: true },
    activityDate: { type: Date, required: true },
  },
  { timestamps: true }
);

export default model<Activity>('Activity', activitySchema);
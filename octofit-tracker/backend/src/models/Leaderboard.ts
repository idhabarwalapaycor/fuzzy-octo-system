import { Schema, model } from 'mongoose';

export interface LeaderboardEntry {
  username: string;
  team: string;
  totalPoints: number;
  rank: number;
}

const leaderboardSchema = new Schema<LeaderboardEntry>(
  {
    username: { type: String, required: true, unique: true },
    team: { type: String, required: true },
    totalPoints: { type: Number, required: true },
    rank: { type: Number, required: true },
  },
  { timestamps: true }
);

export default model<LeaderboardEntry>('LeaderboardEntry', leaderboardSchema);
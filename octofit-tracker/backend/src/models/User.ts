import { Schema, model } from 'mongoose';

export interface User {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  age: number;
  team: string;
}

const userSchema = new Schema<User>(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    age: { type: Number, required: true },
    team: { type: String, required: true },
  },
  { timestamps: true }
);

export default model<User>('User', userSchema);
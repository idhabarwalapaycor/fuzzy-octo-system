import mongoose from 'mongoose';
import Activity from '../models/Activity';
import LeaderboardEntry from '../models/Leaderboard';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Seed the octofit_db database with test data');
    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    await Team.insertMany([
      {
        name: 'Trailblazers',
        mascot: 'Phoenix',
        members: ['maya_runner', 'liam_lifts'],
        points: 2470,
      },
      {
        name: 'Core Crushers',
        mascot: 'Hammer',
        members: ['ava_cycles', 'noah_rows'],
        points: 2235,
      },
      {
        name: 'Flex Force',
        mascot: 'Lightning',
        members: ['sophia_yoga'],
        points: 1680,
      },
    ]);

    await User.insertMany([
      {
        username: 'maya_runner',
        email: 'maya.runner@example.com',
        firstName: 'Maya',
        lastName: 'Patel',
        age: 29,
        team: 'Trailblazers',
      },
      {
        username: 'liam_lifts',
        email: 'liam.lifts@example.com',
        firstName: 'Liam',
        lastName: 'Nguyen',
        age: 34,
        team: 'Trailblazers',
      },
      {
        username: 'ava_cycles',
        email: 'ava.cycles@example.com',
        firstName: 'Ava',
        lastName: 'Johnson',
        age: 26,
        team: 'Core Crushers',
      },
      {
        username: 'noah_rows',
        email: 'noah.rows@example.com',
        firstName: 'Noah',
        lastName: 'Garcia',
        age: 31,
        team: 'Core Crushers',
      },
      {
        username: 'sophia_yoga',
        email: 'sophia.yoga@example.com',
        firstName: 'Sophia',
        lastName: 'Brown',
        age: 38,
        team: 'Flex Force',
      },
    ]);

    await Activity.insertMany([
      {
        username: 'maya_runner',
        type: 'Run',
        durationMinutes: 42,
        distanceMiles: 4.8,
        caloriesBurned: 430,
        activityDate: new Date('2026-08-10T12:30:00.000Z'),
      },
      {
        username: 'liam_lifts',
        type: 'Strength Training',
        durationMinutes: 55,
        caloriesBurned: 380,
        activityDate: new Date('2026-08-11T18:00:00.000Z'),
      },
      {
        username: 'ava_cycles',
        type: 'Cycling',
        durationMinutes: 61,
        distanceMiles: 16.4,
        caloriesBurned: 610,
        activityDate: new Date('2026-08-12T13:15:00.000Z'),
      },
      {
        username: 'noah_rows',
        type: 'Rowing',
        durationMinutes: 36,
        distanceMiles: 5.1,
        caloriesBurned: 340,
        activityDate: new Date('2026-08-13T11:45:00.000Z'),
      },
      {
        username: 'sophia_yoga',
        type: 'Yoga',
        durationMinutes: 50,
        caloriesBurned: 210,
        activityDate: new Date('2026-08-14T14:00:00.000Z'),
      },
    ]);

    await LeaderboardEntry.insertMany([
      { username: 'maya_runner', team: 'Trailblazers', totalPoints: 1320, rank: 1 },
      { username: 'ava_cycles', team: 'Core Crushers', totalPoints: 1215, rank: 2 },
      { username: 'liam_lifts', team: 'Trailblazers', totalPoints: 1150, rank: 3 },
      { username: 'noah_rows', team: 'Core Crushers', totalPoints: 1020, rank: 4 },
      { username: 'sophia_yoga', team: 'Flex Force', totalPoints: 875, rank: 5 },
    ]);

    await Workout.insertMany([
      {
        title: 'Morning Mobility Reset',
        description: 'A gentle mobility session for joints, hips, and shoulders.',
        difficulty: 'beginner',
        durationMinutes: 20,
        exercises: ['Cat-cow stretch', 'World greatest stretch', 'Hip circles', 'Shoulder pass-throughs'],
        targetMuscleGroups: ['hips', 'shoulders', 'core'],
      },
      {
        title: 'Lunch Break Cardio Builder',
        description: 'A compact interval workout for steady aerobic conditioning.',
        difficulty: 'intermediate',
        durationMinutes: 32,
        exercises: ['Jump rope intervals', 'Bodyweight squats', 'Mountain climbers', 'Fast walk cooldown'],
        targetMuscleGroups: ['legs', 'core', 'cardio'],
      },
      {
        title: 'Strength Circuit Plus',
        description: 'A full-body strength circuit focused on compound movements.',
        difficulty: 'advanced',
        durationMinutes: 45,
        exercises: ['Goblet squats', 'Push-ups', 'Dumbbell rows', 'Romanian deadlifts', 'Plank holds'],
        targetMuscleGroups: ['legs', 'chest', 'back', 'core'],
      },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

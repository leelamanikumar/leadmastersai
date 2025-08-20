import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { connectToDatabase } from '../src/config/db.js';
import { Question } from '../src/models/Question.js';
import bcrypt from 'bcryptjs';
import { User } from '../src/models/User.js';

async function seed() {
  await connectToDatabase();
  await Question.deleteMany({});
  await User.deleteMany({});

  const questions = [
    {
      text: 'What is the capital of France?',
      options: [
        { text: 'Berlin', isCorrect: false },
        { text: 'Madrid', isCorrect: false },
        { text: 'Paris', isCorrect: true },
        { text: 'Rome', isCorrect: false },
      ],
    },
    {
      text: '2 + 2 equals?',
      options: [
        { text: '3', isCorrect: false },
        { text: '4', isCorrect: true },
        { text: '5', isCorrect: false },
        { text: '22', isCorrect: false },
      ],
    },
    {
      text: 'React hook for state is?',
      options: [
        { text: 'useEffect', isCorrect: false },
        { text: 'useState', isCorrect: true },
        { text: 'useMemo', isCorrect: false },
        { text: 'useRef', isCorrect: false },
      ],
    },
  ];

  await Question.insertMany(questions);

  const passwordHash = await bcrypt.hash('password123', 10);
  await User.create({ name: 'Demo User', email: 'demo@example.com', passwordHash });

  console.log('Seed complete.');
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});



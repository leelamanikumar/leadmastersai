import { Question } from '../models/Question.js';
import { ExamAttempt } from '../models/ExamAttempt.js';

const NUM_QUESTIONS = 10;
const EXAM_DURATION_SECONDS = 30 * 60; // 30 minutes

export async function getStartExam(req, res) {
  const allCount = await Question.countDocuments();
  const limit = Math.min(NUM_QUESTIONS, allCount);
  const random = await Question.aggregate([{ $sample: { size: limit } }]);
  const sanitized = random.map((q) => ({
    id: q._id,
    text: q.text,
    options: q.options.map((o) => ({ text: o.text })),
  }));
  res.json({ durationSeconds: EXAM_DURATION_SECONDS, questions: sanitized });
}

export async function submitExam(req, res) {
  const userId = req.user.id;
  const { answers, durationSeconds } = req.body;
  if (!Array.isArray(answers)) return res.status(400).json({ message: 'Invalid answers' });
  const ids = answers.map((a) => a.questionId);
  const questions = await Question.find({ _id: { $in: ids } });
  const qMap = new Map(questions.map((q) => [q._id.toString(), q]));

  let score = 0;
  const evaluated = answers.map((a) => {
    const q = qMap.get(a.questionId);
    const correctIndex = q ? q.options.findIndex((o) => o.isCorrect) : -1;
    const isCorrect = correctIndex === a.selectedIndex;
    if (isCorrect) score += 1;
    return { questionId: a.questionId, selectedIndex: a.selectedIndex, isCorrect };
  });

  const attempt = await ExamAttempt.create({
    userId,
    answers: evaluated,
    score,
    durationSeconds: Math.min(durationSeconds || EXAM_DURATION_SECONDS, EXAM_DURATION_SECONDS),
  });

  res.json({ score: attempt.score, total: evaluated.length });
}



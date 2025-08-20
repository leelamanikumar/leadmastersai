import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Exam() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [remaining, setRemaining] = useState(0);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const current = questions[index];

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const { data } = await api.get('/exams/start');
        setQuestions(data.questions);
        setDurationSeconds(data.durationSeconds);
        setRemaining(data.durationSeconds);
      } catch (err) {
        if (err.response?.status === 401) navigate('/login');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    if (!remaining || result) return;
    const t = setInterval(() => setRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [remaining, result]);

  useEffect(() => {
    if (remaining === 0 && questions.length && !result) submit();
  }, [remaining, questions, result]);

  const selectedIndex = answers[current?.id] ?? -1;
  const canPrev = index > 0;
  const canNext = index < questions.length - 1;

  function setAnswer(idx) {
    setAnswers((a) => ({ ...a, [current.id]: idx }));
  }

  function next() {
    if (canNext) setIndex((i) => i + 1);
  }

  function prev() {
    if (canPrev) setIndex((i) => i - 1);
  }

  async function submit() {
    const payload = Object.entries(answers).map(([questionId, selectedIndex]) => ({ questionId, selectedIndex }));
    try {
      const { data } = await api.post('/exams/submit', { answers: payload, durationSeconds: durationSeconds - remaining });
      setResult(data);
    } catch (err) {
      if (err.response?.status === 401) navigate('/login');
    }
  }

  const mmss = useMemo(() => {
    const m = Math.floor(remaining / 60);
    const s = remaining % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, [remaining]);

  if (loading) return <p>Loading exam...</p>;
  if (!loading && questions.length === 0) return (
    <article>
      <h3>No questions available</h3>
      <p>Please contact the admin or run the seed script.</p>
    </article>
  );
  if (result) return (
    <article>
      <header><h2>Result</h2></header>
      <p>Score: {result.score} / {result.total}</p>
    </article>
  );

  return (
    <article>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong className="timer">Timer: {mmss}</strong>
        <button onClick={submit}>Submit</button>
      </header>
      <h3>Question {index + 1} of {questions.length}</h3>
      <p className="question">{current.text}</p>
      <div className="options">
        {current.options.map((o, i) => (
          <label key={i}>
            <input type="radio" name={`q-${current.id}`} checked={selectedIndex === i} onChange={() => setAnswer(i)} /> {o.text}
          </label>
        ))}
      </div>
      <footer style={{ marginTop: 12 }}>
        <button disabled={!canPrev} onClick={prev}>Previous</button>
        <button disabled={!canNext} onClick={next} style={{ marginLeft: 8 }}>Next</button>
      </footer>
    </article>
  );
}



import { useState } from 'react';
import { api, setAuthToken } from '../api';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('Demo User');
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      setAuthToken(data.token);
      navigate('/exam');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <article style={{ maxWidth: 520, margin: '2rem auto' }}>
      <header>
        <h2>Create account</h2>
        {error && <small style={{ color: 'var(--pico-del-color, #b91c1c)' }}>{error}</small>}
      </header>
      <form onSubmit={onSubmit}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </label>
        <button type="submit">Create account</button>
      </form>
      <footer>
        <small>Have an account? <Link to="/login">Login</Link></small>
      </footer>
    </article>
  );
}



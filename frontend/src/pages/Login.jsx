import { useState } from 'react';
import { api, setAuthToken } from '../api';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setAuthToken(data.token);
      navigate('/exam');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  }

  return (
    <article style={{ maxWidth: 520, margin: '2rem auto' }}>
      <header>
        <h2>Login</h2>
        {error && <small style={{ color: 'var(--pico-del-color, #b91c1c)' }}>{error}</small>}
      </header>
      <form onSubmit={onSubmit}>
        <label>
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <label>
          Password
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
        </label>
        <button type="submit">Login</button>
      </form>
      <footer>
        <small>New user? <Link to="/register">Register</Link></small>
      </footer>
    </article>
  );
}



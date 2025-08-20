import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Exam from './pages/Exam'

export default function App() {
  return (
    <BrowserRouter>
      <header className="container">
        <nav className="app-nav">
          <ul>
            <li><strong>LeadMastersAI</strong></li>
          </ul>
          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/exam">Start Exam</Link></li>
          </ul>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/exam" element={<Exam />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

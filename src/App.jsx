import { useState } from 'react'
import Header from './components/Header'
import Dummy from './components/Dummy'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Header />
      
      <main>
        <section className="hero-section">
          <div className="hero-badge">
            <span className="dot"></span>
            React Learning Journey
          </div>
          
          <h1 className="hero-title">
            Hello <span className="gradient-text">World</span>
          </h1>
          
          <p className="hero-subtitle">
            Welcome to your first React application. This space is where you'll master components, state, and modern UI development.
          </p>
          
          <div className="hero-year">
            <span className="year-icon">🗓️</span>
            Current Year: {currentYear}
          </div>
        </section>

        <Dummy />
        
        <section className="counter-section">
          <div className="counter-card">
            <p className="counter-label">Interactive State</p>
            <div className="counter-value">{count}</div>
            <button 
              className="counter-btn" 
              onClick={() => setCount((count) => count + 1)}
            >
              🚀 Increment Counter
            </button>
          </div>
          
          <p className="hmr-hint">
            Edit <code>src/App.jsx</code> and save to see lightning fast updates.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>Built with <span className="footer-heart">❤️</span> and React + Vite</p>
      </footer>
    </>
  )
}

export default App

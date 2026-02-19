import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { chatbots } from '../data/chatbots'
import CardIcon from '../components/CardIcon'
import Layout from '../components/Layout'
import HeroIllustration from '../components/HeroIllustration'
import '../styles/Home.css'

export default function Home() {
  const location = useLocation()

  // Only scroll to Chatbot Types when user explicitly clicked "Chatbots" in nav (state set by Layout).
  // Never auto-scroll on initial load or refresh.
  useEffect(() => {
    if (!location.state?.scrollToChatbots) return
    const id = setTimeout(() => {
      const el = document.getElementById('chatbots')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 150)
    return () => clearTimeout(id)
  }, [location.state?.scrollToChatbots])

  return (
    <Layout>
      <div className="home">
        <header className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-left">
              <div className="hero-badge">Subha's Chatbot Lab</div>
              <h1 className="hero-title">
                Learn Chatbots by Interacting, Not Just Reading
              </h1>
              <p className="hero-subtitle">
                Explore Rule-Based, Menu-Based, NLP, ML, and Hybrid Chatbots with Real-World Interfaces.
              </p>
            </div>
            <div className="hero-right">
              <HeroIllustration src="/bot.gif" />
            </div>
          </div>
        </header>

      <main className="main">
        <section id="chatbots" className="cards-section">
          <h2 className="section-title">Chatbot Types</h2>
          <div className="cards-grid">
            {chatbots.map((bot) => (
              <article
                key={bot.id}
                className="card"
                style={{ '--card-accent': bot.color }}
              >
                <CardIcon id={bot.id} color={bot.color} />
                <div className="card-body">
                  <span className="card-type">{bot.type}</span>
                  <h3 className="card-title">{bot.name}</h3>
                  <p className="card-desc">{bot.description}</p>
                  {bot.externalUrl ? (
                    <a href={bot.externalUrl} target="_blank" rel="noopener noreferrer" className="card-cta">
                      Try Live Demo →
                    </a>
                  ) : (
                    <Link to={bot.path} className="card-cta">
                      Try Live Demo →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      </div>
    </Layout>
  )
}

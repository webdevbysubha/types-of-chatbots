import Layout from '../components/Layout'
import HeroIllustration from '../components/HeroIllustration'
import '../styles/About.css'

export default function About() {
  return (
    <Layout>
      <main className="about-page">
        <div className="about-hero">
          <div className="about-hero-left">
            <HeroIllustration />
          </div>
          <div className="about-hero-right">
            <div className="about-inner">
              <h1 className="about-title">About Subha's Chatbot Lab</h1>

              <section className="about-section">
                <p className="about-intro">
                  Subha's Chatbot Lab is an interactive learning platform designed to help students
                  understand different types of chatbots through real-world interfaces and live demos.
                </p>
              </section>

              <section className="about-section">
                <h2 className="about-heading">Why this lab exists</h2>
                <ul className="about-list">
                  <li>Learn chatbot concepts through interaction, not just theory</li>
                  <li>Visualize Rule-Based, Menu-Based, NLP, ML, and Hybrid chatbots in action</li>
                  <li>Bridge theory with practical understanding using real-world-style UIs</li>
                  <li>Built especially for students and educators in classroom or self-paced settings</li>
                </ul>
              </section>

              <section className="about-section">
                <h2 className="about-heading">About the creator</h2>
                <p className="about-text">
                  This lab was created by Subha with a focus on learning, teaching, and demonstration.
                  The goal is clean UI and strong concepts - no fluff, no long paragraphs, so that anyone
                  can see how each type of chatbot works and try it themselves.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  )
}

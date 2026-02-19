import { Link } from 'react-router-dom'
import '../styles/DemoLayout.css'

export default function DemoLayout({ title, type, children, howItWorks, steps }) {
  return (
    <div className="demo-layout">
      <header className="demo-header">
        <Link to="/" className="demo-back">
          ← Back to Lab
        </Link>
        <div className="demo-meta">
          <span className="demo-type">{type}</span>
          <h1 className="demo-title">{title}</h1>
        </div>
      </header>

      <div className="demo-main">
        <div className="demo-main-left">
          {children}
        </div>
        {howItWorks && (
          <aside className="demo-main-right">
            <h3 className="how-it-works-title">How this chatbot works</h3>
            <ul className="how-it-works-list">
              {howItWorks.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            {steps && steps.length > 0 && (
              <div className="how-it-works-steps">
                <span className="how-it-works-steps-label">In short:</span>
                <ol>
                  {steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  )
}

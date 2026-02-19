import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'
import ChatWindow from '../../components/chat/ChatWindow'
import '../../styles/chat.css'

const SUGGESTIONS = ['Course info', 'Lab hours', 'What is NLP?', 'Book a demo']

const MENU_RESPONSES = {
  'Course info': 'We offer: Intro to Chatbots, NLP Basics, and ML for Conversational AI. You used a quick-action; you can also type “tell me about courses”.',
  'Lab hours': 'Lab is open Mon–Fri 9–5, demos Wed 2 PM. Same answer whether you use the button or type “when are you open?”',
  'What is NLP?': 'NLP (Natural Language Processing) helps machines understand human language. SubhaFusion uses it for free-text and menus together.',
  'Book a demo': 'Demo booking is simulated here. In production, this could open a form or calendar. Hybrid bots combine menus for tasks and NLP for open questions.',
}

const FREE_TEXT_INTENTS = [
  { words: ['course', 'learn', 'teach', 'offer'], response: 'We offer Intro to Chatbots, NLP Basics, and ML for Conversational AI. You asked via free text—I understood your intent.' },
  { words: ['hour', 'open', 'schedule', 'time', 'when'], response: 'Lab hours: Mon–Fri 9 AM–5 PM. Hybrid = menus for quick actions + NLP for typed questions.' },
  { words: ['hello', 'hi', 'hey'], response: 'Hi! SubhaFusion combines rules, menus, NLP, and API-style logic in one bot.' },
  { words: ['nlp', 'natural language'], response: 'NLP lets me understand the meaning of your message. Here I’m using it alongside the menu options above.' },
]

function matchFreeText(text) {
  const lower = text.toLowerCase().trim()
  for (const { words, response } of FREE_TEXT_INTENTS) {
    if (words.some((w) => lower.includes(w))) return response
  }
  return "I'm a hybrid bot: use the suggestion chips for quick answers, or type freely. I didn't match that—try “courses”, “hours”, or “hello”."
}

const HOW_IT_WORKS = [
  'Hybrid chatbots combine multiple approaches: fixed menus for common tasks and NLP (or API) for open-ended questions.',
  'Users can click buttons for speed or type naturally; the bot routes each input to the right handler (menu vs intent).',
  'Best of both worlds: guided flows when needed, flexible conversation when users prefer to type.',
  'Common in advanced customer support, education platforms, and enterprise assistants.',
]

const STEPS = [
  'Use chips for quick tasks, or type freely.',
  'Bot detects: menu choice vs free-text intent.',
  'Right handler runs; you get one seamless reply.',
]

export default function DemoFusion() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "I'm SubhaFusion Bot. Use the suggestions below for quick actions, or type your question—I'll handle both." },
  ])
  const [typing, setTyping] = useState(false)

  const handleMenuChoice = (value) => {
    const label = SUGGESTIONS.find((s) => s === value) ?? value
    setMessages((m) => [...m, { role: 'user', content: label }])
    const reply = MENU_RESPONSES[value] ?? "Got it. (Hybrid: that was a menu choice.)"
    setMessages((m) => [...m, { role: 'assistant', content: reply }])
  }

  const handleSend = (text) => {
    setMessages((m) => [...m, { role: 'user', content: text }])
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'assistant', content: matchFreeText(text) }])
      setTyping(false)
    }, 500)
  }

  return (
    <DemoLayout title="SubhaFusion Bot" type="Hybrid" howItWorks={HOW_IT_WORKS} steps={STEPS}>
      <div className="chat-fusion-wrap">
        <div className="chat-suggestions">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => handleMenuChoice(s)}>
              {s}
            </button>
          ))}
        </div>
        <ChatWindow
          messages={messages}
          onSend={handleSend}
          placeholder="Or type your question..."
        >
          {typing && (
            <div className="typing-indicator">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          )}
        </ChatWindow>
      </div>
    </DemoLayout>
  )
}

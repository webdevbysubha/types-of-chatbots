import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'
import ChatWindow from '../../components/chat/ChatWindow'
import '../../styles/chat.css'

const INTENT_RESPONSES = {
  greeting: [
    'Hello! I’m SubhaLearn—trained on sample conversations to predict intent. Nice to meet you!',
    'Hi there! My responses can vary a bit because I’m an ML-based bot.',
  ],
  course: [
    'We offer Intro to Chatbots, NLP Basics, and ML for Conversational AI. Which one interests you?',
    'Our courses include chatbot fundamentals, NLP, and ML. I learned to map your question to “course info” from training data.',
  ],
  schedule: [
    'Lab is open Mon–Fri 9–5. Live demos Wed 2 PM. I predicted you were asking about schedule.',
    'Hours: Mon–Fri 9 AM–5 PM. ML helps me respond even when you phrase it differently.',
  ],
  help: [
    'I can tell you about courses, schedule, and how I work. Ask anything in natural language!',
    'I’m here to help with course info, lab hours, and general questions. Try me!',
  ],
  bye: [
    'Goodbye! SubhaLearn uses ML to learn from example conversations and predict intent.',
    'See you! My replies vary slightly—that’s the “learning” in machine learning.',
  ],
}

const PATTERNS = [
  { intent: 'greeting', words: ['hello', 'hi', 'hey', 'good morning', 'hey there', 'hi there'] },
  { intent: 'course', words: ['course', 'courses', 'learn', 'class', 'program', 'offer', 'what do you teach'] },
  { intent: 'schedule', words: ['schedule', 'hours', 'open', 'time', 'when', 'timings'] },
  { intent: 'help', words: ['help', 'what can you do', 'how', 'support', 'assist'] },
  { intent: 'bye', words: ['bye', 'goodbye', 'see you', 'later'] },
]

function predictIntent(text) {
  const lower = text.toLowerCase().trim()
  for (const { intent, words } of PATTERNS) {
    if (words.some((w) => lower.includes(w))) return intent
  }
  return 'unknown'
}

const HOW_IT_WORKS = [
  'The bot is trained on sample conversations; a model learns to map user messages to intents.',
  'It can generalize to new phrasings similar to the training data—not just fixed keywords.',
  'Responses may be chosen or varied to show “learned” behavior (e.g., multiple reply templates per intent).',
  'Real ML chatbots use models like BERT or intent classifiers trained on labeled datasets.',
]

const STEPS = [
  'Model was trained on example dialogues.',
  'You send a message; model predicts intent.',
  'Bot replies (sometimes with slight variation).',
]

export default function DemoLearn() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "I'm SubhaLearn Bot. I was trained on sample dialogues to predict your intent. Ask about courses, schedule, or say hello—watch for slight variations in my replies." },
  ])
  const [thinking, setThinking] = useState(false)

  const handleSend = (text) => {
    setMessages((m) => [...m, { role: 'user', content: text }])
    setThinking(true)
    setTimeout(() => {
      const intent = predictIntent(text)
      const replies = INTENT_RESPONSES[intent]
      const response = replies
        ? replies[Math.floor(Math.random() * replies.length)]
        : "I'm not sure I understood. Try asking about courses, schedule, or say hello or goodbye."
      setMessages((m) => [...m, { role: 'assistant', content: response }])
      setThinking(false)
    }, 800 + Math.random() * 600)
  }

  return (
    <DemoLayout title="SubhaLearn Bot" type="ML-Based" howItWorks={HOW_IT_WORKS} steps={STEPS}>
      <ChatWindow messages={messages} onSend={handleSend} placeholder="Ask about courses or schedule...">
        {thinking && (
          <div className="typing-indicator">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span style={{ marginLeft: 6 }}>Thinking…</span>
          </div>
        )}
      </ChatWindow>
    </DemoLayout>
  )
}

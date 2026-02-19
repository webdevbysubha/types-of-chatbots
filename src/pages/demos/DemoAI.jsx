import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'
import ChatWindow from '../../components/chat/ChatWindow'
import '../../styles/chat.css'

// ─── Intent definitions (same structure as NLP demo; responses tailored for AI-Powered) ───
const INTENTS = [
  {
    intent: 'greeting',
    utterances: [
      'hi', 'hello', 'hey', 'hey there', 'hello there', 'hi there',
      'good morning', 'good afternoon', 'good evening', 'good night',
      'howdy', 'greetings', 'hey bot', 'hi bot', 'hello bot',
      'what\'s up', 'sup', 'yo', 'hiya', 'how are you', 'how do you do',
    ],
    responses: [
      "Hello! I'm SubhaAI—I use AI and NLP to understand that as a greeting, no matter how you phrase it.",
      "Hi there! That's intent detection in action: different words, same meaning.",
      "Hey! My AI pipeline recognizes your intent so “hi”, “hello”, and “hey” all map to the same response.",
    ],
  },
  {
    intent: 'help',
    utterances: [
      'help', 'need help', 'can you help', 'help me', 'i need help',
      'what can you do', 'what do you do', 'how does this work',
      'how do i use this', 'support', 'assist me', 'guide me',
      'explain', 'tell me more', 'options', 'what are my options',
    ],
    responses: [
      "I can handle greetings, goodbyes, questions about hours, and help like this. Try asking “When are you open?” in different ways—I’ll still understand.",
      "I use AI, ML, and NLP to understand meaning. You can greet me, say goodbye, ask about lab hours, or ask for help—in your own words.",
      "I’m an AI-powered demo: I map what you say to intents and generate contextual responses. Try rephrasing the same question!",
    ],
  },
  {
    intent: 'goodbye',
    utterances: [
      'bye', 'goodbye', 'see you', 'see ya', 'later', 'take care',
      'goodbye', 'bye bye', 'catch you later', 'have a good one',
      'i have to go', 'gotta go', 'talk later', 'see you later',
    ],
    responses: [
      "Goodbye! SubhaAI uses intent detection—so “bye”, “see you”, and “take care” all map to the same farewell.",
      "See you! That was a clear goodbye intent. Thanks for trying an AI-powered conversational bot.",
      "Bye for now! I recognized that as a farewell. Come back anytime.",
    ],
  },
  {
    intent: 'hours',
    utterances: [
      'when are you open', 'what time', 'opening hours', 'when do you open',
      'are you open now', 'schedule', 'timings', 'what are your hours',
      'business hours', 'working hours', 'when is the lab open',
      'what time do you close', 'hours of operation', 'open today',
      'when can i come', 'availability',
    ],
    responses: [
      "We're open Mon–Fri, 9 AM–5 PM. I understood you were asking about hours from context and intent.",
      "Lab hours: Monday to Friday, 9–5. AI and NLP let me match your intent, not just keywords.",
      "Our schedule is Mon–Fri 9 AM–5 PM. That’s the kind of question I’m built to answer using intent and context.",
    ],
  },
  {
    intent: 'thanks',
    utterances: [
      'thanks', 'thank you', 'thx', 'ty', 'appreciate it', 'grateful',
      'thank you so much', 'thanks a lot', 'cheers',
    ],
    responses: [
      "You're welcome! I detected a “thanks” intent from your message.",
      "Glad I could help! Same intent, different wording—that’s the power of NLP and AI.",
    ],
  },
]

function normalizeText(text) {
  if (typeof text !== 'string') return ''
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenize(text) {
  const normalized = normalizeText(text)
  return normalized ? normalized.split(' ').filter(Boolean) : []
}

function buildIntentVocabularies() {
  const vocab = new Map()
  for (const { intent, utterances } of INTENTS) {
    const words = new Set()
    for (const u of utterances) {
      for (const w of tokenize(u)) words.add(w)
    }
    vocab.set(intent, words)
  }
  return vocab
}

function detectIntent(inputText) {
  const tokens = tokenize(inputText)
  if (tokens.length === 0) {
    return {
      intent: null,
      response: "I didn't catch that. You can try greeting me, asking for help, asking about hours, or saying goodbye—in your own words.",
    }
  }

  const vocabularies = buildIntentVocabularies()
  let bestIntent = null
  let bestScore = 0

  for (const { intent } of INTENTS) {
    const vocab = vocabularies.get(intent)
    if (!vocab) continue
    let score = 0
    for (const t of tokens) {
      if (vocab.has(t)) score += 1
    }
    if (score > bestScore) {
      bestScore = score
      bestIntent = intent
    }
  }

  if (bestIntent && bestScore > 0) {
    const config = INTENTS.find((i) => i.intent === bestIntent)
    const response = config.responses[Math.floor(Math.random() * config.responses.length)]
    return { intent: bestIntent, response }
  }

  return {
    intent: null,
    response: "I didn't fully understand that. You can try greeting me, asking for help, asking about hours, or saying goodbye—rephrase and I'll do my best!",
  }
}

const HOW_IT_WORKS = [
  'Uses AI + ML + NLP to understand user intent and context.',
  'Learns from interactions and improves responses over time.',
  'Handles varied, natural conversations more intelligently than rule-based bots.',
  'Commonly used in smart assistants, support bots, and conversational AI systems.',
]

const STEPS = [
  'You communicate in natural language.',
  'AI models analyze intent and context using ML and NLP.',
  'The chatbot generates a smart, contextual response.',
]

const INTRO_MESSAGE = "I'm SubhaAI Bot. I use AI, Machine Learning, and NLP to understand intent, context, and provide smarter responses over time."

export default function DemoAI() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: INTRO_MESSAGE },
  ])
  const [typing, setTyping] = useState(false)

  const handleSend = (text) => {
    setMessages((m) => [...m, { role: 'user', content: text }])
    setTyping(true)
    setTimeout(() => {
      const { response } = detectIntent(text)
      setMessages((m) => [...m, { role: 'assistant', content: response }])
      setTyping(false)
    }, 500 + Math.random() * 400)
  }

  return (
    <DemoLayout
      title="SubhaAI Bot"
      type="AI-Powered / Conversational"
      howItWorks={HOW_IT_WORKS}
      steps={STEPS}
    >
      <ChatWindow messages={messages} onSend={handleSend} placeholder="Ask in your own words...">
        {typing && (
          <div className="typing-indicator">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span style={{ marginLeft: 6 }}>Thinking...</span>
          </div>
        )}
      </ChatWindow>
    </DemoLayout>
  )
}

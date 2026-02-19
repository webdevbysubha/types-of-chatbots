import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'
import ChatWindow from '../../components/chat/ChatWindow'
import '../../styles/chat.css'

// ─── Intent definitions: multiple example utterances per intent (phrase variation) ───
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
      "Hello! I'm SubhaSense—I understood that as a greeting, even though you could have said it in many other ways.",
      "Hi there! That’s intent detection in action: different words, same meaning.",
      "Hey! I use NLP to recognize your intent, so “hi”, “hello”, and “hey” all mean the same to me.",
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
      "I can handle greetings, goodbyes, questions about hours, and of course help like this! Try asking “When are you open?” in different words—I’ll still get it.",
      "I use NLP to understand meaning. You can greet me, say goodbye, ask about lab hours, or ask for help—just say it in your own words.",
      "Think of me as a small demo of intent-based chat: I map what you say to intents like greeting, help, goodbye, or hours. Try rephrasing the same question!",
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
      "Goodbye! SubhaSense uses intent detection—so “bye”, “see you”, and “take care” all map to the same goodbye intent.",
      "See you! That was a clear goodbye intent. Try the same in different words next time.",
      "Bye for now! I recognized that as a farewell. Thanks for trying an NLP-based bot.",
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
      "We’re open Mon–Fri, 9 AM–5 PM. I understood you were asking about hours even though you phrased it in your own way.",
      "Lab hours: Monday to Friday, 9–5. NLP lets me match your intent, not just exact keywords—so “when are you open?” and “what are your hours?” get the same answer.",
      "Our schedule is Mon–Fri 9 AM–5 PM. That’s the kind of question I’m built to answer using intent detection.",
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
      "Glad I could help! Same intent, different wording—that’s NLP.",
    ],
  },
]

// ─── NLP: normalize text (lowercase, trim, remove punctuation, collapse spaces) ───
function normalizeText(text) {
  if (typeof text !== 'string') return ''
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// ─── Tokenize into words ───
function tokenize(text) {
  const normalized = normalizeText(text)
  return normalized ? normalized.split(' ').filter(Boolean) : []
}

// ─── Build intent vocabulary: set of words from all example utterances ───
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

// ─── Detect intent by token overlap (no exact keyword matching) ───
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
  'NLP (Natural Language Processing) is used to identify the user’s intent, not just exact keywords.',
  'The same question in different words (“When are you open?” vs “What are your hours?”) gets the same correct reply.',
  'Typically implemented with intent classifiers or small NLU models trained on example phrases.',
  'Used in virtual assistants, help desks, and any bot that must handle varied, natural phrasing.',
]

const STEPS = [
  'You type in your own words.',
  'NLP normalizes your text and finds the intent (e.g. greeting, help, hours).',
  'The bot picks a natural response for that intent.',
]

export default function DemoSense() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "I'm SubhaSense Bot. I understand meaning, not just keywords. Try greeting me, asking for help, or saying “When are you open?” in different ways.",
    },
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
    <DemoLayout title="SubhaSense Bot" type="NLP-Based" howItWorks={HOW_IT_WORKS} steps={STEPS}>
      <ChatWindow messages={messages} onSend={handleSend} placeholder="Ask in your own words...">
        {typing && (
          <div className="typing-indicator">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span style={{ marginLeft: 6 }}>Understanding...</span>
          </div>
        )}
      </ChatWindow>
    </DemoLayout>
  )
}

import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'
import ChatWindow from '../../components/chat/ChatWindow'
import '../../styles/chat.css'

const RULES = [
  { keywords: ['hello', 'hi', 'hey'], response: 'Hello! I am SubhaRules Bot. I only understand exact keywords. Try: help, hours, bye.' },
  { keywords: ['help'], response: 'I use IF–ELSE rules. Type words like: hello, hours, bye. If you use different words, I may not understand.' },
  { keywords: ['hours', 'time', 'open'], response: 'Our lab is open Mon–Fri, 9 AM–5 PM. This reply was triggered by the keyword "hours" or "time".' },
  { keywords: ['bye', 'goodbye'], response: 'Goodbye! Rule-based bots like me cannot learn new phrases.' },
]

function matchRule(text) {
  const lower = text.toLowerCase().trim()
  for (const rule of RULES) {
    if (rule.keywords.some((k) => lower.includes(k))) return rule.response
  }
  return "I don't understand. I only react to these exact words: hello, help, hours, bye. Try one of them to see my limitation."
}

const HOW_IT_WORKS = [
  'Responses are chosen by matching your message against a list of keywords (IF this word THEN this reply).',
  'If no keyword matches, the bot gives a default message—it cannot understand paraphrases or new phrases.',
  'Useful for simple FAQs; not suitable for open-ended or varied conversations.',
  'Real-world examples: basic customer support, password reset flows.',
]

const STEPS = [
  'You type a message.',
  'Bot checks it against keyword rules.',
  'One rule matches → that reply is sent.',
  'No match → default “I don’t understand” reply.',
]

export default function DemoRules() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'SubhaRules Bot ready. I respond only to: hello, help, hours, bye. Try typing something else to see my limit.' },
  ])

  const handleSend = (text) => {
    setMessages((m) => [...m, { role: 'user', content: text }])
    const reply = matchRule(text)
    setMessages((m) => [...m, { role: 'assistant', content: reply }])
  }

  return (
    <DemoLayout title="SubhaRules Bot" type="Rule-Based" howItWorks={HOW_IT_WORKS} steps={STEPS}>
      <ChatWindow
        className="chat-window--terminal"
        messages={messages}
        onSend={handleSend}
        placeholder="Type: hello, help, hours, or bye..."
      />
    </DemoLayout>
  )
}

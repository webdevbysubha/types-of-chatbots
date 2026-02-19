import { useState } from 'react'
import DemoLayout from '../../components/DemoLayout'
import ChatWindow from '../../components/chat/ChatWindow'
import '../../styles/chat.css'

const MENU_FLOW = {
  start: {
    content: "Hi! I'm SubhaMenu Bot. Choose an option below—no need to type.",
    buttons: [
      { label: '📚 Course info', value: 'course' },
      { label: '📅 Schedule', value: 'schedule' },
      { label: '❓ FAQ', value: 'faq' },
    ],
    next: {
      course: 'course_info',
      schedule: 'schedule_info',
      faq: 'faq_menu',
    },
  },
  course_info: {
    content: 'We offer: Intro to Chatbots, NLP Basics, and ML for Conversational AI. Pick one for details.',
    buttons: [
      { label: 'Intro to Chatbots', value: 'intro' },
      { label: 'NLP Basics', value: 'nlp' },
      { label: '← Back', value: 'start' },
    ],
    next: {
      intro: 'intro_desc',
      nlp: 'nlp_desc',
      start: 'start',
    },
  },
  intro_desc: {
    content: 'Intro to Chatbots: Learn rule-based and menu-based bots in 4 weeks. No coding required to start.',
    buttons: [{ label: '← Back to menu', value: 'start' }],
    next: { start: 'start' },
  },
  nlp_desc: {
    content: 'NLP Basics: Intent detection, entities, and simple dialogue systems. Python recommended.',
    buttons: [{ label: '← Back to menu', value: 'start' }],
    next: { start: 'start' },
  },
  schedule_info: {
    content: 'Lab hours: Mon–Fri 9–5. Live demos: Wed 2 PM. Pick an action.',
    buttons: [
      { label: 'Book a slot', value: 'book' },
      { label: '← Back', value: 'start' },
    ],
    next: { book: 'book_done', start: 'start' },
  },
  book_done: {
    content: 'Slot requested! (Demo only—no real booking.) You can go back and try other options.',
    buttons: [{ label: '← Back to menu', value: 'start' }],
    next: { start: 'start' },
  },
  faq_menu: {
    content: 'Choose a topic:',
    buttons: [
      { label: 'What is a chatbot?', value: 'what' },
      { label: 'Types of chatbots', value: 'types' },
      { label: '← Back', value: 'start' },
    ],
    next: { what: 'what_ans', types: 'types_ans', start: 'start' },
  },
  what_ans: {
    content: 'A chatbot is software that talks to users via text or voice, often to answer questions or perform tasks.',
    buttons: [{ label: '← Back', value: 'start' }],
    next: { start: 'start' },
  },
  types_ans: {
    content: 'Common types: Rule-based, Menu-based, NLP-based, ML-based, API-based, and Hybrid (like SubhaFusion).',
    buttons: [{ label: '← Back', value: 'start' }],
    next: { start: 'start' },
  },
}

const HOW_IT_WORKS = [
  'The bot shows a fixed set of options (buttons or menus); the user selects instead of typing freely.',
  'Each choice leads to a predefined next step, forming a decision tree—no natural language understanding needed.',
  'Reduces errors and keeps the conversation on track; ideal for forms, support flows, and guided tasks.',
  'Used in WhatsApp Business, many customer service bots, and appointment-booking systems.',
]

const STEPS = [
  'Bot shows menu options (buttons).',
  'You tap a button—no typing needed.',
  'Bot follows the path for that choice.',
  'New options or reply appear. Repeat.',
]

export default function DemoMenu() {
  const [messages, setMessages] = useState(() => {
    const start = MENU_FLOW.start
    return [
      { role: 'assistant', content: start.content, buttons: start.buttons.map((b) => ({ ...b })) },
    ]
  })

  const [flowState, setFlowState] = useState('start')

  const onChoice = (value) => {
    const cur = MENU_FLOW[flowState]
    const userLabel = cur?.buttons?.find((b) => b.value === value)?.label ?? value
    setMessages((m) => [...m, { role: 'user', content: userLabel }])

    const nextKey = cur?.next?.[value] ?? 'start'
    setFlowState(nextKey)
    const next = MENU_FLOW[nextKey]
    setMessages((m) => [
      ...m,
      { role: 'assistant', content: next.content, buttons: (next.buttons ?? []).map((b) => ({ ...b })) },
    ])
  }

  return (
    <DemoLayout title="SubhaMenu Bot" type="Menu-Based" howItWorks={HOW_IT_WORKS} steps={STEPS}>
      <ChatWindow
        className="chat-window--wa"
        messages={messages}
        onMenuChoice={onChoice}
        placeholder="Use the buttons to chat"
      />
    </DemoLayout>
  )
}

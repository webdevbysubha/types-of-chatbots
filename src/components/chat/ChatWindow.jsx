import { useRef, useEffect } from 'react'

export default function ChatWindow({ messages, onSend, onMenuChoice, placeholder, disabled, children, className }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className={`chat-window ${className ?? ''}`}>
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg chat-msg--${msg.role}`}>
            {msg.content}
            {msg.buttons && (
              <div className="chat-buttons">
                {msg.buttons.map((b, j) => (
                  <button
                    key={j}
                    type="button"
                    className="chat-btn"
                    onClick={() => (b.onClick && b.onClick(b.value)) || (onMenuChoice && onMenuChoice(b.value))}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {children}
        <div ref={bottomRef} />
      </div>
      {onSend && (
        <form
          className="chat-input-row"
          onSubmit={(e) => {
            e.preventDefault()
            const input = e.currentTarget.querySelector('input, textarea')
            const v = input?.value?.trim()
            if (v && !disabled) {
              onSend(v)
              input.value = ''
            }
          }}
        >
          <input
            type="text"
            placeholder={placeholder ?? 'Type a message...'}
            disabled={disabled}
            className="chat-input"
            autoComplete="off"
          />
          <button type="submit" className="chat-send" disabled={disabled} aria-label="Send">
            Send
          </button>
        </form>
      )}
    </div>
  )
}

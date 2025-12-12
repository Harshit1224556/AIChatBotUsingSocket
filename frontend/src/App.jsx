import { useState, useRef, useEffect } from 'react'
import io from 'socket.io-client'
import './App.css'

let socket

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hi! I\'m your AI Assistant. How can I help you today?', sender: 'bot' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [connected, setConnected] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    socket = io('http://localhost:3000')

    socket.on('connect', () => {
      console.log('Connected to server')
      setConnected(true)
    })

    socket.on('ai-message-response', (data) => {
      console.log('AI Response:', data)
      const botMessage = {
        id: Date.now() + 1,
        text: data.response || 'Sorry, I couldn\'t generate a response.',
        sender: 'bot'
      }
      setMessages(prev => [...prev, botMessage])
      setLoading(false)
    })

    socket.on('disconnect', () => {
      console.log('Disconnected from server')
      setConnected(false)
    })

    socket.on('error', (error) => {
      console.error('Socket error:', error)
      setLoading(false)
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    
    if (!input.trim() || !connected || loading) return

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user'
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    socket.emit('message', input)
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-content">
          <h1>AI Chat Assistant</h1>
          <p className="subtitle">
            {connected ? '🟢 Connected' : '🔴 Disconnected'} • Powered by Gemini
          </p>
        </div>
      </div>

      <div className="messages-container">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <div className={`message-bubble ${msg.sender}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="message bot">
            <div className="message-bubble bot typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="input-form" onSubmit={handleSendMessage}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={connected ? 'Type your message here...' : 'Connecting to server...'}
          disabled={!connected || loading}
          className="message-input"
        />
        <button type="submit" disabled={!connected || loading} className="send-button">
          {loading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  )
}

export default App

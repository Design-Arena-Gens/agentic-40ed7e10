import { useState } from 'react'
import { Send, Bot, User, Paperclip } from 'lucide-react'
import BottomNav from '../BottomNav'

interface ChatScreenProps {
  onNavigate: (screen: string) => void
}

const initialMessages = [
  {
    id: 1,
    type: 'bot',
    text: 'Hello! I\'m your AI health assistant. How can I help you today?',
    time: '10:30 AM',
  },
  {
    id: 2,
    type: 'user',
    text: 'I have been experiencing headaches for the past few days.',
    time: '10:31 AM',
  },
  {
    id: 3,
    type: 'bot',
    text: 'I understand you\'re experiencing headaches. Can you tell me more about them? How severe are they on a scale of 1-10?',
    time: '10:31 AM',
  },
  {
    id: 4,
    type: 'user',
    text: 'Around 6-7. They usually happen in the afternoon.',
    time: '10:32 AM',
  },
  {
    id: 5,
    type: 'bot',
    text: 'Based on your symptoms, I recommend:\n\n1. Stay hydrated\n2. Get adequate rest\n3. Avoid screen time\n\nIf symptoms persist, I suggest consulting a neurologist. Would you like me to help you book an appointment?',
    time: '10:32 AM',
  },
]

export default function ChatScreen({ onNavigate }: ChatScreenProps) {
  const [messages, setMessages] = useState(initialMessages)
  const [inputText, setInputText] = useState('')

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user',
        text: inputText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages([...messages, newMessage])
      setInputText('')

      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          type: 'bot',
          text: 'Thank you for sharing that information. Let me help you with that.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
        setMessages((prev) => [...prev, botResponse])
      }, 1000)
    }
  }

  return (
    <div className="h-screen bg-background flex flex-col pb-20">
      {/* Header */}
      <div className="bg-primary px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-full">
            <Bot size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-heading-sm text-white">AI Health Assistant</h1>
            <p className="text-caption text-white/80">Online</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                message.type === 'bot' ? 'bg-primary/10' : 'bg-accent/10'
              }`}
            >
              {message.type === 'bot' ? (
                <Bot size={20} className="text-primary" />
              ) : (
                <User size={20} className="text-accent" />
              )}
            </div>
            <div
              className={`flex-1 max-w-[75%] ${
                message.type === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`rounded-card p-4 ${
                  message.type === 'bot'
                    ? 'bg-white text-text-primary'
                    : 'bg-primary text-white'
                }`}
              >
                <p className="text-body whitespace-pre-line">{message.text}</p>
              </div>
              <p className="text-caption text-text-secondary mt-1 px-2">
                {message.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Suggestions */}
      <div className="px-6 pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['Find Doctors', 'Book Lab Test', 'Emergency'].map((suggestion) => (
            <button
              key={suggestion}
              className="flex-shrink-0 px-4 py-2 bg-white rounded-chip text-caption text-text-primary border border-gray-200 active:scale-95 transition-transform"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-button px-4 py-3 flex items-center gap-3 shadow-custom">
          <button className="p-2">
            <Paperclip size={20} className="text-text-secondary" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 bg-transparent outline-none text-body text-text-primary placeholder:text-text-secondary"
          />
          <button
            onClick={handleSend}
            className="bg-primary p-2 rounded-input active:scale-95 transition-transform"
          >
            <Send size={20} className="text-white" />
          </button>
        </div>
      </div>

      <BottomNav active="chat" onNavigate={onNavigate} />
    </div>
  )
}

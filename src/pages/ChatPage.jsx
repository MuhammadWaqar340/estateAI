import { useState } from 'react'
import {
  Plus, Send, Mic, Paperclip, Bot, User, Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHeader from '../components/common/PageHeader'
import Button from '../components/ui/Button'
import { useChat } from '../hooks/useChat'
import { conversations } from '../data/conversations'
import { SUGGESTED_PROMPTS } from '../utils/constants'
import { formatRelativeTime, cn } from '../utils/formatters'

function MessageContent({ content }) {
  const parts = content.split(/(\*\*[^*]+\*\*)/g)
  return (
    <span className="whitespace-pre-wrap">
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  )
}

export default function ChatPage() {
  const [activeConvId, setActiveConvId] = useState(conversations[0]?.id)
  const [input, setInput] = useState('')
  const activeConv = conversations.find((c) => c.id === activeConvId)
  const { messages, isTyping, streamingText, bottomRef, sendMessage, setConversation } = useChat(
    activeConv?.messages || [],
  )

  const handleSelectConversation = (conv) => {
    setActiveConvId(conv.id)
    setConversation(conv.messages)
  }

  const handleNewChat = () => {
    setActiveConvId(null)
    setConversation([])
  }

  const handleSend = async () => {
    const text = input.trim()
    if (!text || isTyping) return
    setInput('')
    await sendMessage(text)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <PageHeader
        title="AI Chat"
        description="Your intelligent real estate assistant — ask about properties, leads, and more."
      />

      <div className="flex-1 flex gap-4 min-h-0">
        <div className="hidden md:flex w-72 flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <Button icon={Plus} variant="outline" size="sm" className="w-full" onClick={handleNewChat}>
              New conversation
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                type="button"
                onClick={() => handleSelectConversation(conv)}
                className={cn(
                  'w-full text-left p-3 rounded-xl transition-colors',
                  activeConvId === conv.id
                    ? 'bg-brand-500/10 text-brand-700 dark:text-brand-300'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300',
                )}
              >
                <p className="text-sm font-medium truncate">{conv.title}</p>
                <p className="text-xs text-slate-500 mt-0.5 truncate">{conv.preview}</p>
                <p className="text-xs text-slate-400 mt-1">{formatRelativeTime(conv.updatedAt)}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-500/20 to-cyan-500/20 mb-4">
                  <Sparkles className="w-10 h-10 text-brand-500" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  How can I help you today?
                </h3>
                <p className="text-sm text-slate-500 max-w-md mb-6">
                  Ask about properties, leads, viewings, or get a summary of today&apos;s activity.
                </p>
                <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="px-4 py-2 rounded-xl text-sm border border-slate-200 dark:border-slate-700 hover:border-brand-500/50 hover:bg-brand-500/5 text-slate-600 dark:text-slate-300 transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn('flex gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}
              >
                {msg.role === 'assistant' && (
                  <div className="shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center">
                    <Bot size={16} className="text-white" />
                  </div>
                )}
                <div
                  className={cn(
                    'max-w-[85%] lg:max-w-[70%] px-4 py-3 rounded-2xl text-sm',
                    msg.role === 'user'
                      ? 'bg-brand-600 text-white rounded-br-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-md',
                  )}
                >
                  <MessageContent content={msg.content} />
                </div>
                {msg.role === 'user' && (
                  <div className="shrink-0 w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                    <User size={16} className="text-slate-600 dark:text-slate-300" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && streamingText && (
              <div className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="max-w-[85%] px-4 py-3 rounded-2xl rounded-bl-md bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100">
                  <MessageContent content={streamingText} />
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-2 h-4 bg-brand-500 ml-0.5 align-middle"
                  />
                </div>
              </div>
            )}

            {isTyping && !streamingText && (
              <div className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-slate-400"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800">
            {messages.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-3 mb-2">
                {SUGGESTED_PROMPTS.slice(0, 3).map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    disabled={isTyping}
                    className="shrink-0 px-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-end gap-2">
              <button
                type="button"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                aria-label="Attach file"
              >
                <Paperclip size={18} />
              </button>
              <button
                type="button"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                aria-label="Voice input"
              >
                <Mic size={18} />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about properties, leads, or schedule viewings..."
                rows={1}
                className="flex-1 resize-none px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
              <Button
                icon={Send}
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="shrink-0"
              >
                Send
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

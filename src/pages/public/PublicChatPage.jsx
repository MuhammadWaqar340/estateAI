import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Send, Paperclip, Mic, Bot } from 'lucide-react'
import ChatMessage from '../../components/public/ChatMessage'
import Button from '../../components/ui/Button'
import { usePublicChat } from '../../hooks/usePublicChat'
import { publicConversations, publicSuggestedPrompts } from '../../data/publicChat'
import { formatRelativeTime } from '../../utils/formatters'

export default function PublicChatPage() {
  const [searchParams] = useSearchParams()
  const [input, setInput] = useState('')
  const [conversations, setConversations] = useState(publicConversations)
  const [activeId, setActiveId] = useState(publicConversations[0]?.id)
  const initialQuery = searchParams.get('q')

  const activeConv = conversations.find((c) => c.id === activeId)
  const { messages, isTyping, streamingText, bottomRef, sendMessage, setConversation } = usePublicChat(
    activeConv?.messages || [],
  )
  const sentInitial = useRef(false)

  useEffect(() => {
    const conv = conversations.find((c) => c.id === activeId)
    if (conv) setConversation(conv.messages)
  }, [activeId])

  useEffect(() => {
    if (initialQuery && !sentInitial.current) {
      sentInitial.current = true
      sendMessage(initialQuery)
    }
  }, [initialQuery, sendMessage])

  const handleSend = async () => {
    if (!input.trim() || isTyping) return
    const text = input.trim()
    setInput('')
    await sendMessage(text)
  }

  const handleNewChat = () => {
    const id = `pc-${Date.now()}`
    const newConv = {
      id,
      title: 'New conversation',
      preview: 'Start chatting...',
      updatedAt: new Date().toISOString(),
      messages: [],
    }
    setConversations([newConv, ...conversations])
    setActiveId(id)
    setConversation([])
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col lg:flex-row max-w-[1600px] mx-auto">
      <aside className="hidden lg:flex lg:w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <Button onClick={handleNewChat} variant="outline" className="w-full" icon={Plus} size="sm">
            New chat
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              type="button"
              onClick={() => setActiveId(conv.id)}
              className={`w-full text-left p-3 rounded-xl transition-colors ${
                activeId === conv.id
                  ? 'bg-brand-500/10 border border-brand-500/20'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <p className="text-sm font-medium truncate">{conv.title}</p>
              <p className="text-xs text-slate-500 truncate mt-0.5">{conv.preview}</p>
              <p className="text-[10px] text-slate-400 mt-1">{formatRelativeTime(conv.updatedAt)}</p>
            </button>
          ))}
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-0 bg-slate-50 dark:bg-slate-950">
        <div className="px-4 lg:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-brand-600 to-cyan-500 text-white">
              <Bot size={20} />
            </div>
            <div>
              <h1 className="font-semibold">Estate AI Assistant</h1>
              <p className="text-xs text-slate-500">Property search · Recommendations · 24/7</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 lg:px-6 py-6 space-y-6">
          {messages.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                <Bot size={28} className="text-white" />
              </div>
              <h2 className="text-xl font-semibold mb-2">How can I help you find property?</h2>
              <p className="text-slate-500 text-sm mb-6">Describe what you&apos;re looking for in natural language</p>
              <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
                {publicSuggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-700 hover:border-brand-500/50 hover:bg-brand-500/5 transition-colors text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {isTyping && (
            <ChatMessage
              message={{ role: 'assistant', content: '', id: 'streaming' }}
              isStreaming
              streamingText={streamingText}
            />
          )}
          <div ref={bottomRef} />
        </div>

        <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80">
          <div className="flex items-end gap-2 max-w-4xl mx-auto">
            <button type="button" className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hidden sm:block">
              <Paperclip size={20} />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Describe your ideal property..."
              rows={1}
              className="flex-1 resize-none px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 max-h-32"
            />
            <button type="button" className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hidden sm:block">
              <Mic size={20} />
            </button>
            <Button onClick={handleSend} disabled={!input.trim() || isTyping} icon={Send}>
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

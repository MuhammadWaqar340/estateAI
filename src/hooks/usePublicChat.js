import { useState, useCallback, useRef, useEffect } from 'react'
import { matchPropertiesFromQuery } from '../utils/propertySearch'

export function usePublicChat(initialMessages = []) {
  const [messages, setMessages] = useState(initialMessages)
  const [isTyping, setIsTyping] = useState(false)
  const [streamingText, setStreamingText] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingText, isTyping])

  const streamResponse = useCallback((fullText) => {
    return new Promise((resolve) => {
      setIsTyping(true)
      setStreamingText('')
      let index = 0
      const interval = setInterval(() => {
        if (index < fullText.length) {
          setStreamingText(fullText.slice(0, index + 2))
          index += 2
        } else {
          clearInterval(interval)
          setIsTyping(false)
          setStreamingText('')
          resolve(fullText)
        }
      }, 16)
    })
  }, [])

  const sendMessage = useCallback(
    async (content) => {
      const userMsg = {
        id: `msg-${Date.now()}`,
        role: 'user',
        content,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, userMsg])

      const matches = matchPropertiesFromQuery(content)
      let response = "I'm your Estate AI property assistant. Tell me what you're looking for — location, budget, size, or property type — and I'll find matching listings."

      if (matches.length > 0) {
        const count = matches.length
        response = `I found ${count} matching propert${count === 1 ? 'y' : 'ies'} for your search. Here are my top recommendations — tap any card to view full details.`
      }

      const streamed = await streamResponse(response)
      const aiMsg = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: streamed,
        propertyIds: matches.map((p) => p.id),
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, aiMsg])
    },
    [streamResponse],
  )

  const setConversation = useCallback((msgs) => {
    setMessages(msgs)
    setStreamingText('')
    setIsTyping(false)
  }, [])

  return { messages, isTyping, streamingText, bottomRef, sendMessage, setConversation }
}

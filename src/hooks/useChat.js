import { useState, useCallback, useRef, useEffect } from 'react'
import { defaultAiResponse } from '../data/conversations'

export function useChat(initialMessages = []) {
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
          setStreamingText(fullText.slice(0, index + 1))
          index += 2
        } else {
          clearInterval(interval)
          setIsTyping(false)
          setStreamingText('')
          resolve(fullText)
        }
      }, 18)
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

      const lower = content.toLowerCase()
      let response = defaultAiResponse

      if ((lower.includes('manhattan') || lower.includes('3-bedroom') || lower.includes('3 bedroom')) && lower.includes('$')) {
        response =
          'I found 3 matching properties in Manhattan within your budget:\n\n1. **Modern Townhouse** — Upper East Side — $1.85M\n   4 beds · 3 baths · Move-in ready\n\n2. **Brownstone Apartment** — Upper West Side — $1.72M\n   3 beds · 2 baths · Near Central Park\n\n3. **Renovated Condo** — Midtown East — $1.95M\n   3 beds · 2 baths · Brand new kitchen\n\nWould you like to schedule viewings for any of these?'
      } else if (lower.includes('miami') || lower.includes('brickell') || lower.includes('apartment')) {
        response =
          'Here are the best apartment options in Brickell, Miami:\n\n• **Luxury Apartment, Brickell** — $1.2M (3 bed, 2 bath)\n• **Bayfront Residences** — $1.05M (2 bed, 2 bath)\n\nBoth include parking and 24/7 security. Shall I share detailed brochures?'
      } else if (lower.includes('beverly') || lower.includes('villa')) {
        response =
          'The Beverly Hills villa is a premium property listed at $8.5M. Features: 5 bedrooms, 6 bathrooms, private pool, and smart home features. Status: **Pending** with 2 interested buyers.'
      } else if (lower.includes('summarize') || lower.includes('lead activity')) {
        response =
          'Today you have **4 active conversations**, **2 hot leads**, and **1 viewing scheduled**.\n\n• Michael Torres — Hot lead, Manhattan townhouse inquiry\n• David Nakamura — Viewing completed\n• 3 new WhatsApp inquiries\n\nResponse time avg: **1.2 minutes**'
      }

      const streamed = await streamResponse(response)
      const aiMsg = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: streamed,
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

  return {
    messages,
    isTyping,
    streamingText,
    bottomRef,
    sendMessage,
    setConversation,
  }
}

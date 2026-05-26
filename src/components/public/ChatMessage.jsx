import { Bot, User } from 'lucide-react'
import RecommendationCard from './RecommendationCard'
import { formatRelativeTime } from '../../utils/formatters'

export default function ChatMessage({ message, isStreaming = false, streamingText = '' }) {
  const isUser = message.role === 'user'
  const content = isStreaming ? streamingText : message.content

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${
          isUser
            ? 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
            : 'bg-gradient-to-br from-brand-600 to-cyan-500 text-white'
        }`}
      >
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>
      <div className={`max-w-[85%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? 'bg-brand-600 text-white rounded-br-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-bl-md'
          }`}
        >
          {content}
          {isStreaming && <span className="inline-block w-2 h-4 ml-1 bg-brand-500 animate-pulse rounded-sm" />}
        </div>
        {!isUser && message.propertyIds?.length > 0 && (
          <div className="w-full space-y-2">
            {message.propertyIds.map((id) => (
              <RecommendationCard key={id} propertyId={id} />
            ))}
          </div>
        )}
        {!isStreaming && message.timestamp && (
          <span className="text-[10px] text-slate-400 px-1">
            {formatRelativeTime(message.timestamp)}
          </span>
        )}
      </div>
    </div>
  )
}

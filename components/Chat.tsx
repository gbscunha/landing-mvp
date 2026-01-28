'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useChat } from '@/hooks'
import { SendIcon } from '@/components/icons'

function TypingIndicator() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
      <div className="chat-bubble chat-bubble-ai typing-indicator">
        <span className="typing-dot" style={{ animationDelay: '0ms' }} />
        <span className="typing-dot" style={{ animationDelay: '150ms' }} />
        <span className="typing-dot" style={{ animationDelay: '300ms' }} />
      </div>
    </motion.div>
  )
}

interface ProgressDotsProps {
  current: number
  total: number
}

function ProgressDots({ current, total }: ProgressDotsProps) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
        <div
          key={step}
          className={`w-1.5 h-1.5 rounded-full transition-colors ${
            step <= current ? 'bg-accent' : 'bg-stone-200'
          }`}
        />
      ))}
    </div>
  )
}

export default function Chat() {
  const {
    messages,
    input,
    isLoading,
    isComplete,
    error,
    placeholder,
    progressIndicator,
    totalSteps,
    messagesContainerRef,
    inputRef,
    setInput,
    handleSubmit,
    handleKeyDown,
  } = useChat()

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg shadow-stone-200/50 border border-stone-200 overflow-hidden">
        {/* Header do chat */}
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-warm-gray">Análise inicial</span>
          </div>
          {!isComplete && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-400">
                Pergunta {progressIndicator} de {totalSteps}
              </span>
              <ProgressDots current={progressIndicator} total={totalSteps} />
            </div>
          )}
        </div>

        {/* Mensagens */}
        <div ref={messagesContainerRef} className="h-[400px] overflow-y-auto p-6 space-y-4">
          <AnimatePresence mode="popLayout">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`chat-bubble ${
                    message.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'
                  }`}
                >
                  <p className="text-[15px] whitespace-pre-wrap">{message.content}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && <TypingIndicator />}
        </div>

        {/* Input */}
        <div className="border-t border-stone-100 p-4">
          {error && (
            <div className="mb-3 px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          {isComplete ? (
            <div className="text-center py-4">
              <p className="text-warm-gray text-sm">Conversa finalizada ✓</p>
              <p className="text-xs text-stone-400 mt-1">
                O Gabriel vai analisar e entrar em contato em breve
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={isLoading}
                rows={1}
                className="flex-1 px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all text-[15px] placeholder:text-stone-400 disabled:opacity-50"
                style={{ minHeight: '48px', maxHeight: '120px' }}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="px-5 py-3 bg-dark text-white rounded-xl font-medium hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-dark/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <SendIcon />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

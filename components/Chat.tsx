"use client";

import { useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@/hooks";
import { SendIcon } from "@/components/icons";

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex justify-start"
    >
      <div className="chat-bubble chat-bubble-ai typing-indicator">
        <span className="typing-dot" style={{ animationDelay: "0ms" }} />
        <span className="typing-dot" style={{ animationDelay: "150ms" }} />
        <span className="typing-dot" style={{ animationDelay: "300ms" }} />
      </div>
    </motion.div>
  );
}

interface ProgressDotsProps {
  current: number;
  total: number;
}

function ProgressDots({ current, total }: ProgressDotsProps) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
        <div
          key={step}
          className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-colors ${
            step <= current ? "bg-accent" : "bg-stone-200"
          }`}
        />
      ))}
    </div>
  );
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
  } = useChat();

  // Previne o scroll automático quando o teclado virtual abre em mobile
  const handleInputFocus = useCallback(
    (e: React.FocusEvent<HTMLTextAreaElement>) => {
      // Pequeno delay para aguardar o teclado virtual abrir
      setTimeout(() => {
        // Usa scrollIntoView com block: 'nearest' para minimizar movimento
        e.target.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest",
        });
      }, 100);
    },
    [],
  );

  return (
    <div className="w-full max-w-2xl mx-auto px-0">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg shadow-stone-200/50 border border-stone-200 overflow-hidden">
        {/* Header do chat */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-stone-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
            <span className="text-xs sm:text-sm text-warm-gray truncate">
              Análise inicial
            </span>
          </div>
          {!isComplete && (
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              <span className="text-[10px] sm:text-xs text-stone-400 whitespace-nowrap">
                {progressIndicator}/{totalSteps}
              </span>
              <ProgressDots current={progressIndicator} total={totalSteps} />
            </div>
          )}
        </div>

        {/* Mensagens - altura responsiva */}
        <div
          ref={messagesContainerRef}
          className="h-[280px] xs:h-[320px] sm:h-[360px] md:h-[400px] overflow-y-auto p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`chat-bubble ${
                    message.role === "user"
                      ? "chat-bubble-user"
                      : "chat-bubble-ai"
                  }`}
                >
                  <p className="text-sm sm:text-[15px] whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && <TypingIndicator />}
        </div>

        {/* Input - com safe area para dispositivos com notch */}
        <div className="border-t border-stone-100 xs:p-4 pb-5 sm:p-4 safe-area-inset-bottom">
          {error && (
            <div className="mb-2 sm:mb-3 px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-xs sm:text-sm text-red-600">
              {error}
            </div>
          )}

          {isComplete ? (
            <div className="text-center py-3 sm:py-4">
              <p className="text-warm-gray text-sm">Conversa finalizada ✓</p>
              <p className="text-xs text-stone-400 mt-1">
                O Gabriel vai analisar e entrar em contato em breve
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 sm:gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={handleInputFocus}
                placeholder={placeholder}
                disabled={isLoading}
                rows={1}
                enterKeyHint="send"
                autoComplete="off"
                autoCorrect="on"
                className="flex-1 px-3 sm:px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all text-base sm:text-[15px] placeholder:text-stone-400 disabled:opacity-50"
                style={{ minHeight: "50px", maxHeight: "120px" }}
              />
              {/* Botão com tap target mínimo de 44x44px */}
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="min-w-[44px] min-h-[44px] px-3 sm:px-5 py-3 bg-dark text-white rounded-xl font-medium hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-dark/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                aria-label="Enviar mensagem"
              >
                <SendIcon className="w-5 h-5 mx-auto" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

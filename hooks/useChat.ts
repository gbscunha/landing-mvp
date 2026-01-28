"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChatMessage, ConversationState, ChatApiResponse } from "@/types";

const INITIAL_MESSAGE: ChatMessage = {
  id: "initial",
  role: "assistant",
  content:
    "Antes de falarmos sobre o seu projeto, me conta em poucas palavras, o que você deseja construir ou melhorar agora?",

  timestamp: Date.now(),
};

const INITIAL_STATE: ConversationState = {
  step: "problem",
  data: {},
  messageCount: 0,
};

const CONVERSATION_STEPS = [
  "problem",
  "impact",
  "objective",
  "audience",
  "success",
  "contact",
] as const;

const STEP_PLACEHOLDERS: Record<ConversationState["step"], string> = {
  problem: "Digite aqui...",
  impact: "Como isso afeta seu negócio na prática...",
  objective: "Há quanto tempo você enfrenta isso...",
  audience: "Quem mais é impactado ou decide...",
  success: "O que acontece se não resolver...",
  contact: "Seu WhatsApp ou email...",
  complete: "Conversa finalizada",
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationState, setConversationState] =
    useState<ConversationState>(INITIAL_STATE);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    if (hasInteracted) {
      scrollToBottom();
    }
  }, [messages, scrollToBottom, hasInteracted]);

  useEffect(() => {
    if (hasInteracted && !isLoading && !isComplete) {
      inputRef.current?.focus();
    }
  }, [isLoading, isComplete, hasInteracted]);

  const sendMessage = useCallback(
    async (content: string) => {
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: content.trim(),
        timestamp: Date.now(),
      };

      setHasInteracted(true);
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [
              ...messages.filter((m) => m.id !== "initial"),
              userMessage,
            ],
            conversationState,
          }),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Erro ao processar mensagem");
        }

        const data: ChatApiResponse = await response.json();

        const assistantMessage: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.message,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setConversationState(data.conversationState);
        setIsComplete(data.isComplete);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro desconhecido");
      } finally {
        setIsLoading(false);
      }
    },
    [messages, conversationState],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim() || isLoading || isComplete) return;
      await sendMessage(input);
    },
    [input, isLoading, isComplete, sendMessage],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
      }
    },
    [handleSubmit],
  );

  const placeholder =
    STEP_PLACEHOLDERS[conversationState.step] ?? "Digite sua resposta...";

  const progressIndicator = (() => {
    const stepIndex = CONVERSATION_STEPS.indexOf(
      conversationState.step as (typeof CONVERSATION_STEPS)[number],
    );
    return stepIndex >= 0 ? stepIndex + 1 : 6;
  })();

  return {
    // State
    messages,
    input,
    isLoading,
    isComplete,
    error,
    placeholder,
    progressIndicator,
    totalSteps: CONVERSATION_STEPS.length,

    // Refs
    messagesContainerRef,
    inputRef,

    // Actions
    setInput,
    handleSubmit,
    handleKeyDown,
  };
}

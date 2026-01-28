import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'
import { ChatApiRequest, ConversationStep, ConversationData, buildLeadData } from '@/types'
import { checkRateLimit } from '@/lib/rate-limit'
import { SYSTEM_PROMPT, CONVERSATION_PROMPTS, buildContextMessage, generateLeadSummary } from '@/lib/prompts'
import { sendLeadNotification } from '@/lib/email'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

const STEPS: ConversationStep[] = ['problem', 'impact', 'objective', 'audience', 'success', 'contact', 'complete']

const STEP_DATA_KEYS: Record<Exclude<ConversationStep, 'complete'>, keyof ConversationData> = {
  problem: 'problem',
  impact: 'impact',
  objective: 'objective',
  audience: 'audience',
  success: 'successCriteria',
  contact: 'contact',
}

function getNextStep(currentStep: ConversationStep): ConversationStep {
  const currentIndex = STEPS.indexOf(currentStep)
  return currentIndex < STEPS.length - 1 ? STEPS[currentIndex + 1] : 'complete'
}

function detectContactType(contact: string): 'whatsapp' | 'email' {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(contact) ? 'email' : 'whatsapp'
}

function updateConversationData(
  currentData: ConversationData,
  step: ConversationStep,
  message: string
): ConversationData {
  if (step === 'complete') return currentData

  const dataKey = STEP_DATA_KEYS[step]
  const updatedData = { ...currentData, [dataKey]: message }

  // Add contact type detection for contact step
  if (step === 'contact') {
    updatedData.contactType = detectContactType(message)
  }

  return updatedData
}

async function generateAIResponse(
  messages: ChatApiRequest['messages'],
  data: ConversationData,
  step: ConversationStep,
  messageCount: number
): Promise<string> {
  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'system', content: buildContextMessage(data, step, messageCount) },
        ...messages.map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
      ],
      max_tokens: 150,
      temperature: 0.6,
    })

    return completion.choices[0]?.message?.content || CONVERSATION_PROMPTS[step]
  } catch (error) {
    console.error('Groq API error:', error)
    return CONVERSATION_PROMPTS[step]
  }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown'
    const { allowed, remaining } = checkRateLimit(ip)

    if (!allowed) {
      return NextResponse.json(
        { error: 'Muitas requisições. Aguarde um momento.' },
        { status: 429, headers: { 'X-RateLimit-Remaining': '0' } }
      )
    }

    const body: ChatApiRequest = await request.json()
    const { messages, conversationState } = body

    // Session message limit
    if (messages.length > 15) {
      return NextResponse.json({ error: 'Conversa muito longa. Por favor, inicie uma nova.' }, { status: 400 })
    }

    const lastUserMessage = messages[messages.length - 1]?.content || ''

    // Update conversation state
    const updatedData = updateConversationData(conversationState.data, conversationState.step, lastUserMessage)
    const nextStep = getNextStep(conversationState.step)
    const isComplete = nextStep === 'complete'

    const newState = {
      step: nextStep,
      data: updatedData,
      messageCount: conversationState.messageCount + 1,
    }

    let responseMessage: string

    if (isComplete && updatedData.problem && updatedData.contact) {
      // Send lead notification
      const conversationSummary = generateLeadSummary(updatedData)
      const leadData = buildLeadData(updatedData, conversationSummary)

      sendLeadNotification(leadData).catch(console.error)

      responseMessage = CONVERSATION_PROMPTS.complete
    } else {
      responseMessage = await generateAIResponse(messages, updatedData, nextStep, newState.messageCount)
    }

    return NextResponse.json(
      {
        message: responseMessage,
        conversationState: newState,
        isComplete,
      },
      {
        headers: { 'X-RateLimit-Remaining': remaining.toString() },
      }
    )
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ error: 'Erro interno. Tente novamente.' }, { status: 500 })
  }
}

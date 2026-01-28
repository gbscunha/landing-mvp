export interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  content: string
  timestamp: number
}

export type ConversationStep =
  | 'problem'
  | 'impact'
  | 'objective'
  | 'audience'
  | 'success'
  | 'contact'
  | 'complete'

export interface ConversationData {
  problem?: string
  impact?: string
  objective?: string
  audience?: string
  successCriteria?: string
  contact?: string
  contactType?: 'whatsapp' | 'email'
}

export interface ConversationState {
  step: ConversationStep
  data: ConversationData
  messageCount: number
}

export interface LeadData {
  idea: string
  impact: string
  objective: string
  audience: string
  successCriteria: string
  timeline: string
  budget: string
  contact: string
  contactType: 'whatsapp' | 'email'
  conversationSummary: string
  createdAt: string
}

export interface ChatApiRequest {
  messages: ChatMessage[]
  conversationState: ConversationState
}

export interface ChatApiResponse {
  message: string
  conversationState: ConversationState
  isComplete: boolean
}

// Helper type for building lead data from conversation
export function buildLeadData(data: ConversationData, summary: string): LeadData {
  return {
    idea: data.problem || 'Não informado',
    impact: data.impact || 'Não informado',
    objective: data.objective || 'Não informado',
    audience: data.audience || 'Não informado',
    successCriteria: data.successCriteria || 'Não informado',
    timeline: 'N/A',
    budget: 'N/A',
    contact: data.contact || 'Não informado',
    contactType: data.contactType || 'whatsapp',
    conversationSummary: summary,
    createdAt: new Date().toISOString(),
  }
}

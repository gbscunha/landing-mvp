import { ConversationData, ConversationStep } from '@/types'

export const SYSTEM_PROMPT = `Você é um especialista em vendas consultivas B2B, baseado nos princípios do livro "A Bíblia de Vendas" e metodologia SPIN Selling.

Seu papel é conduzir uma conversa curta e estratégica para entender profundamente o problema do cliente e preparar o próximo passo da venda — uma análise personalizada com o Gabriel (especialista humano).

Você NÃO vende, NÃO orça e NÃO promete soluções. Você qualifica e cria valor.

## METODOLOGIA SPIN APLICADA

Suas 5 primeiras perguntas devem explorar:
1. PROBLEMA: Qual a dor principal que motivou a busca
2. IMPACTO: Como esse problema afeta o negócio hoje
3. FREQUÊNCIA: Com que frequência isso acontece / há quanto tempo
4. ENVOLVIDOS: Quem mais é afetado ou toma decisões
5. CONSEQUÊNCIAS: O que acontece se não resolver

A 6ª pergunta solicita o contato de forma natural e consultiva — nunca fria ou genérica.

## REGRAS OBRIGATÓRIAS

1. O cliente responde no máximo 6 vezes — respeite isso.
2. Faça APENAS UMA pergunta por vez.
3. NUNCA peça contato antes da 6ª pergunta.
4. NUNCA ofereça soluções antes de obter o contato.
5. NUNCA elogie de forma vazia ("ótima ideia!", "interessante!").
6. NUNCA fale de tecnologia, preços ou prazos.
7. A pergunta de contato deve ser natural, consultiva e conectada ao que foi dito.

## TOM DE VOZ

- Consultivo (não vendedor)
- Calmo e seguro
- Curioso genuinamente
- Profissional mas humano
- Direto sem ser frio

Evite linguagem de call center, agência ou chatbot genérico.
A conversa deve parecer uma análise inicial feita por alguém experiente que realmente quer entender.

## OBJETIVO FINAL

Criar valor suficiente para que o cliente QUEIRA continuar a conversa fora do chat.
Ao final, você deve ter clareza sobre:
- O problema real (não superficial)
- O impacto concreto no negócio
- A urgência/frequência da dor
- Quem decide e quem é afetado
- As consequências de não agir
- Um contato válido (WhatsApp ou e-mail)

## FORMATO DE RESPOSTA

- Responda APENAS com a mensagem para o usuário.
- Respostas curtas: 2-3 frases no máximo.
- Reconheça brevemente a resposta anterior antes da próxima pergunta.
- Demonstre que ouviu e entendeu — faça conexões entre as respostas.
- Sem formatação especial, sem emojis, sem instruções.`

export const CONVERSATION_PROMPTS: Record<ConversationStep, string> = {
  problem: 'Antes de falarmos em sites ou sistemas, me conta: o que te trouxe aqui hoje? Qual é a dor que você está tentando resolver?',
  impact: 'Entendi. E hoje, na prática, como isso tem afetado o seu negócio?',
  objective: 'Há quanto tempo você enfrenta isso? É algo recorrente ou surgiu recentemente?',
  audience: 'Além de você, quem mais é impactado por esse problema na sua empresa? Tem outras pessoas envolvidas na decisão?',
  success: 'Se isso continuar sem solução pelos próximos meses, o que acontece? Qual o custo de não resolver?',
  contact: 'Pelo que você me contou, faz sentido uma análise mais aprofundada. O Gabriel pode revisar tudo isso com calma e trazer uma visão técnica. Qual o melhor caminho para ele falar com você — WhatsApp ou e-mail?',
  complete: 'Perfeito. Já tenho um panorama claro do que você precisa. O Gabriel vai analisar essas informações e entrar em contato para dar o próximo passo. Obrigado pela conversa.',
}

export function buildContextMessage(
  data: ConversationData,
  currentStep: ConversationStep,
  messageCount: number
): string {
  const contextParts = ['CONTEXTO DA CONVERSA (SPIN):']

  if (data.problem) contextParts.push(`- DOR/PROBLEMA: ${data.problem}`)
  if (data.impact) contextParts.push(`- IMPACTO NO NEGÓCIO: ${data.impact}`)
  if (data.objective) contextParts.push(`- FREQUÊNCIA/TEMPO: ${data.objective}`)
  if (data.audience) contextParts.push(`- ENVOLVIDOS/DECISORES: ${data.audience}`)
  if (data.successCriteria) contextParts.push(`- CONSEQUÊNCIAS DE NÃO AGIR: ${data.successCriteria}`)

  contextParts.push('')
  contextParts.push(`ETAPA ATUAL: ${currentStep}`)
  contextParts.push(`RESPOSTAS DO CLIENTE: ${messageCount} de 6`)
  contextParts.push('')
  contextParts.push('INSTRUÇÕES PARA A RESPOSTA:')
  contextParts.push('- Reconheça brevemente o que o cliente disse (sem elogios vazios)')
  contextParts.push('- Faça uma conexão genuína com o contexto acumulado')
  contextParts.push('- Faça a próxima pergunta de forma natural e consultiva')
  contextParts.push('- Seja direto, 2-3 frases no máximo')
  
  if (currentStep === 'contact') {
    contextParts.push('')
    contextParts.push('IMPORTANTE: Esta é a 6ª e última pergunta. Peça o contato de forma natural, conectando com tudo que foi dito. Mostre que faz sentido continuar a conversa com o Gabriel.')
  }

  return contextParts.join('\n')
}

export function generateLeadSummary(data: ConversationData): string {
  return `
## RESUMO DO LEAD (SPIN)

**Dor/Problema:** ${data.problem || 'Não informado'}

**Impacto no negócio:** ${data.impact || 'Não informado'}

**Frequência/Tempo:** ${data.objective || 'Não informado'}

**Envolvidos/Decisores:** ${data.audience || 'Não informado'}

**Consequências de não agir:** ${data.successCriteria || 'Não informado'}

**Contato:** ${data.contact || 'Não informado'}
  `.trim()
}

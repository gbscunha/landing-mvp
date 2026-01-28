# Landing Page MVP - Chat com IA para Qualificação de Leads

Uma landing page minimalista e focada em conversão que substitui formulários tradicionais por um chat com IA para coletar informações sobre projetos digitais.

## 🎯 Conceito

> "Explique sua ideia. Eu analiso e te respondo."

O chat coleta de forma natural:
- **Ideia do projeto** - O que a pessoa quer construir
- **Público-alvo** - Para quem é o projeto
- **Prazo** - Quando precisa estar pronto
- **Orçamento** - Faixa de investimento
- **Contato** - WhatsApp ou email para retorno

Ao final, um email estruturado é enviado com todas as informações do lead.

## 🛠 Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript
- **Estilização:** Tailwind CSS
- **Animações:** Framer Motion
- **Chat com IA:** OpenAI API (GPT-4o-mini)
- **Email:** Resend
- **Deploy:** Vercel

## 🚀 Setup Rápido

### 1. Clone e instale

```bash
git clone <seu-repo>
cd landing-mvp
npm install
```

### 2. Configure as variáveis de ambiente

Copie o arquivo de exemplo:

```bash
cp .env.example .env.local
```

Edite `.env.local` com suas chaves:

```env
# OpenAI API - https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-your-key-here

# Resend - https://resend.com/api-keys
RESEND_API_KEY=re_your-key-here
NOTIFICATION_EMAIL=seu@email.com

# WhatsApp (para botão de contato)
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999
```

### 3. Execute localmente

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 📦 Deploy na Vercel

### Via CLI

```bash
npm i -g vercel
vercel
```

### Via GitHub

1. Push o código para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Import o repositório
4. Adicione as variáveis de ambiente
5. Deploy

## 🔑 Obtendo as Chaves

### OpenAI API

1. Acesse [platform.openai.com](https://platform.openai.com)
2. Vá em API Keys
3. Crie uma nova key
4. Adicione créditos (o gpt-4o-mini é bem barato: ~$0.15/1M tokens input)

### Resend

1. Acesse [resend.com](https://resend.com)
2. Crie uma conta (free tier: 3000 emails/mês)
3. Vá em API Keys
4. Crie uma nova key

**Nota:** No free tier, você só pode enviar para o email verificado. Para produção, configure um domínio próprio.

## 📁 Estrutura do Projeto

```
landing-mvp/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # API do chat
│   ├── globals.css           # Estilos globais
│   ├── layout.tsx            # Layout raiz
│   └── page.tsx              # Página principal
├── components/
│   └── Chat.tsx              # Componente do chat
├── lib/
│   ├── email.ts              # Envio de emails
│   ├── prompts.ts            # Prompts da IA
│   └── rate-limit.ts         # Rate limiting
├── types/
│   └── index.ts              # Tipos TypeScript
├── .env.example              # Exemplo de variáveis
├── tailwind.config.ts        # Config do Tailwind
└── package.json
```

## ⚙️ Customizações

### Alterar perguntas do chat

Edite `lib/prompts.ts`:

```typescript
export const CONVERSATION_PROMPTS = {
  idea: 'Sua primeira pergunta...',
  audience: 'Pergunta sobre público...',
  // ...
}
```

### Alterar design

O design usa:
- **Cores:** Definidas em `tailwind.config.ts`
- **Tipografia:** Georgia (display) + System UI (body)
- **Espaçamento:** Tailwind padrão

### Adicionar campos ao lead

1. Adicione o campo em `types/index.ts`
2. Adicione a etapa em `lib/prompts.ts`
3. Atualize a lógica em `app/api/chat/route.ts`
4. Atualize o template de email em `lib/email.ts`

## 🔒 Segurança

- **Rate Limiting:** 10 requisições/minuto por IP
- **Limite de sessão:** 20 mensagens por conversa
- **Sem persistência:** Dados não são armazenados (MVP)

## 💰 Custos Estimados

| Serviço | Custo |
|---------|-------|
| Vercel | Grátis (hobby) |
| OpenAI | ~$0.15/1M tokens (~$0.001/conversa) |
| Resend | Grátis até 3000 emails/mês |

**Estimativa:** 1000 leads/mês = ~$1-2/mês

## 📈 Próximos Passos (Evolução)

- [ ] Persistência com Supabase
- [ ] Dashboard de leads
- [ ] Webhook para WhatsApp
- [ ] A/B testing de prompts
- [ ] Analytics de conversão

## 📝 Licença

MIT

---

Feito com ❤️ para desenvolvedores que querem vender melhor.

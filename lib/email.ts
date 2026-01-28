import { Resend } from 'resend'
import { LeadData } from '@/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendLeadNotification(lead: LeadData): Promise<boolean> {
  if (!process.env.RESEND_API_KEY || !process.env.NOTIFICATION_EMAIL) {
    console.log('⚠️ Email não configurado. Lead capturado:', JSON.stringify(lead, null, 2))
    return false
  }

  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1C1917; margin: 0; padding: 0; background: #F5F5F4; }
        .wrapper { padding: 40px 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
        .header { background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 30px; text-align: center; }
        .header h1 { margin: 0; font-size: 22px; color: #FFFFFF; font-weight: 600; }
        .header p { margin: 8px 0 0; color: rgba(255,255,255,0.85); font-size: 14px; }
        .content { padding: 30px; }
        .section { margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid #E7E5E4; }
        .section:last-of-type { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
        .label { font-weight: 600; color: #059669; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .value { font-size: 15px; color: #1C1917; }
        .contact-box { background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 8px; padding: 16px; margin-top: 24px; }
        .contact-box .label { color: #047857; }
        .contact-box .value { font-size: 18px; font-weight: 600; color: #047857; }
        .summary-box { background: #F5F5F4; border-radius: 8px; padding: 20px; margin-top: 24px; }
        .summary-box .label { color: #78716C; }
        .summary-box pre { font-family: inherit; white-space: pre-wrap; margin: 0; font-size: 14px; line-height: 1.8; }
        .footer { padding: 20px 30px; background: #FAFAF9; text-align: center; font-size: 12px; color: #78716C; }
        .badge { display: inline-block; background: #059669; color: white; font-size: 11px; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="container">
          <div class="header">
            <h1>🎯 Novo Lead Qualificado</h1>
            <p>Alguém completou a conversa de qualificação</p>
          </div>
          
          <div class="content">
            <div class="section">
              <div class="label">Problema Principal</div>
              <div class="value">${lead.idea || 'Não informado'}</div>
            </div>
            
            <div class="section">
              <div class="label">Impacto no Negócio</div>
              <div class="value">${(lead as any).impact || 'Não informado'}</div>
            </div>
            
            <div class="section">
              <div class="label">Objetivo do Projeto</div>
              <div class="value">${(lead as any).objective || 'Não informado'}</div>
            </div>
            
            <div class="section">
              <div class="label">Público-Alvo</div>
              <div class="value">${lead.audience || 'Não informado'}</div>
            </div>
            
            <div class="section">
              <div class="label">Critério de Sucesso</div>
              <div class="value">${(lead as any).successCriteria || 'Não informado'}</div>
            </div>
            
            <div class="contact-box">
              <div class="label">Contato para Retorno</div>
              <div class="value">
                <span class="badge">${lead.contactType === 'whatsapp' ? '📱 WhatsApp' : '📧 Email'}</span>
                <div style="margin-top: 8px;">${lead.contact}</div>
              </div>
            </div>
            
            <div class="summary-box">
              <div class="label">Resumo Completo</div>
              <pre>${lead.conversationSummary}</pre>
            </div>
          </div>
          
          <div class="footer">
            Lead capturado em ${new Date(lead.createdAt).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}
          </div>
        </div>
      </div>
    </body>
    </html>
  `

  try {
    const problemPreview = lead.idea?.substring(0, 40) || 'Novo lead'
    
    await resend.emails.send({
      from: 'Leads <onboarding@resend.dev>',
      to: process.env.NOTIFICATION_EMAIL,
      subject: `🎯 Novo Lead: ${problemPreview}${lead.idea && lead.idea.length > 40 ? '...' : ''}`,
      html: emailHtml,
    })
    
    console.log('✅ Email enviado para:', process.env.NOTIFICATION_EMAIL)
    return true
  } catch (error) {
    console.error('❌ Erro ao enviar email:', error)
    return false
  }
}

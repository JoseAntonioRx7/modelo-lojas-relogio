import { isConfigured, site } from '../config/site'

export interface ContactPayload {
  name: string
  email: string
  phone: string
  subject: string
  product: string
  message: string
}

export type SubmitResult =
  | { status: 'sent' }
  | { status: 'not-configured' }
  | { status: 'error'; message: string }

/**
 * Envia o formulário para `site.contact.formEndpoint` (POST JSON).
 * Sem endpoint configurado, retorna 'not-configured' — o template nunca simula um envio.
 */
export async function submitContact(payload: ContactPayload, signal?: AbortSignal): Promise<SubmitResult> {
  const endpoint = site.contact.formEndpoint
  if (!isConfigured(endpoint)) return { status: 'not-configured' }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal,
    })
    if (!res.ok) return { status: 'error', message: `O servidor respondeu com o código ${res.status}.` }
    return { status: 'sent' }
  } catch (err) {
    if ((err as Error).name === 'AbortError') return { status: 'error', message: 'Envio cancelado.' }
    return { status: 'error', message: 'Não foi possível conectar. Verifique sua conexão e tente novamente.' }
  }
}

/** Link do WhatsApp com mensagem pré-preenchida, ou null se não configurado. */
export function whatsappLink(text: string) {
  const num = site.contact.whatsapp.replace(/\D/g, '')
  if (!num) return null
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`
}

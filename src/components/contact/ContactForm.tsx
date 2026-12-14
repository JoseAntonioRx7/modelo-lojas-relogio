import { useEffect, useId, useRef, useState } from 'react'
import { listProducts } from '../../services/catalog'
import { submitContact, whatsappLink, type ContactPayload } from '../../services/contact'
import { AlertIcon, ArrowRight, CheckIcon, InfoIcon } from '../ui/Icons'

type Field = keyof ContactPayload | 'consent'
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'sending' | 'sent' | 'not-configured' | 'error'

const SUBJECTS = ['Informações sobre um modelo', 'Solicitação de orçamento', 'Agendar visita à boutique', 'Assistência e pós-venda']

function validate(v: ContactPayload & { consent: boolean }): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Informe seu nome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Informe um e-mail válido, como nome@dominio.com.'
  if (v.phone && v.phone.replace(/\D/g, '').length < 10) e.phone = 'Inclua DDD e número, ou deixe em branco.'
  if (!v.subject) e.subject = 'Escolha um assunto.'
  if (v.message.trim().length < 10) e.message = 'Escreva ao menos 10 caracteres.'
  if (!v.consent) e.consent = 'É preciso autorizar o contato para enviar.'
  return e
}

/** Formulário com validação ao sair do campo, limpeza imediata do erro e estados reais de envio. */
export function ContactForm({ initialProduct = '' }: { initialProduct?: string }) {
  const uid = useId()
  const products = listProducts()
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    subject: initialProduct ? SUBJECTS[0] : '',
    product: initialProduct,
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const abort = useRef<AbortController | null>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  useEffect(() => () => abort.current?.abort(), [])
  useEffect(() => {
    if (status !== 'idle' && status !== 'sending') statusRef.current?.focus()
  }, [status])

  const set = <K extends keyof typeof values>(k: K, val: (typeof values)[K]) => {
    setValues((s) => ({ ...s, [k]: val }))
    if (errors[k as Field]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const blur = (k: Field) => {
    setTouched((t) => ({ ...t, [k]: true }))
    const e = validate(values)
    setErrors((prev) => ({ ...prev, [k]: e[k] }))
  }

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    setTouched({ name: true, email: true, phone: true, subject: true, message: true, consent: true })
    const first = Object.keys(e)[0]
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    setStatus('sending')
    abort.current = new AbortController()
    const { consent: _c, ...payload } = values
    void _c
    const res = await submitContact(payload, abort.current.signal)
    if (res.status === 'error') setErrorMsg(res.message)
    setStatus(res.status)
  }

  const fieldProps = (k: Field) => ({
    id: `${uid}-${k}`,
    'aria-invalid': !!(touched[k] && errors[k]),
    'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined,
    onBlur: () => blur(k),
  })
  const err = (k: Field) =>
    touched[k] && errors[k] ? (
      <p id={`${uid}-${k}-err`} className="field__error">
        {errors[k]}
      </p>
    ) : null

  const productName = products.find((p) => p.id === values.product)
  const waText = `Olá! Meu nome é ${values.name || '—'}. Assunto: ${values.subject || '—'}${productName ? ` (${productName.name} ${productName.line})` : ''}. ${values.message}`
  const wa = whatsappLink(waText)

  return (
    <form className="form" noValidate onSubmit={onSubmit} aria-describedby={`${uid}-hint`}>
      <p id={`${uid}-hint`} className="t-small">
        Campos marcados com * são obrigatórios.
      </p>
      <div className="form__grid">
        <div className="field">
          <label htmlFor={`${uid}-name`}>Nome *</label>
          <input {...fieldProps('name')} type="text" autoComplete="name" value={values.name} onChange={(e) => set('name', e.target.value)} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-email`}>E-mail *</label>
          <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" value={values.email} onChange={(e) => set('email', e.target.value)} />
          {err('email')}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-phone`}>Telefone / WhatsApp</label>
          <input
            {...fieldProps('phone')}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(00) 00000-0000"
            value={values.phone}
            onChange={(e) => set('phone', e.target.value)}
          />
          {err('phone')}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-subject`}>Assunto *</label>
          <select {...fieldProps('subject')} value={values.subject} onChange={(e) => set('subject', e.target.value)}>
            <option value="">Selecione</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {err('subject')}
        </div>
        <div className="field field--full">
          <label htmlFor={`${uid}-product`}>Modelo de interesse</label>
          <select {...fieldProps('product')} value={values.product} onChange={(e) => set('product', e.target.value)}>
            <option value="">Nenhum em específico</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.line}
              </option>
            ))}
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor={`${uid}-message`}>Mensagem *</label>
          <textarea {...fieldProps('message')} rows={5} value={values.message} onChange={(e) => set('message', e.target.value)} />
          {err('message')}
        </div>
        <div className="field field--full field--check">
          <input {...fieldProps('consent')} type="checkbox" checked={values.consent} onChange={(e) => set('consent', e.target.checked)} />
          <label htmlFor={`${uid}-consent`}>Autorizo o contato da loja para responder a esta solicitação. *</label>
          {err('consent')}
        </div>
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--solid" disabled={status === 'sending'} aria-busy={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <span className="spinner spinner--sm" aria-hidden="true" /> Enviando
            </>
          ) : (
            <>
              Enviar mensagem
              <ArrowRight />
            </>
          )}
        </button>
        {wa && (
          <a href={wa} className="link-line" target="_blank" rel="noopener noreferrer">
            Enviar pelo WhatsApp
          </a>
        )}
      </div>

      <div ref={statusRef} tabIndex={-1} className="form__status" aria-live="polite">
        {status === 'sent' && (
          <div className="notice notice--success">
            <CheckIcon />
            <p>
              <strong>Mensagem enviada.</strong>A loja responderá pelo e-mail informado.
            </p>
          </div>
        )}
        {status === 'not-configured' && (
          <div className="notice notice--info">
            <InfoIcon />
            <p>
              <strong>Envio não configurado neste website modelo.</strong>
              Sua mensagem não foi enviada. Para ativar, defina <code>contact.formEndpoint</code> em{' '}
              <code>src/config/site.ts</code>.
            </p>
          </div>
        )}
        {status === 'error' && (
          <div className="notice notice--error" role="alert">
            <AlertIcon />
            <p>
              <strong>Não foi possível enviar.</strong>
              {errorMsg} Seus dados continuam no formulário.
            </p>
          </div>
        )}
      </div>
    </form>
  )
}

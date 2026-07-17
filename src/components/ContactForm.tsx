import { useState, type FormEvent } from 'react'
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from '../config/web3forms'
import { useLocale } from '../context/LocaleContext'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const inputClass =
  'focus-ring w-full border border-t-border bg-t-surface px-4 py-3 text-sm text-t-text placeholder:text-t-muted transition-colors duration-200 focus:border-t-accent'

export default function ContactForm() {
  const { m } = useLocale()
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    const form = event.currentTarget
    const formData = new FormData(form)

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('error')
      setErrorMessage(m.form.errorConfig)
      return
    }

    formData.append('access_key', WEB3FORMS_ACCESS_KEY)
    formData.append('subject', m.form.subject)

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      })
      const data = (await response.json()) as { success: boolean; message?: string }

      if (!response.ok || !data.success) {
        throw new Error(data.message ?? m.form.errorGeneric)
      }

      setStatus('success')
      form.reset()
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : m.form.errorGeneric,
      )
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-t-border bg-t-surface p-6"
      aria-label={m.a11y.contactForm}
      noValidate
    >
      <p className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-muted">
        {m.form.sendMessage}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-t-text-secondary">
            {m.form.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={m.form.namePh}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-t-text-secondary">
            {m.form.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={m.form.emailPh}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-t-text-secondary">
          {m.form.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder={m.form.messagePh}
          className={`${inputClass} resize-y`}
        />
      </div>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="focus-ring inline-flex min-w-40 items-center justify-center bg-t-accent px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-t-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? m.form.sending : m.form.send}
        </button>

        {status === 'success' && (
          <p className="text-sm text-t-accent" role="status">
            {m.form.success}
          </p>
        )}
        {status === 'error' && (
          <p className="text-sm text-t-accent" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  )
}

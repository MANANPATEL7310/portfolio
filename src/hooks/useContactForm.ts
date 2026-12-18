import { useCallback, useRef, useState, type FormEvent } from 'react'
import { submitContactMessage } from '@/services'
import { usePortfolio } from './usePortfolio'

export type ContactFieldName = 'name' | 'email' | 'message'
export type ContactSubmitState = 'idle' | 'submitting' | 'success' | 'error'

interface ContactValues {
  name: string
  email: string
  message: string
  botcheck: string
}

type ContactErrors = Record<ContactFieldName, string>

const INITIAL_VALUES: ContactValues = {
  name: '',
  email: '',
  message: '',
  botcheck: '',
}

const EMPTY_ERRORS: ContactErrors = {
  name: '',
  email: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(field: ContactFieldName, rawValue: string): string {
  const value = rawValue.trim()

  if (field === 'name') {
    if (!value) return 'Please enter your name.'
    if (value.length < 2) return 'Name must be at least 2 characters.'
    return ''
  }

  if (field === 'email') {
    if (!value) return 'Please enter your email address.'
    if (!EMAIL_PATTERN.test(value)) {
      return 'Enter an email address in the format you@example.com.'
    }
    return ''
  }

  if (!value) return 'Please write a short message.'
  if (value.length < 10) return 'Message must be at least 10 characters.'
  return ''
}

export function useContactForm() {
  const { store } = usePortfolio()
  const { form } = store.contact

  const [values, setValues] = useState<ContactValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<ContactErrors>(EMPTY_ERRORS)
  const [touched, setTouched] = useState<Record<ContactFieldName, boolean>>({
    name: false,
    email: false,
    message: false,
  })
  const [submitState, setSubmitState] = useState<ContactSubmitState>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const nameRef = useRef<HTMLInputElement | null>(null)
  const emailRef = useRef<HTMLInputElement | null>(null)
  const messageRef = useRef<HTMLTextAreaElement | null>(null)

  const handleChange = useCallback(
    (field: ContactFieldName, nextValue: string) => {
      setValues((prev) => ({ ...prev, [field]: nextValue }))
      setErrors((prev) => {
        if (!prev[field]) return prev
        return { ...prev, [field]: validateField(field, nextValue) }
      })
      if (submitState === 'success' || submitState === 'error') {
        setSubmitState('idle')
        setStatusMessage('')
      }
    },
    [submitState],
  )

  const handleBotcheckChange = useCallback((nextValue: string) => {
    setValues((prev) => ({ ...prev, botcheck: nextValue }))
  }, [])

  const handleBlur = useCallback(
    (field: ContactFieldName) => {
      setTouched((prev) => ({ ...prev, [field]: true }))
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, values[field]),
      }))
    },
    [values],
  )

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()

      const nextErrors: ContactErrors = {
        name: validateField('name', values.name),
        email: validateField('email', values.email),
        message: validateField('message', values.message),
      }

      setTouched({ name: true, email: true, message: true })
      setErrors(nextErrors)

      if (nextErrors.name) {
        nameRef.current?.focus()
        return
      }
      if (nextErrors.email) {
        emailRef.current?.focus()
        return
      }
      if (nextErrors.message) {
        messageRef.current?.focus()
        return
      }

      setSubmitState('submitting')
      setStatusMessage('')

      try {
        const result = await submitContactMessage(values, {
          endpoint: form.web3formsEndpoint,
          accessKey: form.web3formsAccessKey,
          successMessage: form.successMessage,
          errorMessage: form.errorMessage,
          missingKeyMessage: form.missingKeyMessage,
        })

        if (result.success) {
          setSubmitState('success')
          setStatusMessage(result.message)
          setValues(INITIAL_VALUES)
          setErrors(EMPTY_ERRORS)
          setTouched({ name: false, email: false, message: false })
        } else {
          setSubmitState('error')
          setStatusMessage(result.message)
        }
      } catch {
        setSubmitState('error')
        setStatusMessage(form.errorMessage)
      }
    },
    [form, values],
  )

  return {
    formConfig: form,
    values,
    errors,
    touched,
    submitState,
    statusMessage,
    refs: {
      nameRef,
      emailRef,
      messageRef,
    },
    handleChange,
    handleBotcheckChange,
    handleBlur,
    handleSubmit,
  }
}

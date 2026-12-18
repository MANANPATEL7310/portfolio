export interface ContactSubmissionInput {
  name: string
  email: string
  message: string
  botcheck?: string
}

export interface ContactSubmissionConfig {
  endpoint: string
  accessKey: string
  successMessage: string
  errorMessage: string
  missingKeyMessage: string
}

export interface ContactSubmissionResult {
  success: boolean
  message: string
}

interface Web3FormsResponse {
  success?: unknown
  message?: unknown
}

export async function submitContactMessage(
  input: ContactSubmissionInput,
  config: ContactSubmissionConfig,
): Promise<ContactSubmissionResult> {
  if (!config.accessKey.trim()) {
    return {
      success: false,
      message: config.missingKeyMessage,
    }
  }

  const response = await fetch(config.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: config.accessKey,
      name: input.name.trim(),
      email: input.email.trim(),
      message: input.message.trim(),
      subject: `Portfolio inquiry from ${input.name.trim()}`,
      botcheck: input.botcheck ?? '',
    }),
  })

  const payload = (await response.json().catch(() => null)) as Web3FormsResponse | null

  if (!response.ok || payload?.success !== true) {
    return {
      success: false,
      message:
        typeof payload?.message === 'string' && payload.message
          ? payload.message
          : config.errorMessage,
    }
  }

  return {
    success: true,
    message: config.successMessage,
  }
}

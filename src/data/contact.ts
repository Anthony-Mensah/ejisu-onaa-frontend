/**
 * Contact / enquiry form configuration.
 *
 * Official channels remain placeholders until verified. Do not invent email,
 * phone, address or social handles for public display on the Contact page.
 */

export const interestAreas = [
  'General Enquiry',
  'Real Estate & Housing',
  'Mining & Minerals',
  'Commercial & Industrial Development',
  'Waste Management & Recycling',
  'Development Partnerships',
  'Media & Communications',
  'Other',
] as const

export type InterestArea = (typeof interestAreas)[number]

export type EnquiryFormValues = {
  fullName: string
  email: string
  organisation: string
  interest: InterestArea | ''
  message: string
  phone: string
  country: string
}

export type EnquiryPayload = {
  fullName: string
  email: string
  organisation?: string
  interest: InterestArea
  message: string
  phone?: string
  country?: string
}

export type EnquiryFieldErrors = Partial<
  Record<keyof EnquiryFormValues, string>
>

export const emptyEnquiryForm: EnquiryFormValues = {
  fullName: '',
  email: '',
  organisation: '',
  interest: '',
  message: '',
  phone: '',
  country: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEnquiryForm(
  values: EnquiryFormValues,
): EnquiryFieldErrors {
  const errors: EnquiryFieldErrors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least two characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.interest) {
    errors.interest = 'Please select an area of interest.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please share a short message about your enquiry.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Please provide a little more detail (at least 20 characters).'
  }

  if (values.phone.trim() && values.phone.trim().length < 7) {
    errors.phone = 'Please enter a fuller phone number, or leave this blank.'
  }

  return errors
}

export function toEnquiryPayload(values: EnquiryFormValues): EnquiryPayload {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    organisation: values.organisation.trim() || undefined,
    interest: values.interest as InterestArea,
    message: values.message.trim(),
    phone: values.phone.trim() || undefined,
    country: values.country.trim() || undefined,
  }
}

/**
 * Formspree form endpoint. The form ID is public by design (it is visible in
 * any HTML form that posts to Formspree) — it is not a secret credential.
 * Override per environment with `VITE_FORMSPREE_ENDPOINT`.
 */
export const formspreeEndpoint =
  import.meta.env.VITE_FORMSPREE_ENDPOINT ?? 'https://formspree.io/f/xnpvjkqo'

export class EnquirySubmitError extends Error {
  readonly kind: 'network' | 'server'

  constructor(kind: 'network' | 'server', message: string) {
    super(message)
    this.name = 'EnquirySubmitError'
    this.kind = kind
  }
}

type FormspreeErrorResponse = {
  errors?: { message?: string }[]
  error?: string
}

/**
 * Sends an enquiry to Formspree. `honeypot` is the hidden `_gotcha` field;
 * Formspree silently discards submissions where it is filled in.
 */
export async function submitEnquiry(
  payload: EnquiryPayload,
  honeypot = '',
): Promise<void> {
  const body = {
    name: payload.fullName,
    email: payload.email,
    subject: payload.interest,
    _subject: `Website enquiry: ${payload.interest} — ${payload.fullName}`,
    message: payload.message,
    organisation: payload.organisation ?? '',
    phone: payload.phone ?? '',
    country: payload.country ?? '',
    _gotcha: honeypot,
  }

  let response: Response
  try {
    response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
  } catch {
    throw new EnquirySubmitError(
      'network',
      'We could not reach the server. Please check your internet connection and try again.',
    )
  }

  if (response.ok) return

  let message = 'Your enquiry could not be sent. Please try again shortly.'
  try {
    const data = (await response.json()) as FormspreeErrorResponse
    const details = data.errors
      ?.map((item) => item.message)
      .filter(Boolean)
      .join(' ')
    if (details) message = details
    else if (data.error) message = data.error
  } catch {
    // Non-JSON error body — keep the generic message.
  }
  throw new EnquirySubmitError('server', message)
}

/**
 * Verified public contact channels — leave unset until confirmed.
 * Footer may still show labelled placeholders; the Contact page should not
 * invent or promote fictional channels.
 */
export const verifiedContactChannels = {
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
} as const

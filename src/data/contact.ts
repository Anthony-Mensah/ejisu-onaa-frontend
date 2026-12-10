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
 * Prototype submission handler.
 * Validates-ready payloads only. Does not send, store or transmit personal data.
 * Replace this function body with a real API call when a backend is available.
 */
export async function submitEnquiryPrototype(
  payload: EnquiryPayload,
): Promise<{ ok: true; mode: 'prototype'; payload: EnquiryPayload }> {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 650)
  })

  return { ok: true, mode: 'prototype', payload }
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

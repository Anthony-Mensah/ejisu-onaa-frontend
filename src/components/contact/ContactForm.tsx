import { useId, useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  emptyEnquiryForm,
  interestAreas,
  submitEnquiryPrototype,
  toEnquiryPayload,
  validateEnquiryForm,
  type EnquiryFieldErrors,
  type EnquiryFormValues,
} from '@/data/contact'
import { cn } from '@/lib/utils'

const selectClassName = cn(
  'h-11 w-full min-w-0 rounded-md border border-input bg-card px-3.5 py-2 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/45 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm',
)

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-sm text-destructive" role="alert">
      {message}
    </p>
  )
}

export function ContactForm() {
  const formId = useId()
  const [values, setValues] = useState<EnquiryFormValues>(emptyEnquiryForm)
  const [errors, setErrors] = useState<EnquiryFieldErrors>({})
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'prototype-success' | 'error'
  >('idle')

  function updateField<K extends keyof EnquiryFormValues>(
    key: K,
    value: EnquiryFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[key]
        return next
      })
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateEnquiryForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      return
    }

    setStatus('submitting')
    try {
      const payload = toEnquiryPayload(values)
      await submitEnquiryPrototype(payload)
      setStatus('prototype-success')
      setValues(emptyEnquiryForm)
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="bg-background">
      <div className="mb-8 border-b border-border/80 pb-6">
        <p className="text-eyebrow text-heritage-gold uppercase">Enquiry form</p>
        <h3 className="font-heading mt-3 text-2xl text-foreground md:text-3xl">
          Send an enquiry
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          This is a frontend demonstration. Validated messages are not emailed,
          stored or transmitted until a secure backend is connected.
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
        aria-busy={status === 'submitting'}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <Label htmlFor={`${formId}-fullName`}>
              Full name <span className="text-destructive">*</span>
            </Label>
            <Input
              id={`${formId}-fullName`}
              name="fullName"
              autoComplete="name"
              placeholder="Your full name"
              className="mt-2"
              value={values.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? `${formId}-fullName-error` : undefined
              }
              disabled={status === 'submitting'}
            />
            <FieldError
              id={`${formId}-fullName-error`}
              message={errors.fullName}
            />
          </div>

          <div className="sm:col-span-1">
            <Label htmlFor={`${formId}-email`}>
              Email address <span className="text-destructive">*</span>
            </Label>
            <Input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@organisation.com"
              className="mt-2"
              value={values.email}
              onChange={(event) => updateField('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? `${formId}-email-error` : undefined
              }
              disabled={status === 'submitting'}
            />
            <FieldError id={`${formId}-email-error`} message={errors.email} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor={`${formId}-organisation`}>Organisation</Label>
            <Input
              id={`${formId}-organisation`}
              name="organisation"
              autoComplete="organization"
              placeholder="Optional — company or institution"
              className="mt-2"
              value={values.organisation}
              onChange={(event) =>
                updateField('organisation', event.target.value)
              }
              disabled={status === 'submitting'}
            />
          </div>

          <div>
            <Label htmlFor={`${formId}-interest`}>
              Area of interest <span className="text-destructive">*</span>
            </Label>
            <select
              id={`${formId}-interest`}
              name="interest"
              className={cn(selectClassName, 'mt-2')}
              value={values.interest}
              onChange={(event) =>
                updateField(
                  'interest',
                  event.target.value as EnquiryFormValues['interest'],
                )
              }
              aria-invalid={Boolean(errors.interest)}
              aria-describedby={
                errors.interest ? `${formId}-interest-error` : undefined
              }
              disabled={status === 'submitting'}
            >
              <option value="">Select an area</option>
              {interestAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
            <FieldError
              id={`${formId}-interest-error`}
              message={errors.interest}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor={`${formId}-phone`}>Phone number</Label>
            <Input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Optional"
              className="mt-2"
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? `${formId}-phone-error` : undefined
              }
              disabled={status === 'submitting'}
            />
            <FieldError id={`${formId}-phone-error`} message={errors.phone} />
          </div>

          <div>
            <Label htmlFor={`${formId}-country`}>Country</Label>
            <Input
              id={`${formId}-country`}
              name="country"
              autoComplete="country-name"
              placeholder="Optional"
              className="mt-2"
              value={values.country}
              onChange={(event) => updateField('country', event.target.value)}
              disabled={status === 'submitting'}
            />
          </div>
        </div>

        <div>
          <Label htmlFor={`${formId}-message`}>
            Message <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id={`${formId}-message`}
            name="message"
            rows={6}
            placeholder="Share the nature of your enquiry, proposed collaboration and any useful background."
            className="mt-2"
            value={values.message}
            onChange={(event) => updateField('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? `${formId}-message-error` : undefined
            }
            disabled={status === 'submitting'}
          />
          <FieldError
            id={`${formId}-message-error`}
            message={errors.message}
          />
        </div>

        {status === 'prototype-success' ? (
          <div
            className="border border-heritage-gold/40 bg-soft-sage/50 px-4 py-4 text-sm leading-relaxed text-foreground"
            role="status"
          >
            <p className="font-medium">Form validated — demonstration only.</p>
            <p className="mt-2 text-muted-foreground">
              Your enquiry was checked for completeness, then cleared. Nothing
              was sent or stored. When a secure submission service is connected,
              this step will transmit messages to the initiative&apos;s
              authorised contacts.
            </p>
          </div>
        ) : null}

        {status === 'error' ? (
          <div
            className="border border-destructive/30 bg-destructive/5 px-4 py-4 text-sm leading-relaxed text-destructive"
            role="alert"
          >
            Something went wrong while processing the demonstration submit.
            Please try again.
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <Button
            type="submit"
            size="lg"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Checking enquiry…' : 'Submit enquiry'}
          </Button>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Required fields are marked with *. No personal data is retained by
            this prototype.
          </p>
        </div>
      </form>
    </div>
  )
}

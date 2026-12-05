'use client'

import { useRef, useState } from 'react'
import { AlertCircle, Check, Send } from 'lucide-react'
import type { PersonalInfo } from '../types/content'
import Link from 'next/link'
import Turnstile from './turnstile'
import Section from './ui/section'
import { cn } from '../lib/utils'
import { Button } from './ui/button'
import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'

const inquiryTypes = [
  { value: 'project', label: 'Project' },
  { value: 'job-opportunity', label: 'Hiring' },
  { value: 'consulting', label: 'Consulting' },
  { value: 'other', label: 'Other' },
]

const labelClass = 'mb-2 block text-sm text-muted-foreground'
const errorClass = 'mt-2 block text-sm text-red-700 dark:text-red-400'
const controlClass =
  'h-auto w-full rounded-none border border-border bg-transparent px-4 py-3 text-base focus:border-primary data-disabled:opacity-60 md:text-base dark:bg-transparent'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export default function Contact({
  personalInfo,
}: {
  personalInfo: PersonalInfo
}) {
  const formRef = useRef<HTMLFormElement>(null)

  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [confirmationSent, setConfirmationSent] = useState(true)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileResetCount, setTurnstileResetCount] = useState(0)

  const busy = status === 'loading'

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (status === 'loading') return

    if (!turnstileToken) {
      setStatus('error')
      setErrorMessage('Please complete the verification before sending.')
      return
    }

    setStatus('loading')
    setErrorMessage('')

    const formData = new FormData(e.currentTarget)

    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      projectType: formData.get('projectType'),
      message: formData.get('message'),
      'cf-turnstile-response': turnstileToken,
    }

    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      setConfirmationSent(data.confirmationSent !== false)
      setStatus('success')
      formRef.current?.reset()
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong'
      )
    } finally {
      setTurnstileToken('')
      setTurnstileResetCount((count) => count + 1)
    }
  }

  return (
    <Section
      id='contact'
      title="Let's work together"
      intro='Have a project in mind or a role to discuss? Send me a message.'
    >
      <div className='max-w-3xl'>
        <form ref={formRef} onSubmit={handleSubmit} className='space-y-6'>
          <p className='flex flex-wrap items-baseline gap-x-2 text-sm text-muted-foreground'>
            <span>Prefer email?</span>
            <Link
              href={`mailto:${personalInfo.email}`}
              className='inline-flex min-h-[44px] items-center break-all text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
            >
              {personalInfo.email}
            </Link>
          </p>

          <div className='grid gap-6 sm:grid-cols-2'>
            <Field name='name' disabled={busy}>
              <FieldLabel className={labelClass}>Your name</FieldLabel>
              <Input autoComplete='name' required className={controlClass} />
              <FieldError className={errorClass} />
            </Field>
            <Field name='email' disabled={busy}>
              <FieldLabel className={labelClass}>Your email</FieldLabel>
              <Input
                type='email'
                autoComplete='email'
                required
                className={controlClass}
              />
              <FieldError className={errorClass} />
            </Field>
          </div>

          <Field name='projectType' disabled={busy}>
            <FieldLabel className={labelClass}>Inquiry type</FieldLabel>
            <Select
              items={inquiryTypes}
              placeholder='Select inquiry type'
              required
            >
              <SelectTrigger
                className={cn(
                  controlClass,
                  'text-left data-[size=default]:h-auto'
                )}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                alignItemWithTrigger={false}
                className='z-50 rounded-none border border-border bg-card p-1 ring-0'
              >
                {inquiryTypes.map((type) => (
                  <SelectItem
                    key={type.value}
                    value={type.value}
                    className='min-h-[44px] cursor-pointer rounded-none px-3 text-base data-highlighted:bg-muted'
                  >
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError className={errorClass} />
          </Field>

          <Field name='message' disabled={busy}>
            <FieldLabel className={labelClass}>Message</FieldLabel>
            <Textarea
              rows={6}
              placeholder='Tell me about your project or the role you have in mind'
              required
              className={cn(controlClass, 'resize-y')}
            />
            <FieldError className={errorClass} />
          </Field>

          <Turnstile
            onTokenChange={setTurnstileToken}
            resetCount={turnstileResetCount}
          />

          {status === 'success' && (
            <div
              role='alert'
              className='flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-green-800 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400'
            >
              <Check className='h-5 w-5' />
              <p className='text-sm'>
                {confirmationSent
                  ? 'Message sent successfully. I will get back to you soon.'
                  : 'Your message was received, but the confirmation email could not be sent. I will get back to you soon.'}
              </p>
            </div>
          )}

          {status === 'error' && (
            <div
              role='alert'
              className='flex items-center gap-3 border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400'
            >
              <AlertCircle className='h-5 w-5' />
              <p className='text-sm'>
                {errorMessage || 'Failed to send message. Please try again.'}
              </p>
            </div>
          )}

          <Button
            type='submit'
            disabled={busy}
            className='h-auto w-full cursor-pointer gap-2 rounded-none bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto'
          >
            {status === 'loading' ? (
              <>
                <div className='h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent' />
                Sending...
              </>
            ) : (
              <>
                <Send className='size-5' />
                Send Message
              </>
            )}
          </Button>
        </form>
      </div>
    </Section>
  )
}

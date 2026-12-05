import type { ReactNode } from 'react'

export default function Section({
  id,
  title,
  intro,
  aside,
  children,
}: {
  id: string
  title: string
  intro: string
  aside?: ReactNode
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className='px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24'
    >
      <div className='max-w-5xl'>
        <div className='mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-12'>
          <div>
            <h2
              id={`${id}-heading`}
              className='text-3xl font-light tracking-tight sm:text-5xl'
            >
              {title}
            </h2>
            <p className='mt-3 max-w-xl text-base text-muted-foreground'>
              {intro}
            </p>
          </div>
          {aside}
        </div>
        {children}
      </div>
    </section>
  )
}

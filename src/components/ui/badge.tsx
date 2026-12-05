import type * as React from 'react'
import { cn } from 'cn'

function Badge({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot='badge'
      className={cn(
        'flex items-center border border-blue-600/20 bg-blue-600/10 px-3 py-1 text-xs text-blue-600 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-400',
        className
      )}
      {...props}
    />
  )
}

export { Badge }

'use client'

import { memo, type ReactNode } from 'react'
import { X } from 'lucide-react'
import useMediaQuery from '../../lib/use-media-query'
import { Dialog, DialogClose, DialogContent, DialogTitle } from './dialog'
import { Drawer, DrawerClose, DrawerContent, DrawerTitle } from './drawer'

// Keeps the last open content on screen while the sheet animates out.
const Retain = memo(
  function Retain({ children }: { open: boolean; children: ReactNode }) {
    return children
  },
  (_, next) => !next.open
)

const titleClass = 'text-sm font-medium uppercase tracking-wider sm:text-base'
const closeClass =
  'shrink-0 cursor-pointer border border-border p-2 transition-colors hover:bg-muted'
const headerClass =
  'flex shrink-0 items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6 sm:py-4'
const bodyClass =
  'min-h-0 overflow-y-auto overscroll-contain px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 sm:px-6 sm:pt-6'

export default function BottomSheet({
  open,
  onClose,
  title,
  children,
  id,
  centerOnDesktop = false,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  id?: string
  centerOnDesktop?: boolean
}) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const centered = centerOnDesktop && isDesktop
  const Root = centered ? Dialog : Drawer
  const Content = centered ? DialogContent : DrawerContent
  const Title = centered ? DialogTitle : DrawerTitle
  const Close = centered ? DialogClose : DrawerClose

  return (
    <Root open={open} onOpenChange={(next: boolean) => !next && onClose()}>
      <Content
        id={id}
        initialFocus='content'
        {...(centered && { showCloseButton: false })}
        className={
          centered
            ? 'flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-none border border-border bg-card p-0 text-foreground ring-0 sm:max-w-2xl'
            : 'rounded-none! border-border bg-card text-foreground data-[swipe-axis=y]:max-h-[85dvh]'
        }
      >
        <div className={headerClass}>
          <Title className={titleClass}>{title}</Title>
          <Close
            className={closeClass}
            aria-label={`Close ${title.toLowerCase()}`}
          >
            <X className='h-4 w-4' />
          </Close>
        </div>
        <div className={bodyClass}>
          <Retain open={open}>{children}</Retain>
        </div>
      </Content>
    </Root>
  )
}

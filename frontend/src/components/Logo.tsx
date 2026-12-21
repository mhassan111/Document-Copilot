import { FileSearch } from 'lucide-react'

import { cn } from '@/lib/utils'

type LogoProps = {
  className?: string
}

export function LogoMark({ className }: LogoProps) {
  return (
    <span
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary p-2 text-primary-foreground shadow-sm',
        className,
      )}
    >
      <FileSearch aria-hidden="true" className="size-full stroke-[1.8]" />
    </span>
  )
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoMark />
      <div className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-tight text-foreground">
          DocumentCopilot AI
        </span>
        <span className="text-xs text-muted-foreground">Filing research, clearly sourced</span>
      </div>
    </div>
  )
}

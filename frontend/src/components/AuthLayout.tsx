import type { ReactNode } from 'react'

import { Logo } from '@/components/Logo'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type AuthLayoutProps = {
  title: string
  description?: string
  children: ReactNode
}

export function AuthLayout({ title, description, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-8 bg-gradient-to-br from-emerald-50 via-background to-sky-50 px-4 py-10 sm:gap-10">
      <Logo />
      <Card className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 py-2 shadow-[0_28px_90px_-40px_rgba(17,70,69,0.36)] backdrop-blur">
        <CardHeader className="gap-2 px-6 pt-6 sm:px-8 sm:pt-8">
          <CardTitle className="text-2xl font-semibold tracking-tight">{title}</CardTitle>
          {description ? (
            <CardDescription className="text-[0.925rem] leading-relaxed">
              {description}
            </CardDescription>
          ) : null}
        </CardHeader>
        <CardContent className="px-6 pb-7 sm:px-8 sm:pb-9">{children}</CardContent>
      </Card>
    </div>
  )
}

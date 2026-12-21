import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { LogoMark } from '@/components/Logo'
import { PromptSuggestion } from '@/components/ui/prompt-suggestion'
import { useThreads } from '@/hooks/useThreads'
import { EXAMPLE_QUESTIONS } from '@/lib/suggestions'

export function ChatEmptyPage() {
  const navigate = useNavigate()
  const { createNewThread } = useThreads()
  const [isStarting, setIsStarting] = useState(false)

  async function startConversation(prompt?: string) {
    if (isStarting) return
    setIsStarting(true)
    try {
      const id = await createNewThread()
      navigate(`/chats/${id}`, prompt ? { state: { initialPrompt: prompt } } : undefined)
    } finally {
      setIsStarting(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-9 overflow-y-auto bg-gradient-to-br from-emerald-50/80 via-background to-sky-50/70 px-5 py-12 sm:gap-10 sm:px-8">
      <div className="flex max-w-2xl flex-col items-center gap-5 text-center">
        <LogoMark className="size-14 rounded-2xl p-3" />
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Your filing research workspace
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Find the signal in every filing.
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Ask across SEC filings and get clear, source-backed answers with citations you can verify.
          </p>
        </div>
      </div>

      <div className="w-full max-w-3xl">
        <p className="mb-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Try a research question
        </p>
        <div className="grid w-full gap-3 sm:grid-cols-2">
          {EXAMPLE_QUESTIONS.map((question) => (
            <PromptSuggestion
              key={question}
              variant="outline"
              size="default"
              className="h-full min-h-20 justify-start rounded-2xl border-white/80 bg-white/75 px-4 py-4 text-left text-sm leading-5 font-medium whitespace-normal shadow-sm transition hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white hover:shadow-md"
              disabled={isStarting}
              onClick={() => void startConversation(question)}
            >
              {question}
            </PromptSuggestion>
          ))}
        </div>
      </div>
    </div>
  )
}

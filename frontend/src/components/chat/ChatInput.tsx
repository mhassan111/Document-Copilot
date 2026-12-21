import { useState } from 'react'
import type { ChatStatus } from 'ai'
import { ArrowUp, Square } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from '@/components/ui/prompt-input'

type ChatInputProps = {
  status: ChatStatus
  onSend: (text: string) => void
  onStop: () => void
}

export function ChatInput({ status, onSend, onStop }: ChatInputProps) {
  const [input, setInput] = useState('')
  const isBusy = status === 'submitted' || status === 'streaming'

  function submit() {
    const text = input.trim()
    if (!text || isBusy) return
    onSend(text)
    setInput('')
  }

  return (
    <div className="bg-gradient-to-t from-background via-background to-background/70 px-4 pb-5 pt-2 sm:px-6">
      <div className="mx-auto w-full max-w-3xl">
        <PromptInput
          value={input}
          onValueChange={setInput}
          isLoading={isBusy}
          onSubmit={submit}
          className="rounded-2xl border-border/80 bg-white p-2 shadow-[0_12px_35px_-22px_rgba(19,74,68,0.4)] transition focus-within:border-primary/40 focus-within:ring-4 focus-within:ring-primary/10"
        >
          <PromptInputTextarea
            placeholder="Ask a question about a company or filing…"
            className="px-3 pt-2.5 text-sm"
          />
          <PromptInputActions className="justify-end pt-1">
            {isBusy ? (
              <PromptInputAction tooltip="Stop">
                <Button type="button" size="icon" className="size-9 rounded-xl" onClick={onStop}>
                  <Square className="size-4 fill-current" />
                </Button>
              </PromptInputAction>
            ) : (
              <PromptInputAction tooltip="Send">
                <Button
                  type="button"
                  size="icon"
                  className="size-9 rounded-xl shadow-sm"
                  onClick={submit}
                  disabled={input.trim() === ''}
                  aria-label="Send message"
                >
                  <ArrowUp className="size-4" />
                </Button>
              </PromptInputAction>
            )}
          </PromptInputActions>
        </PromptInput>
        <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
          AI-generated research can miss context. Always check the cited filing before relying on an answer.
        </p>
      </div>
    </div>
  )
}

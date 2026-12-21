import type { ChatStatus, UIMessage } from 'ai'

import { MessageBubble } from '@/components/chat/MessageBubble'
import { PipelineStatus } from '@/components/chat/PipelineStatus'
import {
  ChatContainerContent,
  ChatContainerRoot,
} from '@/components/ui/chat-container'
import { PromptSuggestion } from '@/components/ui/prompt-suggestion'
import { ScrollButton } from '@/components/ui/scroll-button'
import {
  textFromMessage,
  type CitationPayload,
  type PipelineStatus as PipelineStatusState,
} from '@/lib/citations'
import { EXAMPLE_QUESTIONS } from '@/lib/suggestions'

type MessageListProps = {
  messages: UIMessage[]
  status: ChatStatus
  pipelineStatus: PipelineStatusState | null
  selectedCitationIndex: number | null
  onSelectCitation: (citation: CitationPayload) => void
  onSendSuggestion: (text: string) => void
}

export function MessageList({
  messages,
  status,
  pipelineStatus,
  selectedCitationIndex,
  onSelectCitation,
  onSendSuggestion,
}: MessageListProps) {
  const isBusy = status === 'submitted' || status === 'streaming'
  const lastMessage = messages[messages.length - 1]
  const lastIsStreamingAssistant =
    status === 'streaming' &&
    lastMessage?.role === 'assistant' &&
    textFromMessage(lastMessage).length > 0

  // Show the pipeline block while the model is working but before answer text arrives.
  const showPipeline = isBusy && !lastIsStreamingAssistant

  return (
    <ChatContainerRoot className="relative flex-1">
      <ChatContainerContent className="mx-auto w-full max-w-3xl gap-7 px-4 py-8 sm:px-6">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-7 py-12 text-center">
            <div className="max-w-lg space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Research, with the source attached
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                What would you like to uncover?
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                Ask a question across SEC filings. Each answer includes citations to the documents
                behind it.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {EXAMPLE_QUESTIONS.map((question) => (
                <PromptSuggestion
                  key={question}
                  size="sm"
                  className="rounded-full border-border/80 bg-white/75 px-3.5 text-xs shadow-sm hover:border-primary/25 hover:bg-white"
                  onClick={() => onSendSuggestion(question)}
                >
                  {question}
                </PromptSuggestion>
              ))}
            </div>
          </div>
        ) : null}

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            selectedCitationIndex={selectedCitationIndex}
            onSelectCitation={onSelectCitation}
            isStreaming={message === lastMessage && lastIsStreamingAssistant}
          />
        ))}

        {showPipeline ? (
          <PipelineStatus
            isSubmitted={status === 'submitted'}
            pipelineStatus={pipelineStatus}
          />
        ) : null}
      </ChatContainerContent>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <div className="pointer-events-auto">
          <ScrollButton />
        </div>
      </div>
    </ChatContainerRoot>
  )
}

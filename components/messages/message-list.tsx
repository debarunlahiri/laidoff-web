import InfiniteScroll from "@/components/ui/infinite-scroll";
import { useMessageScroll } from "@/hooks/use-message-scroll";
import MessageBubble from "./message-bubble";
import TypingIndicator from "./typing-indicator";
import type { ActiveConversation } from "./types";
import { SkeletonLines } from "@/components/ui/skeleton";

export default function MessageList({
  conversation,
  scrollKey,
  loading,
  error,
  hasMore,
  typing,
  onLoadOlder,
}: {
  conversation: ActiveConversation;
  scrollKey: unknown;
  loading: boolean;
  error: string;
  hasMore: boolean;
  typing: boolean;
  onLoadOlder: () => void;
}) {
  const { ref, onScroll } = useMessageScroll({
    conversationId: conversation.id,
    firstMessageId: conversation.messages[0]?.id,
    lastMessageId: conversation.messages.at(-1)?.id,
    messageCount: conversation.messages.length,
    revealKey: scrollKey,
    typing,
  });

  return (
    <div
      className="message-history"
      ref={ref}
      onScroll={onScroll}
      role="log"
      aria-label={`Conversation with ${conversation.name}`}
      aria-live="polite"
      tabIndex={0}
    >
      {hasMore && (
        <InfiniteScroll
          hasMore={hasMore}
          loading={loading}
          error={error}
          itemCount={conversation.messages.length}
          onLoadMore={onLoadOlder}
          label="Loading earlier messages…"
          rootMargin="80px 0px 0px"
        />
      )}
      {loading && !conversation.messages.length && (
        <SkeletonLines lines={3} label="Loading messages" />
      )}
      {conversation.messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          conversationId={conversation.id}
        />
      ))}
      {typing && <TypingIndicator name={conversation.name} />}
    </div>
  );
}

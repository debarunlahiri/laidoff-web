"use client";

import { useLayoutEffect, useRef } from "react";

type ScrollState = {
  conversationId: string;
  firstMessageId?: string;
  height: number;
  atBottom: boolean;
  revealKey: unknown;
};

// Prepending history keeps the current messages in place. New messages follow
// the bottom only when the reader is already there or opens the conversation.
export function useMessageScroll({
  conversationId,
  firstMessageId,
  lastMessageId,
  messageCount,
  revealKey,
  typing,
}: {
  conversationId: string;
  firstMessageId?: string;
  lastMessageId?: string;
  messageCount: number;
  revealKey: unknown;
  typing: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef<ScrollState | null>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const before = previous.current;
    if (
      !before ||
      before.conversationId !== conversationId ||
      before.revealKey !== revealKey ||
      !before.firstMessageId
    ) {
      element.scrollTop = element.scrollHeight;
    } else if (firstMessageId !== before.firstMessageId) {
      element.scrollTop += element.scrollHeight - before.height;
    } else if (before.atBottom) {
      element.scrollTop = element.scrollHeight;
    }
    previous.current = {
      conversationId,
      firstMessageId,
      height: element.scrollHeight,
      atBottom:
        element.scrollHeight - element.scrollTop - element.clientHeight < 64,
      revealKey,
    };
  }, [
    conversationId,
    firstMessageId,
    lastMessageId,
    messageCount,
    revealKey,
    typing,
  ]);

  function onScroll() {
    const element = ref.current;
    if (!element || !previous.current) return;
    previous.current.height = element.scrollHeight;
    previous.current.atBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight < 64;
  }

  return { ref, onScroll };
}

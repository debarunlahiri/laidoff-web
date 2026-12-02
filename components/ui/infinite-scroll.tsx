"use client";

import { useEffect, useRef } from "react";
import { LoaderCircle, RefreshCw } from "lucide-react";

type InfiniteScrollProps = {
  hasMore: boolean;
  loading: boolean;
  error?: string;
  itemCount: number;
  onLoadMore: () => void | Promise<void>;
  label?: string;
  rootMargin?: string;
};

function scrollContainer(element: HTMLElement) {
  let parent = element.parentElement;
  while (parent && parent !== document.body) {
    if (/(auto|scroll)/.test(window.getComputedStyle(parent).overflowY)) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
}

export default function InfiniteScroll({
  hasMore,
  loading,
  error = "",
  itemCount,
  onLoadMore,
  label = "Loading more…",
  rootMargin = "240px 0px",
}: InfiniteScrollProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const loadMore = useRef(onLoadMore);

  useEffect(() => {
    loadMore.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const element = sentinel.current;
    if (!element || !hasMore || loading || error) return;

    let requested = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (requested || !entries.some((entry) => entry.isIntersecting)) return;
        // One request per observation, even if multiple entries are queued.
        requested = true;
        observer.disconnect();
        void loadMore.current();
      },
      { root: scrollContainer(element), rootMargin },
    );
    observer.observe(element);
    return () => {
      requested = true;
      observer.disconnect();
    };
  }, [hasMore, loading, error, itemCount, rootMargin]);

  if (!hasMore) return null;

  return (
    <div ref={sentinel} className="infinite-scroll" aria-busy={loading}>
      {loading ? (
        <span className="infinite-scroll-status" role="status">
          <LoaderCircle
            size={17}
            className="infinite-scroll-spinner"
            aria-hidden="true"
          />
          {label}
        </span>
      ) : error ? (
        <button
          type="button"
          className="text-button"
          onClick={() => void loadMore.current()}
        >
          <RefreshCw size={15} aria-hidden="true" />
          Retry loading
        </button>
      ) : null}
    </div>
  );
}

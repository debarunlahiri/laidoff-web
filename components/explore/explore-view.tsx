"use client";
import InfiniteScroll from "@/components/ui/infinite-scroll";
import PillTabs from "@/components/ui/pill-tabs";
import PostCard from "@/components/feed/post-card";
import { usePlatform } from "@/providers/platform-provider";
import { Search } from "lucide-react";

export default function ExploreView() {
  const {
    visiblePosts,
    search,
    exploreTopic: selectedTopic,
    setExploreTopic: setSelectedTopic,
    feedLoading,
    feedError,
    feedHasMore,
    loadMorePosts,
    postTopics,
  } = usePlatform();

  return (
    <>
      <div className="section-bar">
        <h2>Discover a conversation</h2>
      </div>
      <PillTabs
        label="Conversation topics"
        items={["All", ...postTopics].map((topic) => ({
          key: topic,
          label: topic,
        }))}
        active={selectedTopic}
        onChange={setSelectedTopic}
      />
      <div className="section-bar">
        <h2>
          {search ? `Results for “${search}”` : "From across the community"}
        </h2>
      </div>
      {visiblePosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
      {feedLoading && <p role="status">Loading conversations…</p>}
      {feedError && <p role="alert">{feedError}</p>}
      {feedHasMore && (
        <InfiniteScroll
          hasMore={feedHasMore}
          loading={feedLoading}
          error={feedError}
          itemCount={visiblePosts.length}
          onLoadMore={loadMorePosts}
          label="Loading posts…"
        />
      )}
      {!feedLoading && !feedError && visiblePosts.length === 0 && (
        <div className="empty card">
          <Search size={28} />
          <h3>No matches yet</h3>
          <p>Try a different search or conversation topic.</p>
        </div>
      )}
    </>
  );
}

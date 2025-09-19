"use client";

import { useEffect, useRef, useState } from "react";
import Card from "@/components/common/Card";
import { useFetch } from "@/hooks/useFetch";
import type { Post } from "@/types/global";
import Link from "next/link";

export default function PostsPage() {
  const [page, setPage] = useState(1);
  const loaderRef = useRef<HTMLDivElement>(null);
  const {
    data: posts,
    loading,
    error,
  } = useFetch<Post[]>(`/posts?_limit=20&_page=${page}`);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (posts) {
      setAllPosts((prev) => [...prev, ...posts]);
      setHasMore(posts.length === 20);
      if (initialLoading) setInitialLoading(false);
    }
  }, [posts, initialLoading]);

  useEffect(() => {
    if (!hasMore || loading) return;
    const handleScroll = () => {
      if (!loaderRef.current) return;
      const { top } = loaderRef.current.getBoundingClientRect();
      if (top < window.innerHeight) {
        setPage((p) => p + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasMore, loading]);

  return (
    <div className="p-8 flex-1">
      <h1 className="text-2xl font-bold mb-6">Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialLoading
          ? [...Array(15)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-300 animate-pulse rounded-xl h-32"
                style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}
              />
            ))
          : allPosts.map((post) => (
              <Link key={post.id} href={`/posts/${post.id}`}>
                <Card className="h-full">
                  <h2 className="font-semibold text-xl text-gray-900 mb-3 tracking-tight">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base line-clamp-3">
                    {post.body}
                  </p>
                </Card>
              </Link>
            ))}
        <div ref={loaderRef} />
        {loading && !initialLoading && (
          <div className="col-span-full flex justify-center py-4">
            <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></span>
          </div>
        )}
        {!hasMore && (
          <div className="col-span-full text-center text-gray-400 py-4">
            No more posts
          </div>
        )}
        {error && (
          <div className="col-span-full text-red-500">Error: {error}</div>
        )}
      </div>
    </div>
  );
}

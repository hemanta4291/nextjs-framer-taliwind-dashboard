"use client";

import { useFetch } from "@/hooks/useFetch";
import type { Post } from "@/types/global";
import { useParams } from "next/navigation";

export default function PostDetailPage() {
  const params = useParams();
  const postId = params?.id;
  const { data: post, loading, error } = useFetch<Post>(`/posts/${postId}`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;
  if (!post) return <div>Post not found.</div>;

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700 mb-6 whitespace-pre-line">{post.body}</p>
      <div className="text-sm text-gray-500">
        Post ID: {post.id} | User ID: {post.userId}
      </div>
    </div>
  );
}

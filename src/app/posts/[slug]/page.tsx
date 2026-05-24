'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import type { Post } from '@/data/posts';

export default function PostPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug; // 客户端组件中 useParams 的返回值不是 Promise，直接取即可
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/posts/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error('文章不存在');
        return res.json();
      })
      .then((data: Post) => {
        setPost(data);
        setLoading(false);
      })
      .catch(() => {
        setPost(null);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <main className="max-w-2xl mx-auto mt-20 text-center">
        <div className="text-gray-500">加载中...</div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="max-w-2xl mx-auto mt-20 text-center">
        <h1 className="text-2xl font-bold mb-4">文章不存在</h1>
        <Link href="/" className="text-blue-600 hover:underline">
          返回首页
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto mt-20">
      <Link
        href="/"
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← 返回
      </Link>
      <article>
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-500 text-sm mb-8">{post.date}</p>
        <div className="prose lg:prose-xl">{post.content}</div>
      </article>
    </main>
  );
}
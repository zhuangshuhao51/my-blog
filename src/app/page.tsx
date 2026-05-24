'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { Post } from '@/data/posts';

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data: Post[]) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('获取文章失败:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="max-w-2xl mx-auto mt-20 text-center">
        <div className="text-gray-500">加载中...</div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto mt-20">
      <h1 className="text-4xl font-bold mb-12 text-center">我的博客</h1>
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug} className="border-b pb-4">
            <Link
              href={`/posts/${post.slug}`}
              className="text-2xl font-semibold text-blue-600 hover:underline"
            >
              {post.title}
            </Link>
            <p className="text-gray-500 text-sm mt-1">{post.date}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
// src/app/api/posts/[slug]/route.ts
import { NextResponse } from 'next/server';
import { getPostBySlug } from '@/data/posts';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;   // Next.js 16 中 params 必须是 Promise，需要 await
  const post = getPostBySlug(slug);

  if (!post) {
    return NextResponse.json(
      { message: '文章不存在' },
      { status: 404 }
    );
  }

  return NextResponse.json(post);
}
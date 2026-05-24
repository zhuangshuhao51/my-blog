// src/data/posts.ts

export interface Post {
    slug: string;
    title: string;
    content: string;
    date: string;
  }
  
  const posts: Post[] = [
    {
      slug: 'hello-world',
      title: 'Hello World',
      content: '这是我的第一篇博客文章。Next.js 让全栈开发变得超简单。',
      date: '2026-05-20',
    },
    {
      slug: 'learn-nextjs',
      title: '学习 Next.js',
      content:
        'Next.js 基于 React，支持服务端渲染、静态生成和 API 路由。',
      date: '2026-05-21',
    },
    {
      slug: 'deploy-to-vercel',
      title: '部署到 Vercel',
      content:
        'Vercel 是 Next.js 的娘家，推代码就自动部署，真正的前端 DevOps。',
      date: '2026-05-22',
    },
  ];
  
  export function getAllPosts(): Post[] {
    return posts;
  }
  
  export function getPostBySlug(slug: string): Post | undefined {
    return posts.find((post) => post.slug === slug);
  }
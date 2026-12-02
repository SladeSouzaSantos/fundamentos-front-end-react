import { Suspense } from 'react'

import Link from 'next/link';

import { PostType } from '@/app/types';
import Posts from '@/components/nivel-3/Posts'

const getPosts = async () => {
  const response = await fetch('https://api.vercel.app/blog');

  const posts: PostType[] = await response.json();

  return posts;
}

export default function Page() {
  // Don't await the data fetching function
  const posts = getPosts()

  return (
    <>
      <Link className="text-blue-500 hover:underline" href="/nivel-3">Voltar</Link>
      <Suspense fallback={<div>Loading...</div>}>
        <Posts posts={posts} />
      </Suspense>
    </>
  )
}
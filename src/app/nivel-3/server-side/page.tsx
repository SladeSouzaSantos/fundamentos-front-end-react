import Link from "next/link"

import { PostType } from "@/app/types"

export default async function Page() {
    const data = await fetch('https://api.vercel.app/blog')

    const posts: PostType[] = await data.json()

    console.log(posts[0])

    return (
        <ul>
            <Link className="text-blue-500 hover:underline" href="/nivel-3">Voltar</Link>
            {posts.map((post) => (
                <li key={post.id}>{post.title}</li>
            ))}
        </ul>
    )
}
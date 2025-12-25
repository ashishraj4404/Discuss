import React from 'react'
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { PostWithData } from '@/lib/query/post'
import { fetchPostsByTopicSlug } from '@/lib/query/post';
import Link from 'next/link';

type PostListProps = {
    fetchData: () => Promise<PostWithData[]>
}

const PostList = async ({fetchData} : PostListProps) => {
    const posts = await fetchData();
     
    // console.log(posts);
    

  return (
    <div className='flex flex-col gap-2'>
        {
            posts.map((post) => (
                <Link href={`/topics/${post.topicId.slug}/posts/${post._id}`} key={post._id}>
                <Card>
                    <CardHeader>
                        <CardTitle>{post.title}</CardTitle>
                        <CardDescription className='flex items-center justify-between'>
                            <h1>By {post.userId.name}</h1>
                            <h1>{post._count.comments} comments</h1>
                        </CardDescription>
                    </CardHeader>
                </Card>
                </Link>
            ))
        }
    </div>
  )
}

export default PostList
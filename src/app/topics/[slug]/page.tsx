import PostList from "@/components/posts/post-list";
import PostCreateForm from "@/components/posts/PostCreateForm";
import { Button } from "@/components/ui/button";
import { fetchPostsByTopicSlug } from "@/lib/query/post";

export default async function TopicShowPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      <div className="col-span-3">
        <h1 className="text-xl font-bold mb-3">{slug}</h1>
        <PostList fetchData={() => fetchPostsByTopicSlug(slug)}/>
      </div>
      <div>
        <PostCreateForm slug={slug} />
      </div>
    </div>
  );
}

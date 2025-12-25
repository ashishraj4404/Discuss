import PostShow from "@/components/posts/post-show";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronFirst } from "lucide-react";
import CommentCreateForm from "@/components/comments/comment-create-form";
import CommentList from "@/components/comments/comment-list";
import { Suspense } from "react";
const PostShowPage = async ({params} :  {params : Promise<{slug : string ; postId : string}>}) => {
  const {slug, postId} = (await params);
  return (
    <div>
      <Link href={`/topics/${slug}`}>
        <Button variant={"link"}>
          <ChevronFirst/>
          Back to {slug}
        </Button>

      </Link>
      <PostShow postId={postId}/>
      <CommentCreateForm postId={postId} startOpen/>
      <Suspense fallback={"Loading......"}>
      <CommentList postId={postId}/>
      </Suspense>
    </div>
  )
};

export default PostShowPage

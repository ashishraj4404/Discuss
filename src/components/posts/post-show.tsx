import connectDb from "@/lib/mongoose";
import { Post } from "@/models/posts";
import { notFound } from "next/navigation";

const PostShow = async ({postId} : {postId  :string}) => {
    connectDb();
    const post = await Post.findById(postId);
    if(!post) return notFound();

  return (
    <div>
      <h1 className="font-bold my-2 text-2xl">{post.title}</h1>
      <p className="border rounded p-4">{post.content}</p>
    </div>
  )
};

export default PostShow

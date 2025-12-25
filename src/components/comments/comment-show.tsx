import { fetchCommentByPostId } from "@/lib/query/comment";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import CommentCreateForm from "./comment-create-form";

type CommentShowProps = {
  postId : string,
  commentId : string,
}

const CommentShow = async ({postId , commentId } : CommentShowProps) => {
  const  comments = await fetchCommentByPostId(postId);
  const comment = comments.find((c) => c._id.toString() === commentId.toString());
  if(!comment) return null;
  const children = comments.filter((c) => c.parentId?.toString() === commentId.toString());
  return (
    <div className="m-4 p-4 border">
      <div className="flex gap-3">
        <Avatar>
          <AvatarImage src={comment.userId.image || ""} className="h-10 rounded-full"/>
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className=" w-full">
          <p className="text-gray-500 text-sm font-medium">{comment.userId.name}</p>
          <p className="text-gray-800">{comment.content}</p>
          <CommentCreateForm postId={comment.postId.toString()} parentId={comment._id.toString()} />
        </div>
      </div>
      {
        children.map((comment) => (
          <CommentShow key={comment._id} postId={postId} commentId={comment._id} />
        ))
      }
    </div>
  )
};

export default CommentShow

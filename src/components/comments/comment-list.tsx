import { fetchCommentByPostId } from "@/lib/query/comment";
import CommentShow from "./comment-show";

const CommentList = async ({postId} : {postId : string}) => {
  const comments = await fetchCommentByPostId(postId); 
  const topLevelComments = comments.filter((comment) => !comment.parentId)
  // console.log(topLevelComments);

  return (
    <div>
      <h1 className="font-bold text-lg">All {comments.length} comments</h1>
      {
        topLevelComments.map((comment) => (
          <CommentShow key={comment._id} postId={comment.postId} commentId={comment._id} />
        ))
      }
    </div>
  )
};

export default CommentList

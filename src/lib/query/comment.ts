import { Comment } from "@/models/comments";
import connectDb from "../mongoose";
import "@/models/users";
import { cache } from "react";

export type CommentWithAuthor = {
  _id: string;
  content: string;
  postId: string;
  parentId?: string;
  userId: {
    name: string | null;
    image: string | null;
  };
};

export const fetchCommentByPostId = cache( async (
  postId: string
): Promise<CommentWithAuthor[]> => {
  await connectDb();
  return Comment.find({ postId: postId })
    .populate("userId", "name image")
    .lean();
});

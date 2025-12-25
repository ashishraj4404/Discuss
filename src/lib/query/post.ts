import connectDb from "@/lib/mongoose";
import { Topic } from "@/models/topics";
import { Post } from "@/models/posts";
import { Comment } from "@/models/comments";
import "@/models/users";

export type PostWithData = {
  _id: string;
  title: string;
  content: string;

  topicId: {
    slug: string;
  };

  userId: {
    name: string;
  };

  _count: {
    comments: number;
  };
};

export async function fetchPostsByTopicSlug(slug: string) : Promise<PostWithData[]> {
  await connectDb();

  // 1️⃣ Find topic by slug
  const topic = await Topic.findOne({ slug });

  if (!topic) {
    return [];
  }

  // 2️⃣ Find posts for that topic
  const posts = await Post.find({ topicId: topic._id })
    .populate("userId", "name") // user: { name }
    .populate("topicId", "slug") // topic: { slug }
    .sort({ createdAt: -1 })
    .lean(); // important for performance

  // 3️⃣ Add comments count (like Prisma _count)
  const postsWithCounts = await Promise.all(
    posts.map(async (post) => {
      const commentsCount = await Comment.countDocuments({
        postId: post._id,
      });

      return {
        ...post,
        _count: {
          comments: commentsCount,
        },
      };
    })
  );
  return postsWithCounts;
}

export const fetchRecentPosts = async() : Promise<PostWithData[]> => {
    await connectDb();
    const posts = await Post.find().populate("userId", "name") // user: { name }
    .populate("topicId", "slug").lean();
     const postsWithCounts = await Promise.all(
    posts.map(async (post) => {
      const commentsCount = await Comment.countDocuments({
        postId: post._id,
      });

      return {
        ...post,
        _count: {
          comments: commentsCount,
        },
      };
    })
  );
  return postsWithCounts;

}

export const fetchPostBySearch = async (term: string) : Promise<PostWithData[]> => {
  await connectDb();
  const posts = await Post.find({
  $or: [
    { title: { $regex: term, $options: "i" } },
    { content: { $regex: term, $options: "i" } }
  ]
})
.populate("topicId", "slug")
.populate("userId", "name")
.lean();
   const postsWithCounts = await Promise.all(
    posts.map(async (post) => {
      const commentsCount = await Comment.countDocuments({
        postId: post._id,
      });

      return {
        ...post,
        _count: {
          comments: commentsCount,
        },
      };
    })
  );
  return postsWithCounts;


}

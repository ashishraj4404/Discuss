"use server";
import { z } from "zod";
import { auth } from "@/auth";
import { Post } from "@/models/posts";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import connectDb from "@/lib/mongoose";
import { Topic } from "@/models/topics";

const createTopicSchema = z.object({
  title: z
    .string()
    .min(3),
  content: z.string().min(10),
});

type CreatePostFormState = {
  errors: {
    title?: string[];
    content?: string[];
    formError?: string[];
  };
};

export const createPosts = async (
    slug : string,
  prevState: CreatePostFormState,
  formData: FormData
): Promise<CreatePostFormState> => {
  const result = createTopicSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }
  const session = await auth();
  if (!session || !session.user) {
    return {
      errors: {
        formError: ["You have to login first"],
      },
    };
  }
  connectDb();
  const topic = await Topic.findOne({slug : slug});
  if(!topic){
        return {
            errors:{
                formError:['Topic not found']
            }
        }
    }
  let post;
  try {
    post = await Post.create({
      title: result.data.title,
      content: result.data.content,
      userId : session.user.id,
      topicId : topic._id,
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return {
        errors: {
          formError: [error.message],
        },
      };
    } else {
      return {
        errors: {
          formError: ["Something went wrong."],
        },
      };
    }
  }
  revalidatePath(`/topics/${slug}`);
  redirect(`/topics/${slug}/posts/${post._id}`);
};

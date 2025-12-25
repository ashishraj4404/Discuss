"use client";
import { useActionState, useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { createComment } from "@/actions/create-comments";
import { Loader2 } from "lucide-react";

type CommentCreateFormProps = {
  postId: string;
  parentId?: string;
  startOpen?: boolean;
};

const CommentCreateForm = ({
  postId,
  parentId,
  startOpen,
}: CommentCreateFormProps) => {
  const [open, setOpen] = useState(startOpen);
  const [formState, action, isPending] = useActionState(
    createComment.bind(null, { postId, parentId }),
    { errors: {} }
  );
  return (
    <div className="space-y-2">
      <Button variant={"link"} onClick={() => setOpen(!open)}>
        Reply
      </Button>
      {open && (
        <form action={action}>
          <Textarea
            name="content"
            placeholder="Write a comment..."
            className="bg-gray-100 h-20 w-full"
          />
          {formState.errors.content && (
            <p className="text-red-600 text-sm">{formState.errors.content}</p>
          )}
          {formState.errors.formError && (
            <div className="bg-red-200 border border-red-600 text-sm p-2 rounded">
              {formState.errors.formError}
            </div>
          )}
          
          <Button disabled={isPending} variant={"outline"} type="submit">
            {
            isPending? 
            <>
            <Loader2/>
            Please wait
            </>
            : "Save"
          }
          </Button>
        </form>
      )}
    </div>
  );
};

export default CommentCreateForm;

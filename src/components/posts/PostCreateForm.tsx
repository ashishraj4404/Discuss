"use client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "../ui/textarea"
import { useActionState } from "react"
import { createPosts } from "@/actions/create-posts"

export function PostCreateForm({slug} : {slug : string}) {
    const [formState, action] = useActionState(createPosts.bind(null,slug), {errors : {}});
  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button>New Post</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
            <form action={action}>
          <DialogHeader>
            <DialogTitle>Create a new post</DialogTitle>
            <DialogDescription>
              Write a new post. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 mt-3">
            <div className="grid gap-3">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title"/>
            </div>
            {formState.errors.title && <p className="text-sm text-red-600">{formState.errors.title}</p>}
            <div className="grid gap-3">
              <Label htmlFor="content">Content</Label>
              <Textarea id="content" name="content" />
            </div>
            {formState.errors.content && <p className="text-sm text-red-600">{formState.errors.content}</p>}
            {formState.errors.formError && <div className="border border-red-600 bg-red-200 p-2 rounded">{formState.errors.formError}</div>}

          </div>
          <DialogFooter className="mt-5">
            <Button type="submit" className="w-full">Save changes</Button>
          </DialogFooter>
          </form>
        </DialogContent>
    </Dialog>
  )
}
export default PostCreateForm;

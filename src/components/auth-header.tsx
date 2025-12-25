"use client";
import { useSession } from "next-auth/react";
import React from "react";
import { Button } from "./ui/button";
import { signIn } from "@/actions/sign-in";
import { signOut } from "@/actions/sign-out";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { LogOut } from "lucide-react";

const AuthHeader = () => {
  const session = useSession();
  if (session.status === "loading") return null;
  let authContent: React.ReactNode;
  if (session.data?.user) {
    authContent = (
      <Popover>
        <PopoverTrigger>
          <Avatar>
            <AvatarImage
              src={session.data.user.image || ""}
              className="h-10 rounded-full"
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </PopoverTrigger>
        <PopoverContent>
          <form action={signOut}>
            <Button type="submit">
              <LogOut />
              Sign Out
            </Button>
          </form>
        </PopoverContent>
      </Popover>
    );
  } else {
    authContent = (
      <>
        <form action={signIn}>
          <Button variant={"outline"} type="submit">
            Sign In
          </Button>
        </form>
        <form action={signIn}>
          <Button type="submit">Sign Up</Button>
        </form>
      </>
    );
  }

  return authContent;
};

export default AuthHeader;

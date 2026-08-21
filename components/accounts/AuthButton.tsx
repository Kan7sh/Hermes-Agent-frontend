"use client";

import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Key, LogOut, Palette } from "lucide-react";
import { cn } from "../../lib/utils";
import { useSession, signOut } from "next-auth/react";
import { Session } from "next-auth";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { User } from "@/helper/getUserData";

const UserAvatar = ({
  user,
  className,
}: {
  user: {
    image: string | null | undefined;
    email?: string | null;
  };
  className?: string;
}) => {
  const [imgUrl, setImgUrl] = useState<string>("");

  useEffect(() => {
    if (user?.image) setImgUrl(user.image);
  }, [user]);

  return (
    <Avatar className={cn(className)}>
      <AvatarImage alt="avatar" src={imgUrl} />
      <AvatarFallback>
        {user?.email?.match(/^([^@]+)/)?.[1]?.[0]?.toUpperCase() ?? "N"}
      </AvatarFallback>
    </Avatar>
  );
};

export const AuthButton = ({
  user,
}: {
  user: User | null;
}) => {





 const signOut = async()=>{

           try{
           const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,{
                method:'GET',
                credentials:'include',
                headers:{
                    "Content-Type":"application/json"
                }
            });

            if(res.ok){
              window.location.href = "/login";
              localStorage.clear();

            }else{
                console.error("Not authenticated");
            }
           }catch(error){
                console.log("Failed to fetch user",error);
           } finally{
           }
        };


  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button">
          <UserAvatar
            user={{
              email: user?.email,
              image: user?.image,
            }}
            className="h-8 w-8 bg-muted-foreground/20 text-primary"
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="flex ml-4 z-[1000000] flex-col gap-1 w-64 text-sm"
      >
        <div className="flex items-center p-2 gap-2">
          <UserAvatar
            user={{
              email: user?.email,
              image: user?.image,
            }}
            className="w-10 h-10 bg-muted-foreground/20 text-primary"
          />

          <div className="flex flex-col gap-1">
            <span className="font-bold">
              {user?.name}
            </span>

            <span className="flex items-center gap-2 text-xs">
              { user?.email}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 p-2 py-1 rounded-md hover:bg-muted">
          <div className="flex items-center gap-2">
            <Palette size={16} />
            <span>Theme</span>
          </div>
          <ThemeSwitcher />
        </div>

        <DropdownMenuItem className="cursor-pointer">
          <User size={16} />
          <span>Profile</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer">
          <Key size={16} />
          <span>Account</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="cursor-pointer"
          onClick={() => signOut()}
        >
          <LogOut size={16} />
          <span>Sign out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
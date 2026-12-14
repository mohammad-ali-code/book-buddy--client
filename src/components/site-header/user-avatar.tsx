"use client";

import { useState } from "react";
import Image from "next/image";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getInitials } from "@/lib/initials";
import type { HeaderUser } from "@/types/user";

type UserAvatarProps = {
  user: HeaderUser;
  sizes: string;
  className?: string;
};

const UserAvatar = ({ user, sizes, className }: UserAvatarProps) => {
  const [failed, setFailed] = useState(false);

  return (
    <Avatar className={className}>
      <AvatarFallback className="text-xs">
        {getInitials(user.name)}
      </AvatarFallback>
      {user.image && !failed ? (
        <Image
          src={user.image}
          alt=""
          fill
          sizes={sizes}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : null}
    </Avatar>
  );
};

export { UserAvatar };

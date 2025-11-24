import type { ComponentProps } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export type UserAvatarProps = {
  name: string;
  image: string | null | undefined;
} & ComponentProps<typeof Avatar>;

export function UserAvatar({
  name,
  image,
  className,
  ...props
}: UserAvatarProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("");

  return (
    <Avatar className={cn("size-9", className)} {...props}>
      <AvatarImage
        src={image ?? undefined}
        alt={name}
        className="aspect-square object-cover"
      />
      <AvatarFallback className="aspect-square border object-cover">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}

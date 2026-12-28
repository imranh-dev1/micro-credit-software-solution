import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "cn";

type UserAvatarProps = {
  name: string;
  image?: string | null;
  className?: string;
  fallbackClassName?: string;
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function UserAvatar({
  name,
  image,
  className,
  fallbackClassName,
}: UserAvatarProps) {
  const initials = getInitials(name);

  return (
    <Avatar className={cn("rounded-lg", className)}>
      {image ? <AvatarImage src={image} alt={name} /> : null}
      <AvatarFallback className={cn("rounded-lg", fallbackClassName)}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}

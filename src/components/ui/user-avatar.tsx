// user initials on a tinted plate. the axis color comes from the name, so each person keeps the same color.
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const AXIS_TEXT = ["text-axis-x-fg", "text-axis-y-fg", "text-axis-z-fg"] as const;

// builds up to two initials; visitors and missing names get "VI"
function getInitials(name?: string | null) {
  if (!name || name === "John Doe") return "VI";
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
}

// picks a stable axis color from the name characters
function axisTextFor(name?: string | null) {
  const sum = Array.from(name ?? "").reduce((total, char) => total + char.charCodeAt(0), 0);
  return AXIS_TEXT[sum % AXIS_TEXT.length];
}

type UserAvatarProps = {
  name?: string | null;
  size?: "sm" | "default" | "lg";
  className?: string;
};

function UserAvatar({ name, size = "default", className }: UserAvatarProps) {
  return (
    <Avatar size={size} className={cn("after:hidden", className)}>
      <AvatarFallback className={cn("font-mono text-xs font-medium", axisTextFor(name))}>
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}

export { UserAvatar };

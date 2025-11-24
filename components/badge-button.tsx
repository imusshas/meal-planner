import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import { ComponentProps } from "react";
const badgeVariants = cva(
  "absolute rounded-full flex items-center justify-center text-xs font-medium",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-white",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border bg-background text-foreground",
      },
      size: {
        default: "size-4 -top-1 -right-1",
        sm: "size-3 -top-0.5 -right-0.5 text-[0.6rem]",
        lg: "size-5 -top-1 -right-1",
        icon: "size-5 -top-1 -right-1",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type BadgeButtonButtonProps = {
  badge?: boolean;
} & ComponentProps<typeof Button>;

function BadgeButton({
  badge,
  children,
  className,
  ...props
}: BadgeButtonButtonProps) {
  return (
    <Button {...props} className={cn("relative", className)}>
      {children}
      <span
        className={cn(badgeVariants({ variant: "default" }))}
        hidden={!badge}
      />
    </Button>
  );
}

export { BadgeButton };

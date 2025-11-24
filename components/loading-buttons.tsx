import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { ComponentProps, ReactNode } from "react";

type LoadingButtonProps = {
  children: ReactNode;
  loading: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  loaderIconClassName?: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
} & ComponentProps<"button">;

export function LoadingButton({
  children,
  type,
  onClick,
  loading,
  disabled,
  className,
  loaderIconClassName,
  variant = "default",
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      {...props}
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      variant={variant}
      className={cn("flex items-center justify-center gap-2", className)}
    >
      {loading ? (
        <>
          <Loader2 className={cn("size-5 animate-spin", loaderIconClassName)} />{" "}
          {children}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

export function LoadingIconButton({
  children,
  type,
  onClick,
  loading,
  disabled,
  className,
  loaderIconClassName,
  variant = "outline",
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      {...props}
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      size={"icon"}
      variant={variant}
      className={className}
    >
      {loading ? (
        <Loader2 className={cn("size-5 animate-spin", loaderIconClassName)} />
      ) : (
        children
      )}
    </Button>
  );
}

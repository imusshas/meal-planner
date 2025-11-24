"use client";

import { LoadingButton } from "@/components/loading-buttons";
import { signOut } from "@/src/lib/auth-client";
import { useAppForm } from "@/src/lib/tanstack-form";
import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId } from "react";
import { toast } from "sonner";

export function SignOutButton() {
  const id = useId();
  const router = useRouter();

  const formId = `sign-out-form-${id}`;
  const form = useAppForm({
    onSubmit: async () => {
      const { error } = await signOut();

      if (error) {
        toast.error(error.message ?? "Something went wrong.");
      } else {
        toast.success("Logout successful.");
        router.push("/sign-in");
      }
    },
  });

  return (
    <form
      id={formId}
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="w-full"
    >
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <LoadingButton
            variant="ghost"
            type="submit"
            className="text-destructive hover:text-destructive justify-start gap-2 w-full"
            loading={isSubmitting}
            title="Sign out"
            form={formId}
          >
            <LogOutIcon
              className={`text-destructive size-5 ${isSubmitting && "hidden"}`}
            />
            <span>Sign out</span>
          </LoadingButton>
        )}
      </form.Subscribe>
    </form>
  );
}

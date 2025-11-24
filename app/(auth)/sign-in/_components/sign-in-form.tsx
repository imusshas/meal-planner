"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import Link from "next/link";
import { signIn } from "@/src/lib/auth-client";
import { useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  signInDefaultValues,
  signInSchema,
} from "@/app/(auth)/sign-in/_types/sign-in-schema";
import { useAppForm } from "@/src/lib/tanstack-form";

export function SignInForm() {
  const id = useId();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const formId = `sign-in-form-${id}`;
  const form = useAppForm({
    defaultValues: signInDefaultValues,
    validators: {
      onChange: signInSchema,
      onSubmit: signInSchema,
    },
    onSubmit: async ({ value: { email, password, rememberMe } }) => {
      setError(null);
      const { error } = await signIn.email({ email, password, rememberMe });
      if (error) {
        console.log("Sign in error:", error.message);
        setError(error.message ?? "Something went wrong.");
      } else {
        toast.success("Sign in successful.");
        router.push(redirect ?? "/client");
      }
    },
  });

  return (
    <Card className="w-full sm:max-w-md">
      <CardContent>
        <CardHeader>
          <CardTitle>Meal Planner</CardTitle>
          <CardDescription>Sign in to continue.</CardDescription>
        </CardHeader>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="px-6 py-3"
        >
          <FieldGroup>
            <form.AppField name="email">
              {(field) => (
                <field.FormInput
                  type="email"
                  label="Email"
                  placeholder="no-reply@example.com"
                />
              )}
            </form.AppField>

            <form.AppField name="password">
              {(field) => <field.FormPasswordInput label="Password" />}
            </form.AppField>

            <form.AppField name="rememberMe">
              {(field) => <field.FormCheckbox label="Remember me" />}
            </form.AppField>
          </FieldGroup>
        </form>
        <CardFooter className="flex flex-col gap-3">
          <Field className="text-center">
            <p className="text-destructive text-sm">{error}</p>
            <form.AppForm>
              <form.FormButton formId={formId} label="Sign In" />
            </form.AppForm>
          </Field>

          <p className="text-sm">
            New in meal planner?&nbsp;&nbsp;
            <Link
              href={"/sign-up"}
              className="text-primary hover:underline"
            >
              Sign up
            </Link>
          </p>
        </CardFooter>
      </CardContent>
    </Card>
  );
}

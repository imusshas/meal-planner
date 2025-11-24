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
import { signUp } from "@/src/lib/auth-client";
import { useId, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import {
  signupDefaultValues,
  signUpSchema,
} from "@/app/(auth)/sign-up/_types/sign-up-schema";
import { useAppForm } from "@/src/lib/tanstack-form";

export function SignUpForm() {
  const id = useId();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const formId = `sign-up-form-${id}`;
  const form = useAppForm({
    defaultValues: signupDefaultValues,
    validators: {
      onChange: signUpSchema,
      onSubmit: signUpSchema,
    },
    onSubmit: async ({ value: { email, password, name } }) => {
      setError(null);
      const { error } = await signUp.email({
        name,
        email,
        password,
        callbackURL: "/email-verified",
      });

      if (error) {
        setError(error.message ?? "Something went wrong.");
      } else {
        toast.success("Sign up successful.");
        router.push("/client");
      }
    },
  });

  return (
    <Card className="w-full sm:max-w-md">
      <CardContent>
        <CardHeader>
          <CardTitle>Meal Planner</CardTitle>
          <CardDescription>Sign up and plan your meals.</CardDescription>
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
            <form.AppField name="name">
              {(field) => (
                <field.FormInput
                  type={"text"}
                  label="Full Name"
                  placeholder="John Doe"
                />
              )}
            </form.AppField>

            <form.AppField name="email">
              {(field) => (
                <field.FormInput
                  type={"email"}
                  label="Email"
                  placeholder="no-reply@example.com"
                />
              )}
            </form.AppField>

            <form.AppField name="password">
              {(field) => <field.FormPasswordInput label="Password" />}
            </form.AppField>

            <form.AppField name="confirmPassword">
              {(field) => <field.FormPasswordInput label="Confirm Password" />}
            </form.AppField>
          </FieldGroup>
        </form>
        <CardFooter className="flex flex-col gap-3">
          <Field className="text-center">
            <p className="text-destructive text-sm">{error}</p>
            <form.AppForm>
              <form.FormButton formId={formId} label="Sign Up" />
            </form.AppForm>
          </Field>
          <p className="text-sm">
            Already have an account?&nbsp;&nbsp;
            <Link
              href={"/sign-in"}
              className="text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </CardContent>
    </Card>
  );
}

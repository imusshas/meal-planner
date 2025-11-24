"use client";

import { PasswordInput } from "@/components/password-input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { useFieldContext } from "@/src/lib/tanstack-form";
import { ComponentProps } from "react";

type PasswordInputProps = {
  label?: string;
  containerClassName?: string;
} & Omit<ComponentProps<"input">, "type" | "placeholder">;

function FormPasswordInput({
  label,
  containerClassName,
  className,
  ...props
}: PasswordInputProps) {
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
  return (
    <Field data-invalid={isInvalid} className={containerClassName}>
      <FieldLabel htmlFor={field.name} hidden={!label}>
        {label}
      </FieldLabel>
      <PasswordInput
        {...props}
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        className={className}
        onChange={(e) => field.handleChange(e.target.value)}
        onPaste={(e) => field.handleChange(e.currentTarget.value)}
        aria-invalid={isInvalid}
        placeholder="••••••••"
        autoComplete="off"
        data-slot="input"
      />
      <FieldError errors={field.state.meta.errors} />
    </Field>
  );
}

export { FormPasswordInput };

"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useFieldContext } from "@/src/lib/tanstack-form";
import { ComponentProps } from "react";

type InputProps = {
  type: Omit<ComponentProps<"input">["type"], "password" | "checkbox">;
  label?: string;
  containerClassName?: string;
  hideError?: boolean;
} & ComponentProps<"input">;

function FormInput({
  type,
  label,
  containerClassName,
  className,
  placeholder,
  hideError = false,
  ...props
}: InputProps) {
  const field = useFieldContext<string | number>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
  return (
    <Field data-invalid={isInvalid} className={containerClassName}>
      <FieldLabel htmlFor={field.name} hidden={!label}>
        {label}
      </FieldLabel>
      <Input
        {...props}
        type={type}
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        className={className}
        onChange={(e) => field.handleChange(e.target.value)}
        onPaste={(e) => field.handleChange(e.currentTarget.value)}
        aria-invalid={isInvalid}
        placeholder={placeholder}
        autoComplete="off"
        data-slot="input"
      />
      <FieldError errors={field.state.meta.errors} hidden={hideError} />
    </Field>
  );
}

export { FormInput };

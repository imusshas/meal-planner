"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Checkbox } from "@/components/ui/checkbox";
import { useFieldContext } from "@/src/lib/tanstack-form";
import { cn } from "@/lib/utils";

type CheckboxProps = {
  label?: string;
  labelFirst?: boolean;
  containerClassName?: string;
  hideError?: boolean;
  className?: string;
};

function FormCheckbox({
  label,
  containerClassName,
  className,
  labelFirst = false,
  hideError = false,
}: CheckboxProps) {
  const field = useFieldContext<boolean>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
  return (
    <Field
      data-invalid={isInvalid}
      className={cn("w-fit", containerClassName)}
      orientation={"horizontal"}
    >
      <FieldLabel htmlFor={field.name} hidden={!label || !labelFirst}>
        {label}
      </FieldLabel>
      <Checkbox
        id={field.name}
        name={field.name}
        type="button"
        checked={field.state.value}
        onCheckedChange={(checked) => {
          field.handleChange(checked === true);
        }}
        onBlur={field.handleBlur}
        className={className}
        aria-invalid={isInvalid}
        data-slot="input"
      />
      <FieldLabel htmlFor={field.name} hidden={!label || labelFirst}>
        {label}
      </FieldLabel>
      <FieldError errors={field.state.meta.errors} hidden={hideError} />
    </Field>
  );
}

export { FormCheckbox };

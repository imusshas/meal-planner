"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFieldContext } from "@/src/lib/tanstack-form";

type SelectProps = {
  label: string;
  containerClassName?: string;
  selectees?: { label: string; value: string | number }[];
  className?: string;
};

function FormSelect({
  label,
  selectees,
  className,
  containerClassName,
}: SelectProps) {
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  if (!selectees) {
    return null;
  }

  return (
    <Field data-invalid={isInvalid} className={containerClassName}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Select
        name={field.name}
        value={field.state.value}
        onValueChange={field.handleChange}
      >
        <SelectTrigger id={field.name} aria-invalid={isInvalid}>
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent position="item-aligned" className={className}>
          {selectees.map((selectee) => (
            <SelectItem key={selectee.value} value={String(selectee.value)}>
              {selectee.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError errors={field.state.meta.errors} />
    </Field>
  );
}

export { FormSelect };

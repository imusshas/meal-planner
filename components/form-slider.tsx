"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { useFieldContext } from "@/src/lib/tanstack-form";
import { ComponentProps } from "react";

type SliderProps = {
  label?: string;
  minStepsBetweenThumbs?: number;
  containerClassName?: string;
} & ComponentProps<typeof Slider>;

function FormSlider({
  className,
  label = "Price Range",
  defaultValue,
  containerClassName,
  min = 0,
  max = 100,
  minStepsBetweenThumbs = 1,
  ...props
}: SliderProps) {
  const field = useFieldContext<string[]>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  if (field.state.value.length !== 2) {
    throw new Error(
      `${label ?? field.name} range must contain exactly two numbers: [min, max].`,
    );
  }

  return (
    <Field data-invalid={isInvalid} className={containerClassName}>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Slider
        {...props}
        id={field.name}
        name={field.name}
        min={min}
        max={max}
        defaultValue={defaultValue}
        value={field.state.value.map(Number)}
        onBlur={field.handleBlur}
        onValueChange={(e) => field.handleChange(e.map(String))}
        aria-invalid={isInvalid}
        step={minStepsBetweenThumbs}
        className={className}
      />
      <FieldError errors={field.state.meta.errors} />
      <div className="flex flex-wrap gap-2">
        <ol className="flex w-full items-center gap-3">
          {field.state.value.map((singleValue, index) => (
            <li
              key={index}
              className="flex h-10 w-full items-center justify-between rounded-md border px-3"
            >
              <span>{index === 0 ? "Min" : "Max"}</span>
              <span>{singleValue.toLocaleString()}</span>
            </li>
          ))}
        </ol>
      </div>
    </Field>
  );
}

export { FormSlider };

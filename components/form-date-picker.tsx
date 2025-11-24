"use client";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useFieldContext } from "@/src/lib/tanstack-form";
import { Field, FieldLabel } from "@/components/ui/field";
import { useRef } from "react";
import { PopoverClose } from "@radix-ui/react-popover";

type FormDatePickerProps = {
  label?: string;
  hideError?: boolean;
  containerClassName?: string;
  orientation?: "vertical" | "horizontal";
};

function FormDatePicker({
  label,
  containerClassName,
  orientation = "horizontal",
}: FormDatePickerProps) {
  const field = useFieldContext<Date>();
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <Field className={containerClassName} orientation={orientation}>
      <FieldLabel htmlFor={field.name} hidden={!label}>
        {label}
      </FieldLabel>
      <Popover modal>
        <div className="flex flex-col gap-2">
          <PopoverTrigger asChild id={field.name}>
            <Button
              variant={"outline"}
              className={cn(
                "justify-start text-left font-normal",
                !field.state.value && "text-muted-foreground",
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {field.state.value ? (
                format(field.state.value, "PPP")
              ) : (
                <span>Pick a date</span>
              )}
            </Button>
          </PopoverTrigger>
        </div>
        <PopoverContent className="w-auto p-0">
          <Calendar
            mode="single"
            selected={field.state.value}
            onSelect={(e) => {
              if (e) {
                field.handleChange(e);
              }
              ref.current?.click();
            }}
            autoFocus
            required={true}
            hidden={{ after: new Date() }}
          />
        </PopoverContent>
        <PopoverClose ref={ref} />
      </Popover>
    </Field>
  );
}

export { FormDatePicker };

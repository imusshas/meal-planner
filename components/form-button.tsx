"use client";

import { LoadingButton } from "@/components/loading-buttons";
import { useFormContext } from "@/src/lib/tanstack-form";

function hasChangedSome<T extends Record<string, unknown>>(
  prev: T,
  current: T,
): boolean {
  if (!prev || !current) return false;

  const keys = Object.keys(current);

  return keys.some((key) => {
    const prevValue = prev[key];
    const currentValue = current[key];

    if (Array.isArray(prevValue) && Array.isArray(currentValue)) {
      if (prevValue.length !== currentValue.length) {
        return true;
      }
      return prevValue.some((val, index) => val !== currentValue[index]);
    }

    return prevValue !== currentValue;
  });
}

type FormButtonProps = {
  label: string;
  formId: string;
  disabled?: boolean;
};

function FormButton({ label, formId, disabled }: FormButtonProps) {
  const form = useFormContext();

  return (
    <form.Subscribe
      selector={(state) => ({
        isSubmitting: state.isSubmitting,
        canSubmit: state.canSubmit,
        isSubmitted: state.submissionAttempts > 0,
        isError: state.errors.length > 0,

        isChanged: form.options.defaultValues
          ? hasChangedSome(form.options.defaultValues, form.store.state.values)
          : true,
      })}
    >
      {({ isSubmitting, isChanged, isError }) => (
        <LoadingButton
          loading={isSubmitting}
          disabled={isSubmitting || !isChanged || isError || disabled}
          aria-disabled={isSubmitting}
          type="submit"
          form={formId}
        >
          {label}
        </LoadingButton>
      )}
    </form.Subscribe>
  );
}

export { FormButton };

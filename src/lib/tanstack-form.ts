import { FormButton } from "@/components/form-button";
import { FormCheckbox } from "@/components/form-checkbox";
import { FormDatePicker } from "@/components/form-date-picker";
import { FormInput } from "@/components/form-input";
import { FormPasswordInput } from "@/components/form-password-input";
import { FormSelect } from "@/components/form-select";
import { FormSlider } from "@/components/form-slider";
import { createFormHook, createFormHookContexts } from "@tanstack/react-form";

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    FormInput,
    FormPasswordInput,
    FormSelect,
    FormCheckbox,
    FormSlider,
    FormDatePicker,
  },
  formComponents: {
    FormButton,
  },
});

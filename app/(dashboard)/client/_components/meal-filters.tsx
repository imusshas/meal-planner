"use client";

import { useMealsStore } from "@/app/(dashboard)/client/_stores/use-meal-store";
import { mealFiltersDefaultValues } from "@/app/(dashboard)/client/_types/meal-filter-schema";
import { User } from "@/src/lib/auth";
import { useAppForm } from "@/src/lib/tanstack-form";
import { useQueryClient } from "@tanstack/react-query";
import { useId } from "react";

type MealFiltersProps = {
  user: User;
};

const MealFilters = ({ user }: MealFiltersProps) => {
  const queryClient = useQueryClient();
  const { updateMealFilters } = useMealsStore();
  const id = useId();
  const formId = `meal-filters-id-${id}`;
  const form = useAppForm({
    defaultValues: { ...mealFiltersDefaultValues, userId: user.id },
    onSubmit: ({ value }) => {
      updateMealFilters(value);
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
  });

  return (
    <form
      id={formId}
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="mb-4 flex flex-row items-center gap-3"
    >
      <form.AppField name="dateTime">
        {(field) => <field.FormDatePicker label="Filter by date" />}
      </form.AppField>
      <form.AppForm>
        <form.FormButton label="Apply" formId={formId} />
      </form.AppForm>
    </form>
  );
};

export { MealFilters };

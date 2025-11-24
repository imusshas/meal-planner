"use client";

import { useFoodsStore } from "@/app/(dashboard)/admin/foods-management/foods/_stores/use-food-store";
import { useFoods } from "@/app/(dashboard)/admin/foods-management/foods/_use-food/use-food-queries";
import { useServingUnits } from "@/app/(dashboard)/admin/foods-management/serving-units/_use-serving-unit/use-serving-unit-queries";
import { useMealsStore } from "@/app/(dashboard)/client/_stores/use-meal-store";
import {
  mealDefaultValues,
  mealSchema,
} from "@/app/(dashboard)/client/_types/meal-schema";
import {
  useCreateMeal,
  useUpdateMeal,
} from "@/app/(dashboard)/client/_use-meal/use-meal-mutations";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { User } from "@/src/lib/auth";
import { useAppForm } from "@/src/lib/tanstack-form";
import { CirclePlus, Plus, Trash2, UtensilsCrossed } from "lucide-react";
import { useId } from "react";

type MealFormDialogProps = {
  smallTrigger?: boolean;
  user: User;
};
const MealFormDialog = ({ smallTrigger, user }: MealFormDialogProps) => {
  const id = useId();
  const {
    selectedMeal,
    updateSelectedMeal,
    mealDialogOpen,
    updateMealDialogOpen,
  } = useMealsStore();
  const { foodFilters } = useFoodsStore();

  const handleSuccess = () => {
    handleDialogOpenChange(false);
  };
  const { mutate: createMeal } = useCreateMeal({ onSuccess: handleSuccess });
  const { mutate: updateMeal } = useUpdateMeal({ onSuccess: handleSuccess });
  const { data: foods } = useFoods(foodFilters);
  const { data: servingUnits } = useServingUnits();

  const formId = `meal-form-dialog-${id}`;
  const form = useAppForm({
    defaultValues: selectedMeal
      ? {
          action: "update" as const,
          id: selectedMeal.id,
          userId: user.id,
          dateTime: new Date(),
          mealFoods: selectedMeal.mealFoods.map((mf) => ({
            foodId: mf.foodId,
            servingUnitId: mf.servingUnitId,
            amount: mf.amount,
          })),
        }
      : { ...mealDefaultValues, userId: user.id },
    validators: {
      onChange: mealSchema,
      onSubmit: mealSchema,
    },
    onSubmit: async ({ value }) => {
      if (value.action === "update") {
        updateMeal(value);
      } else {
        createMeal(value);
      }
      updateSelectedMeal(null);
    },
  });

  const handleDialogOpenChange = (open: boolean) => {
    updateMealDialogOpen(open);

    if (!open) {
      updateSelectedMeal(null);
      form.reset(mealDefaultValues);
    }
  };

  return (
    <Dialog open={mealDialogOpen} onOpenChange={handleDialogOpenChange}>
      <DialogTrigger asChild>
        {smallTrigger ? (
          <Button size="icon" variant="ghost" type="button">
            <Plus />
          </Button>
        ) : (
          <Button>
            <Plus className="mr-2" />
            New Meal
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {selectedMeal ? "Edit" : "Create"} Meal
          </DialogTitle>
        </DialogHeader>
        <DialogDescription className="sr-only">
          Meal form dialog
        </DialogDescription>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          id={formId}
        >
          <FieldGroup>
            <form.AppField name="mealFoods" mode="array">
              {(field) => (
                <div className="flex flex-col gap-4 rounded-md border p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-medium">Foods</h3>
                    <Button
                      type="button"
                      variant={"outline"}
                      size={"sm"}
                      className="flex items-center gap-1"
                      onClick={() => {
                        field.pushValue({
                          foodId: "",
                          servingUnitId: "",
                          amount: "0",
                        });
                      }}
                    >
                      <CirclePlus className="size-4" /> Add Food
                    </Button>
                  </div>
                  {field.state.value.length === 0 ? (
                    <div className="text-muted-foreground flex flex-col items-center justify-center rounded-md border border-dashed py-6 text-center">
                      <UtensilsCrossed className="mb-2 size-10 opacity-50" />
                      <p>No foods added to this meal</p>
                      <p className="text-sm">
                        Add foods to track what you&apos;re eating in this meal
                      </p>
                    </div>
                  ) : (
                    field.state.value.map((_, index) => (
                      <div
                        key={`mealFoods-${index}`}
                        className="grid grid-cols-[1fr_1fr_1fr_auto] items-end gap-3"
                      >
                        <form.AppField name={`mealFoods[${index}].foodId`}>
                          {(itemField) => (
                            <itemField.FormSelect
                              label="Food"
                              selectees={foods?.data?.map((food) => ({
                                label: food.name,
                                value: food.id,
                              }))}
                            />
                          )}
                        </form.AppField>

                        <form.AppField
                          name={`mealFoods[${index}].servingUnitId`}
                        >
                          {(itemField) => (
                            <itemField.FormSelect
                              label="Serving Unit"
                              selectees={servingUnits?.map((servingUnit) => ({
                                label: servingUnit.name,
                                value: servingUnit.id,
                              }))}
                            />
                          )}
                        </form.AppField>

                        <form.AppField name={`mealFoods[${index}].amount`}>
                          {(field) => (
                            <field.FormInput
                              type="text"
                              label="Amount"
                              placeholder="0"
                            />
                          )}
                        </form.AppField>

                        <Button
                          size={"icon"}
                          variant={"outline"}
                          type="button"
                          onClick={() => {
                            field.removeValue(index);
                          }}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </form.AppField>
          </FieldGroup>
        </form>
        <DialogFooter>
          <form.AppForm>
            <form.FormButton
              label={selectedMeal ? "Edit Meal" : "Create Meal"}
              formId={formId}
            />
          </form.AppForm>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
export { MealFormDialog };

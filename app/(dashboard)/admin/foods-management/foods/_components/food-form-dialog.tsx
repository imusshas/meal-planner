"use client";

import { CategoryFormDialog } from "@/app/(dashboard)/admin/foods-management/categories/_components/category-form-dialog";
import { useCategoriesStore } from "@/app/(dashboard)/admin/foods-management/categories/_stores/use-category-store";
import { useCategories } from "@/app/(dashboard)/admin/foods-management/categories/_use-category/use-category-queries";
import { useFoodsStore } from "@/app/(dashboard)/admin/foods-management/foods/_stores/use-food-store";
import {
  foodDefaultValues,
  foodSchema,
} from "@/app/(dashboard)/admin/foods-management/foods/_types/food-schema";
import {
  useCreateFood,
  useUpdateFood,
} from "@/app/(dashboard)/admin/foods-management/foods/_use-food/use-food-mutations";
import { ServingUnitFormDialog } from "@/app/(dashboard)/admin/foods-management/serving-units/_components/serving-unit-form-dialog";
import { useServingUnitsStore } from "@/app/(dashboard)/admin/foods-management/serving-units/_stores/use-serving-unit-store";
import { useServingUnits } from "@/app/(dashboard)/admin/foods-management/serving-units/_use-serving-unit/use-serving-unit-queries";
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
import { useAppForm } from "@/src/lib/tanstack-form";
import { CirclePlus, Plus, Trash2, UtensilsCrossed } from "lucide-react";
import { useId } from "react";

function FoodFormDialog() {
  const id = useId();
  const {
    selectedFood,
    updateSelectedFood,
    foodDialogOpen,
    updateFoodDialogOpen,
  } = useFoodsStore();
  const { categoryDialogOpen } = useCategoriesStore();
  const { servingUnitDialogOpen } = useServingUnitsStore();

  const { data: categories } = useCategories();
  const { data: servingUnits } = useServingUnits();

  function handleDialogOpenChange(open: boolean) {
    updateFoodDialogOpen(open);

    if (!open) {
      updateSelectedFood(null);
      form.reset(foodDefaultValues);
    }
  }

  function handleSuccess() {
    handleDialogOpenChange(false);
  }

  const { mutate: createFood } = useCreateFood({
    onSuccess: handleSuccess,
  });
  const { mutate: updateFood } = useUpdateFood({
    onSuccess: handleSuccess,
  });

  const formId = `create-or-update-food-form-${id}`;
  const form = useAppForm({
    defaultValues: selectedFood
      ? ({
          action: "update" as const,
          id: selectedFood.id,
          categoryId: selectedFood.categoryId,
          name: selectedFood.name,
          calories: selectedFood.calories,
          carbohydrates: selectedFood.carbohydrates,
          fat: selectedFood.fat,
          fiber: selectedFood.fiber,
          protein: selectedFood.protein,
          sugar: selectedFood.sugar,
          foodServingUnits: selectedFood.foodServingUnits.map((fsu) => ({
            foodServingUnitId: fsu.foodServingUnitId,
            grams: String(fsu.grams),
          })),
        })
      : foodDefaultValues,
    validators: {
      onChange: foodSchema,
      onSubmit: foodSchema,
    },
    onSubmit: async ({ value }) => {
      if (value.action === "create") {
        createFood(value);
      } else {
        updateFood(value);
      }
      updateSelectedFood(null);
    },
  });

  return (
    <Dialog open={foodDialogOpen} onOpenChange={handleDialogOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2" />
          New Food
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{selectedFood ? "Edit" : "Create"} Food</DialogTitle>
        </DialogHeader>
        <DialogDescription className="sr-only">
          Food form dialog
        </DialogDescription>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup className="grid grid-cols-2">
            <form.AppField name="name">
              {(field) => (
                <field.FormInput
                  type="text"
                  label="Food Name"
                  placeholder="Enter food name"
                />
              )}
            </form.AppField>
            <form.AppField name="categoryId">
              {(field) => (
                <div className="col-span-1 flex items-end gap-1">
                  <field.FormSelect
                    label="Category"
                    selectees={categories?.map((category) => ({
                      label: category.name,
                      value: category.id,
                    }))}
                  />
                  <CategoryFormDialog smallTrigger />
                </div>
              )}
            </form.AppField>
            <form.AppField name="calories">
              {(field) => (
                <field.FormInput
                  type="number"
                  label="Calories"
                  placeholder="kcal"
                />
              )}
            </form.AppField>
            <form.AppField name="protein">
              {(field) => (
                <field.FormInput
                  type="number"
                  label="Protein"
                  placeholder="grams"
                />
              )}
            </form.AppField>
            <form.AppField name="carbohydrates">
              {(field) => (
                <field.FormInput
                  type="number"
                  label="Carbohydrates"
                  placeholder="grams"
                />
              )}
            </form.AppField>
            <form.AppField name="fat">
              {(field) => (
                <field.FormInput
                  type="number"
                  label="Fat"
                  placeholder="grams"
                />
              )}
            </form.AppField>

            <form.AppField name="fiber">
              {(field) => (
                <field.FormInput
                  type="number"
                  label="Fiber"
                  placeholder="grams"
                />
              )}
            </form.AppField>

            <form.AppField name="sugar">
              {(field) => (
                <field.FormInput
                  type="number"
                  label="Sugar"
                  placeholder="grams"
                />
              )}
            </form.AppField>

            <div className="col-span-2">
              <form.AppField name="foodServingUnits" mode="array">
                {(field) => (
                  <div className="flex flex-col gap-4 rounded-md border p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-medium">Serving Units</h3>
                      <Button
                        type="button"
                        variant={"outline"}
                        size={"sm"}
                        className="flex items-center gap-1"
                        onClick={() => {
                          field.pushValue({
                            foodServingUnitId: "",
                            grams: "0",
                          });
                        }}
                      >
                        <CirclePlus className="size-4" /> Add Serving Unit
                      </Button>
                    </div>
                    {field.state.value.length === 0 ? (
                      <div className="text-muted-foreground flex flex-col items-center justify-center rounded-md border border-dashed py-6 text-center">
                        <UtensilsCrossed className="mb-2 size-10 opacity-50" />
                        <p>No serving units added</p>
                        <p className="text-sm">
                          Add serving units to help users measure this food
                        </p>
                      </div>
                    ) : (
                      field.state.value.map((_, index) => (
                        <div
                          key={`foodServingUnits-${index}`}
                          className="grid grid-cols-[1fr_1fr_auto] items-end gap-3"
                        >
                          <div className="col-span-1 flex items-end">
                            <form.AppField
                              name={`foodServingUnits[${index}].foodServingUnitId`}
                            >
                              {(itemField) => (
                                <itemField.FormSelect
                                  label="Food Serving Unit"
                                  selectees={servingUnits?.map(
                                    (servingUnit) => ({
                                      label: servingUnit.name,
                                      value: servingUnit.id,
                                    }),
                                  )}
                                />
                              )}
                            </form.AppField>
                            <ServingUnitFormDialog smallTrigger />
                          </div>
                          <form.AppField
                            name={`foodServingUnits[${index}].grams`}
                          >
                            {(itemField) => (
                              <itemField.FormInput
                                type="number"
                                label="Grams per unit"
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
            </div>
          </FieldGroup>
        </form>
        <DialogFooter>
          <form.AppForm>
            <form.FormButton
              label={selectedFood?.id ? "Edit" : "Create"}
              formId={formId}
              disabled={categoryDialogOpen || servingUnitDialogOpen}
            />
          </form.AppForm>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { FoodFormDialog };

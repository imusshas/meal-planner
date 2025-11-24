"use client";

import { useCategories } from "@/app/(dashboard)/admin/foods-management/categories/_use-category/use-category-queries";
import { useFoodsStore } from "@/app/(dashboard)/admin/foods-management/foods/_stores/use-food-store";
import {
  foodFiltersDefaultValues,
  foodFiltersSchema,
} from "@/app/(dashboard)/admin/foods-management/foods/_types/food-filters-schema";
import { BadgeButton } from "@/components/badge-button";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { FieldGroup } from "@/components/ui/field";
import { useAppForm } from "@/src/lib/tanstack-form";
import { FilterIcon } from "lucide-react";
import { useId, useMemo } from "react";
import equal from "fast-deep-equal";

function FoodFiltersDrawer() {
  const id = useId();

  const {
    foodFilters,
    updateFoodFilters,
    foodFiltersDrawerOpen,
    updateFoodFiltersDrawerOpen,
    updateFoodFiltersSearch,
  } = useFoodsStore();

  const { data: categories } = useCategories();

  const form = useAppForm({
    defaultValues: foodFiltersDefaultValues,
    validators: {
      onChange: foodFiltersSchema,
      onSubmit: foodFiltersSchema,
    },
    onSubmit: async ({ value }) => {
      updateFoodFilters(value);
      updateFoodFiltersDrawerOpen(false);
    },
  });

  const areFiltersModified = useMemo(
    () => !equal(foodFilters, foodFiltersDefaultValues),
    [foodFilters],
  );

  const formId = `food-filters-drawer-form-${id}`;

  return (
    <Drawer
      open={foodFiltersDrawerOpen}
      onOpenChange={updateFoodFiltersDrawerOpen}
      direction="right"
      handleOnly
    >
      <div className="flex w-fit gap-2">
        <form.AppField
          name="search"
          asyncDebounceMs={500}
          listeners={{
            onChange: ({ value }) => {
              updateFoodFiltersSearch(value);
            },
            onChangeDebounceMs: 500,
          }}
        >
          {(field) => (
            <field.FormInput type="search" placeholder="Quick search" />
          )}
        </form.AppField>
        <DrawerTrigger asChild>
          {/* TODO: Use button with badge */}
          <BadgeButton
            variant={"outline"}
            className="w-fit"
            badge={areFiltersModified}
          >
            <FilterIcon />
            Filters
          </BadgeButton>
        </DrawerTrigger>
      </div>

      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>
            Customize your food search criteria
          </DrawerDescription>
        </DrawerHeader>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="px-4"
        >
          <FieldGroup>
            <form.AppField name="categoryId">
              {(field) => (
                <field.FormSelect
                  label="Category"
                  selectees={categories?.map((category) => ({
                    label: category.name,
                    value: category.id,
                  }))}
                />
              )}
            </form.AppField>

            <form.AppField name="sortBy">
              {(field) => (
                <field.FormSelect
                  label="Sort By"
                  selectees={[
                    { label: "Name", value: "name" },
                    { label: "Calories", value: "calories" },
                    { label: "Carbohydrates", value: "carbohydrate" },
                    { label: "Fat", value: "fat" },
                    { label: "Protein", value: "protein" },
                  ]}
                />
              )}
            </form.AppField>

            <form.AppField name="sortOrder">
              {(field) => (
                <field.FormSelect
                  label="Sort Order"
                  selectees={[
                    { label: "Ascending", value: "asc" },
                    { label: "Descending", value: "desc" },
                  ]}
                />
              )}
            </form.AppField>
            <form.AppField name="caloriesRange">
              {(field) => (
                <field.FormSlider label="Calories" min={0} max={9999} />
              )}
            </form.AppField>

            <form.AppField name="proteinRange">
              {(field) => (
                <field.FormSlider label="Protein" min={0} max={9999} />
              )}
            </form.AppField>
          </FieldGroup>
        </form>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant={"outline"}>Cancel</Button>
          </DrawerClose>
          <form.AppForm>
            <Button
              type="reset"
              variant={"outline"}
              onClick={(e) => {
                e.preventDefault();
                updateFoodFilters(foodFiltersDefaultValues);
                form.reset(foodFiltersDefaultValues);
              }}
            >
              Reset
            </Button>
          </form.AppForm>
          <form.AppForm>
            <form.FormButton label="Submit" formId={formId} />
          </form.AppForm>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export { FoodFiltersDrawer };

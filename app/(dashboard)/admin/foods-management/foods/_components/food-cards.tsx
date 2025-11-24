"use client";

import { FoodCardsSkeleton } from "@/app/(dashboard)/admin/foods-management/foods/_components/food-cards-skeleton";
import { useFoodsStore } from "@/app/(dashboard)/admin/foods-management/foods/_stores/use-food-store";
import { useDeleteFood } from "@/app/(dashboard)/admin/foods-management/foods/_use-food/use-food-mutations";
import { useFoods } from "@/app/(dashboard)/admin/foods-management/foods/_use-food/use-food-queries";
import { NoItemsFound } from "@/components/no-items-found";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/pagination";
import { Separator } from "@/components/ui/separator";
import { alert } from "@/stores/use-global-store";
import { Edit, Trash } from "lucide-react";
import { FoodWithServingUnitsData } from "@/src/lib/types";
import { LoadingIconButton } from "@/components/loading-buttons";

const FoodCards = () => {
  const { updateFoodDialogOpen, foodFilters, updateFoodFiltersPage } =
    useFoodsStore();

  const { data: foods, isLoading } = useFoods(foodFilters);

  if (isLoading) {
    return <FoodCardsSkeleton />;
  }

  if (!foods || foods?.data.length === 0) {
    return <NoItemsFound onClick={() => updateFoodDialogOpen(true)} />;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2 xl:grid-cols-4">
        {foods?.data.map((food) => (
          <div
            className="flex flex-col gap-3 rounded-lg border p-6"
            key={food.id}
          >
            <div className="flex justify-between">
              <p className="truncate">{food.name}</p>
              <div className="flex gap-1">
                <EditFood food={food} />
                <DeleteFood food={food} />
              </div>
            </div>
            <Separator />
            <FoodInfo food={food} />
          </div>
        ))}
      </div>
      <Pagination
        currentPage={foodFilters.page}
        totalPages={foods.totalPages}
        updatePage={updateFoodFiltersPage}
      />
    </div>
  );
};

type FoodProps = {
  food: FoodWithServingUnitsData;
};

function EditFood({ food }: FoodProps) {
  const { updateSelectedFood, updateFoodDialogOpen } = useFoodsStore();
  return (
    <Button
      className="size-6"
      variant={"ghost"}
      size={"icon"}
      onClick={() => {
        updateSelectedFood({
          id: food.id,
          name: food.name,
          categoryId: String(food.categoryId),
          calories: String(food.calories),
          carbohydrates: String(food.carbohydrates),
          protein: String(food.protein),
          fat: String(food.fat),
          fiber: String(food.fiber),
          sugar: String(food.sugar),
          foodServingUnits: food.foodServingUnits.map((u) => ({
            foodServingUnitId: String(u.servingUnitId),
            grams: String(u.grams ?? ""),
          })),
        });
        updateFoodDialogOpen(true);
      }}
    >
      <Edit />
    </Button>
  );
}

function DeleteFood({ food }: FoodProps) {
  const { mutate, isPending } = useDeleteFood();

  return (
    <LoadingIconButton
      className="text-destructive hover:text-destructive size-6"
      loading={isPending}
      onClick={() => {
        alert({
          onConfirm: () => mutate(food.id),
        });
      }}
    >
      <Trash />
    </LoadingIconButton>
  );
}

// FoodInfo
function FoodInfo({ food }: FoodProps) {
  return (
    <div className="grid grid-cols-2 gap-5">
      <div>
        <p className="text-foreground/60 text-sm font-normal">Calories</p>
        <p className="text-sm font-medium">{food.calories} kcal</p>
      </div>
      <div>
        <p className="text-foreground/60 text-sm font-normal">Carbohydrates</p>
        <p className="text-sm font-medium">{food.carbohydrates} g</p>
      </div>
      <div>
        <p className="text-foreground/60 text-sm font-normal">Protein</p>
        <p className="text-sm font-medium">{food.protein} g</p>
      </div>
      <div>
        <p className="text-foreground/60 text-sm font-normal">Fat</p>
        <p className="text-sm font-medium">{food.fat} g</p>
      </div>
    </div>
  );
}

export { FoodCards };

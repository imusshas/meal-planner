import {
  getMeal,
  getMeals,
} from "@/app/(dashboard)/client/_services/meal-queires";
import { MealFiltersSchema } from "@/app/(dashboard)/client/_types/meal-filter-schema";
import { useQuery } from "@tanstack/react-query";

const useMeals = (mealFilters: MealFiltersSchema) => {
  return useQuery({
    queryKey: ["meals", { ...mealFilters }],
    queryFn: () => getMeals(mealFilters),
  });
};

const useMeal = (mealId: string) => {
  return useQuery({
    queryKey: ["meals", { mealId }],
    queryFn: () => getMeal(mealId),
  });
};

export { useMeals, useMeal };
